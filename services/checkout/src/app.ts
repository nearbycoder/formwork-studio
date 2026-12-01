/**
 * Formwork checkout & delivery — platform-independent request handler.
 *
 *   GET  /api/health                 liveness + mode
 *   GET  /api/catalog                public catalog (ids, names, prices)
 *   POST /api/checkout               create a PaymentIntent for {item, license, email}
 *   GET  /api/orders/:pi             order status/receipt for the buyer (needs client_secret)
 *   POST /api/webhooks/stripe        Stripe webhooks (signature verified)
 *   GET  /api/download?token=…       stream a purchased zip (signed, expiring token)
 *   POST /api/recover                re-download: licence ID + email → links; email only → emailed links
 *
 * Fulfilment is idempotent and keyed by PaymentIntent id, so it can be triggered
 * by the webhook or by the buyer's return to the store, whichever comes first.
 */
import type { AssetSource } from './assets.ts';
import { catalog, deliverablesFor, describePurchase, getItem, isLicenseTier, priceFor, publicCatalog, type LicenseTier } from './catalog.ts';
import { randomToken, sha256Hex, timingSafeEqualString } from './crypto.ts';
import { receiptEmail, recoveryEmail, type EmailLink } from './emails.ts';
import { clientIp, corsHeaders, EMAIL_RE, errorResponse, HttpError, json, rateLimit, readBody, readJson, withHeaders } from './http.ts';
import type { Mailer } from './mailer.ts';
import type { Store } from './store.ts';
import { StripeError, verifyStripeSignature, type Charge, type Dispute, type PaymentIntent, type StripeClient, type StripeEvent } from './stripe.ts';
import { deriveLicenseId, deriveOrderNumber, normalizeLicenseId, signDownloadToken, verifyDownloadToken } from './tokens.ts';

export interface AppConfig {
  /** Secret for download tokens and licence IDs (32+ random bytes). */
  signingSecret: string;
  /** Stripe webhook signing secret (whsec_…). */
  webhookSecret: string;
  /** Public storefront URL ending in "/", e.g. https://example.github.io/formwork/ */
  storeUrl: string;
  /** Origins allowed to call the API from a browser. */
  allowedOrigins: string[];
  /** Public base URL of this service; derived from the request when empty. */
  publicApiUrl?: string;
  downloadTtlSeconds: number;
  emailLinkTtlSeconds: number;
  maxDownloadsPerDay: number;
  supportEmail?: string;
  /** True when using a Stripe test key. */
  testMode: boolean;
}

export interface Logger {
  (level: 'info' | 'warn' | 'error', message: string, data?: Record<string, unknown>): void;
}

export interface AppDeps {
  config: AppConfig;
  stripe: StripeClient;
  store: Store;
  mailer: Mailer;
  assets: AssetSource;
  now?: () => number;
  log?: Logger;
}

export interface CheckoutRecord {
  paymentIntentId: string;
  item: string;
  license: LicenseTier;
  email: string;
  amount: number;
  currency: string;
  secretHash: string;
  createdAt: string;
}

export type OrderStatus = 'active' | 'refunded' | 'disputed' | 'review';

export interface Order {
  number: string;
  licenseId: string;
  paymentIntentId: string;
  item: string;
  license: LicenseTier;
  email: string;
  amount: number;
  currency: string;
  status: OrderStatus;
  livemode: boolean;
  createdAt: string;
  updatedAt: string;
  emailSentAt?: string;
}

const DAY = 86_400;
const keys = {
  checkout: (pi: string) => `checkout:${pi}`,
  order: (pi: string) => `order:${pi}`,
  license: (lid: string) => `license:${lid}`,
  email: (hash: string) => `email:${hash}`,
  event: (id: string) => `event:${id}`,
  downloads: (lid: string, day: string) => `downloads:${lid}:${day}`,
};

const defaultLog: Logger = (level, message, data) => {
  const line = JSON.stringify({ level, message, ...data });
  if (level === 'error') console.error(line);
  else if (level === 'warn') console.warn(line);
  else console.log(line);
};

export function createApp(deps: AppDeps) {
  const { config, stripe, store, mailer, assets } = deps;
  const now = deps.now ?? Date.now;
  const log = deps.log ?? defaultLog;
  const nowSeconds = () => Math.floor(now() / 1000);

  const money = (amount: number, currency: string) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: currency.toUpperCase() }).format(amount / 100);
  const longDate = (ms: number) =>
    new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeStyle: 'short', timeZone: 'UTC' }).format(ms) + ' UTC';
  const emailHash = (email: string) => sha256Hex(`email:${email.trim().toLowerCase()}`);
  const apiOrigin = (request: Request) => (config.publicApiUrl || new URL(request.url).origin).replace(/\/+$/, '');

  async function downloadLinks(order: Order, origin: string, ttlSeconds: number) {
    const exp = nowSeconds() + ttlSeconds;
    return Promise.all(
      deliverablesFor(order.item).map(async (file) => {
        const token = await signDownloadToken(config.signingSecret, { v: 1, lid: order.licenseId, f: file.id, exp });
        return {
          id: file.id,
          name: file.name,
          version: file.version,
          fileName: file.fileName,
          url: `${origin}/api/download?token=${encodeURIComponent(token)}`,
          expiresAt: new Date(exp * 1000).toISOString(),
        };
      }),
    );
  }

  function orderView(order: Order) {
    const item = getItem(order.item);
    return {
      number: order.number,
      licenseId: order.licenseId,
      status: order.status,
      item: { id: order.item, name: item?.name ?? order.item, kind: item?.kind ?? 'template' },
      license: { tier: order.license, name: catalog.licenses[order.license]?.name ?? order.license },
      amount: order.amount,
      amountFormatted: money(order.amount, order.currency),
      currency: order.currency,
      email: order.email,
      createdAt: order.createdAt,
      testMode: !order.livemode,
    };
  }

  async function saveOrder(order: Order) {
    await store.put(keys.order(order.paymentIntentId), order);
  }

  /** Create (once) the order for a succeeded PaymentIntent; optionally send the receipt email. */
  async function fulfill(pi: PaymentIntent, options: { sendEmail: boolean; origin: string }): Promise<Order> {
    let order = await store.get<Order>(keys.order(pi.id));
    if (!order) {
      const checkout = await store.get<CheckoutRecord>(keys.checkout(pi.id));
      const item = checkout?.item ?? pi.metadata?.item ?? '';
      const tier = checkout?.license ?? pi.metadata?.license;
      const email = (checkout?.email ?? pi.metadata?.email ?? pi.receipt_email ?? '').trim();
      if (!getItem(item) || !isLicenseTier(tier) || !EMAIL_RE.test(email)) {
        log('error', 'Cannot fulfil PaymentIntent: missing or invalid metadata', { paymentIntent: pi.id, item, tier });
        throw new HttpError(422, 'unfulfillable', 'Payment is missing product details.');
      }
      const expected = checkout?.amount ?? priceFor(item, tier)!;
      const received = pi.amount_received || pi.amount;
      const currencyOk = pi.currency.toLowerCase() === (checkout?.currency ?? catalog.currency).toLowerCase();
      const status: OrderStatus = received >= expected && currencyOk ? 'active' : 'review';
      if (status === 'review') log('error', 'Amount/currency mismatch — order held for review', { paymentIntent: pi.id, expected, received });
      const timestamp = new Date(now()).toISOString();
      order = {
        number: await deriveOrderNumber(config.signingSecret, pi.id),
        licenseId: await deriveLicenseId(config.signingSecret, pi.id),
        paymentIntentId: pi.id,
        item,
        license: tier,
        email,
        amount: received,
        currency: pi.currency.toLowerCase(),
        status,
        livemode: pi.livemode,
        createdAt: timestamp,
        updatedAt: timestamp,
      };
      await saveOrder(order);
      await store.put(keys.license(order.licenseId), pi.id);
      const hash = await emailHash(email);
      const existing = (await store.get<string[]>(keys.email(hash))) ?? [];
      if (!existing.includes(pi.id)) await store.put(keys.email(hash), [...existing, pi.id]);
      log('info', 'Order fulfilled', { order: order.number, paymentIntent: pi.id, item, tier, status });
    }

    if (options.sendEmail && order.status === 'active' && !order.emailSentAt) {
      const files = await downloadLinks(order, options.origin, config.emailLinkTtlSeconds);
      const item = getItem(order.item)!;
      await mailer.send(
        receiptEmail({
          to: order.email,
          storeName: catalog.store,
          orderNumber: order.number,
          licenseId: order.licenseId,
          productName: item.name,
          licenseName: catalog.licenses[order.license].name,
          amount: money(order.amount, order.currency),
          date: longDate(Date.parse(order.createdAt)),
          downloads: files.map((f): EmailLink => ({ label: `${f.name} ${f.version}`, url: f.url })),
          linkExpiry: `on ${longDate(Date.parse(files[0]?.expiresAt ?? new Date(now()).toISOString()))}`,
          redownloadUrl: `${config.storeUrl}downloads/?license=${encodeURIComponent(order.licenseId)}`,
          supportEmail: config.supportEmail,
          testMode: !order.livemode,
        }),
      );
      order = { ...order, emailSentAt: new Date(now()).toISOString(), updatedAt: new Date(now()).toISOString() };
      await saveOrder(order);
    }
    return order;
  }

  async function setStatus(paymentIntentId: string | null, status: OrderStatus, reason: string) {
    if (!paymentIntentId) return;
    const order = await store.get<Order>(keys.order(paymentIntentId));
    if (!order) {
      log('warn', `${reason} for unknown order`, { paymentIntent: paymentIntentId });
      return;
    }
    await saveOrder({ ...order, status, updatedAt: new Date(now()).toISOString() });
    log('info', reason, { order: order.number, status });
  }

  // ---------------------------------------------------------------- handlers

  async function handleCheckout(request: Request): Promise<Response> {
    if (!(await rateLimit(store, 'checkout', clientIp(request), 30, 3600, now()))) {
      throw new HttpError(429, 'rate_limited', 'Too many checkout attempts. Please wait a few minutes.');
    }
    const body = await readJson<{ item?: unknown; license?: unknown; email?: unknown; attempt?: unknown }>(request);
    const item = typeof body.item === 'string' ? getItem(body.item) : undefined;
    if (!item) throw new HttpError(400, 'invalid_item', 'Unknown product.');
    if (!isLicenseTier(body.license)) throw new HttpError(400, 'invalid_license', 'Choose a Single-site or Unlimited licence.');
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    if (email.length > 254 || !EMAIL_RE.test(email)) throw new HttpError(400, 'invalid_email', 'Enter a valid email address.');
    const attempt = typeof body.attempt === 'string' && /^[A-Za-z0-9_-]{8,64}$/.test(body.attempt) ? body.attempt : randomToken(12);
    const tier = body.license;
    const amount = item.prices[tier];
    const idempotencyKey = `fw_${attempt}_${item.id}_${tier}_${(await sha256Hex(email.toLowerCase())).slice(0, 12)}`;

    const pi = await stripe.createPaymentIntent(
      {
        amount,
        currency: catalog.currency,
        automatic_payment_methods: { enabled: true },
        receipt_email: email,
        description: describePurchase(item.id, tier),
        metadata: { item: item.id, license: tier, email, version: item.version, store: 'formwork', attempt },
      },
      idempotencyKey,
    );
    if (!pi.client_secret) throw new HttpError(502, 'payment_provider_error', 'Payment could not be started.');
    const record: CheckoutRecord = {
      paymentIntentId: pi.id,
      item: item.id,
      license: tier,
      email,
      amount,
      currency: catalog.currency,
      secretHash: await sha256Hex(pi.client_secret),
      createdAt: new Date(now()).toISOString(),
    };
    await store.put(keys.checkout(pi.id), record, { ttlSeconds: 30 * DAY });
    return json({
      paymentIntentId: pi.id,
      clientSecret: pi.client_secret,
      amount,
      amountFormatted: money(amount, catalog.currency),
      currency: catalog.currency,
      item: { id: item.id, name: item.name },
      license: { tier, name: catalog.licenses[tier].name },
      testMode: config.testMode,
    });
  }

  async function handleOrder(request: Request, paymentIntentId: string): Promise<Response> {
    if (!(await rateLimit(store, 'orders', clientIp(request), 240, 600, now()))) {
      throw new HttpError(429, 'rate_limited', 'Too many requests.');
    }
    const secret = new URL(request.url).searchParams.get('client_secret') ?? '';
    if (!/^pi_[A-Za-z0-9]+$/.test(paymentIntentId) || !secret) throw new HttpError(400, 'invalid_request', 'Missing payment reference.');

    const checkout = await store.get<CheckoutRecord>(keys.checkout(paymentIntentId));
    let verified = checkout ? timingSafeEqualString(checkout.secretHash, await sha256Hex(secret)) : false;
    let intent: PaymentIntent | undefined;
    if (!verified) {
      try {
        intent = await stripe.retrievePaymentIntent(paymentIntentId);
      } catch (err) {
        if (err instanceof StripeError && err.status === 404) throw new HttpError(404, 'not_found', 'Order not found.');
        throw err;
      }
      verified = !!intent.client_secret && timingSafeEqualString(intent.client_secret, secret);
    }
    if (!verified) throw new HttpError(404, 'not_found', 'Order not found.');

    let order = await store.get<Order>(keys.order(paymentIntentId));
    if (!order) {
      intent ??= await stripe.retrievePaymentIntent(paymentIntentId);
      if (intent.status !== 'succeeded') {
        const status = intent.status === 'processing' ? 'processing' : intent.status === 'canceled' ? 'canceled' : 'pending';
        return json({ status, paymentStatus: intent.status, testMode: config.testMode });
      }
      order = await fulfill(intent, { sendEmail: false, origin: apiOrigin(request) });
    }
    if (order.status !== 'active') return json({ status: order.status, order: orderView(order), downloads: [] });
    const downloads = await downloadLinks(order, apiOrigin(request), config.downloadTtlSeconds);
    return json({ status: 'paid', order: orderView(order), downloads });
  }

  async function handleWebhook(request: Request): Promise<Response> {
    const payload = await readBody(request, 1024 * 1024);
    const check = await verifyStripeSignature(payload, request.headers.get('stripe-signature'), config.webhookSecret, 300, nowSeconds());
    if (!check.ok) {
      log('warn', 'Rejected webhook', { reason: check.reason });
      throw new HttpError(400, 'invalid_signature', 'Webhook signature verification failed.');
    }
    let event: StripeEvent;
    try {
      event = JSON.parse(payload) as StripeEvent;
    } catch {
      throw new HttpError(400, 'invalid_json', 'Malformed event.');
    }
    if (event.livemode && config.testMode) {
      log('warn', 'Ignoring live-mode event on a test-mode deployment', { event: event.id });
      return json({ received: true, ignored: 'livemode_mismatch' });
    }
    if (await store.get(keys.event(event.id))) return json({ received: true, duplicate: true });

    switch (event.type) {
      case 'payment_intent.succeeded':
        try {
          await fulfill(event.data.object as PaymentIntent, { sendEmail: true, origin: apiOrigin(request) });
        } catch (err) {
          // Retrying can't fix a payment without product details; acknowledge it and alert via logs.
          if (!(err instanceof HttpError && err.code === 'unfulfillable')) throw err;
        }
        break;
      case 'charge.refunded': {
        const charge = event.data.object as Charge;
        if (charge.refunded || charge.amount_refunded >= charge.amount) await setStatus(charge.payment_intent, 'refunded', 'Order refunded');
        else log('info', 'Partial refund — licence kept active', { paymentIntent: charge.payment_intent });
        break;
      }
      case 'charge.dispute.created':
        await setStatus((event.data.object as Dispute).payment_intent, 'disputed', 'Dispute opened — downloads paused');
        break;
      case 'charge.dispute.closed': {
        const dispute = event.data.object as Dispute;
        await setStatus(dispute.payment_intent, dispute.status === 'won' ? 'active' : 'refunded', `Dispute closed (${dispute.status})`);
        break;
      }
      case 'payment_intent.payment_failed':
        log('info', 'Payment failed', { paymentIntent: (event.data.object as PaymentIntent).id });
        break;
      default:
        log('info', 'Unhandled event type', { type: event.type });
    }
    await store.put(keys.event(event.id), 1, { ttlSeconds: 30 * DAY });
    return json({ received: true });
  }

  function htmlMessage(status: number, title: string, message: string): Response {
    const body = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title></head>
<body style="font-family:system-ui,sans-serif;max-width:36rem;margin:12vh auto;padding:0 1.25rem;line-height:1.5;color:#141414">
<h1 style="font-size:1.6rem">${title}</h1><p>${message}</p>
<p><a href="${config.storeUrl}downloads/" style="color:#141414;font-weight:700">Get a fresh download link →</a></p></body></html>`;
    return new Response(body, {
      status,
      headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer' },
    });
  }

  async function handleDownload(request: Request): Promise<Response> {
    const token = new URL(request.url).searchParams.get('token') ?? '';
    const check = await verifyDownloadToken(config.signingSecret, token, nowSeconds());
    if (!check.ok) {
      return check.reason === 'expired'
        ? htmlMessage(410, 'This download link has expired', 'Download links are valid for a limited time. You can get a new one with your licence ID.')
        : htmlMessage(403, 'This download link is not valid', 'The link may have been copied incorrectly.');
    }
    const { lid, f } = check.claims;
    const paymentIntentId = await store.get<string>(keys.license(lid));
    const order = paymentIntentId ? await store.get<Order>(keys.order(paymentIntentId)) : null;
    if (!order || order.status !== 'active') {
      return htmlMessage(403, 'This licence is not active', 'Downloads are unavailable for refunded or disputed purchases. If you think this is a mistake, contact support.');
    }
    const file = deliverablesFor(order.item).find((d) => d.id === f);
    if (!file) return htmlMessage(403, 'This download link is not valid', 'The file is not part of this purchase.');

    const day = new Date(now()).toISOString().slice(0, 10);
    const countKey = keys.downloads(lid, day);
    const count = (await store.get<number>(countKey)) ?? 0;
    if (count >= config.maxDownloadsPerDay) {
      return htmlMessage(429, 'Download limit reached', 'This licence has been downloaded many times today. Please try again tomorrow or contact support.');
    }
    const asset = await assets.open(file.fileName);
    if (!asset) {
      log('error', 'Release asset missing', { fileName: file.fileName, source: assets.name });
      return htmlMessage(404, 'File temporarily unavailable', 'We could not find this file. Please contact support and we will send it to you.');
    }
    await store.put(countKey, count + 1, { ttlSeconds: 2 * DAY });
    log('info', 'Download', { order: order.number, file: file.fileName });
    const headers: Record<string, string> = {
      'Content-Type': asset.contentType ?? 'application/zip',
      'Content-Disposition': `attachment; filename="${file.fileName}"`,
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'no-referrer',
    };
    if (asset.size) headers['Content-Length'] = String(asset.size);
    return new Response(asset.body, { status: 200, headers });
  }

  async function handleRecover(request: Request): Promise<Response> {
    const ip = clientIp(request);
    if (!(await rateLimit(store, 'recover-ip', ip, 10, 3600, now()))) {
      throw new HttpError(429, 'rate_limited', 'Too many attempts. Please try again in an hour.');
    }
    const body = await readJson<{ email?: unknown; licenseId?: unknown }>(request);
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    if (email.length > 254 || !EMAIL_RE.test(email)) throw new HttpError(400, 'invalid_email', 'Enter the email address you used at checkout.');
    const hash = await emailHash(email);
    if (!(await rateLimit(store, 'recover-email', hash.slice(0, 32), 5, 3600, now()))) {
      throw new HttpError(429, 'rate_limited', 'Too many attempts for this email. Please try again in an hour.');
    }

    if (typeof body.licenseId === 'string' && body.licenseId.trim()) {
      const licenseId = normalizeLicenseId(body.licenseId);
      const pi = await store.get<string>(keys.license(licenseId));
      const order = pi ? await store.get<Order>(keys.order(pi)) : null;
      if (!order || order.email.toLowerCase() !== email.toLowerCase()) {
        throw new HttpError(404, 'not_found', "We couldn't find a purchase with that email and licence ID.");
      }
      if (order.status !== 'active') throw new HttpError(403, 'license_inactive', 'This licence is no longer active (refunded or disputed).');
      const downloads = await downloadLinks(order, apiOrigin(request), config.downloadTtlSeconds);
      return json({ status: 'paid', order: orderView(order), downloads });
    }

    // Email-only: never reveal whether the address has purchases.
    const paymentIntents = (await store.get<string[]>(keys.email(hash))) ?? [];
    const orders = (await Promise.all(paymentIntents.map((pi) => store.get<Order>(keys.order(pi))))).filter(
      (o): o is Order => !!o && o.status === 'active',
    );
    if (orders.length > 0) {
      const purchases = await Promise.all(
        orders.map(async (order) => {
          const files = await downloadLinks(order, apiOrigin(request), config.emailLinkTtlSeconds);
          return {
            productName: getItem(order.item)?.name ?? order.item,
            licenseName: catalog.licenses[order.license].name,
            licenseId: order.licenseId,
            downloads: files.map((f) => ({ label: `${f.name} ${f.version}`, url: f.url })),
          };
        }),
      );
      await mailer.send(
        recoveryEmail({
          to: orders[0]!.email,
          purchases,
          linkExpiry: `on ${longDate(now() + config.emailLinkTtlSeconds * 1000)}`,
          redownloadUrl: `${config.storeUrl}downloads/`,
          testMode: config.testMode,
        }),
      );
    }
    return json({ status: 'sent', message: 'If that email address has purchases, we have sent download links to it.' }, 202);
  }

  // ------------------------------------------------------------------ router

  async function route(request: Request): Promise<Response> {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, '') || '/';
    const method = request.method.toUpperCase();

    if (method === 'GET' && path === '/api/health') {
      return json({ ok: true, service: 'formwork-checkout', testMode: config.testMode, store: store.name, mailer: mailer.name, assets: assets.name });
    }
    if (method === 'GET' && path === '/api/catalog') return json(publicCatalog());
    if (method === 'POST' && path === '/api/checkout') return handleCheckout(request);
    const orderMatch = /^\/api\/orders\/([^/]+)$/.exec(path);
    if (method === 'GET' && orderMatch) return handleOrder(request, decodeURIComponent(orderMatch[1]!));
    if (method === 'POST' && path === '/api/webhooks/stripe') return handleWebhook(request);
    if (method === 'GET' && path === '/api/download') return handleDownload(request);
    if (method === 'POST' && path === '/api/recover') return handleRecover(request);
    return errorResponse(404, 'not_found', 'No such endpoint.');
  }

  return {
    async fetch(request: Request): Promise<Response> {
      const cors = corsHeaders(request, config.allowedOrigins);
      if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
      try {
        return withHeaders(await route(request), cors);
      } catch (err) {
        if (err instanceof HttpError) return withHeaders(errorResponse(err.status, err.code, err.message), cors);
        if (err instanceof StripeError) {
          log('error', 'Stripe API error', { status: err.status, type: err.type, code: err.code, message: err.message });
          return withHeaders(errorResponse(502, 'payment_provider_error', 'The payment provider could not process the request. Please try again.'), cors);
        }
        log('error', 'Unhandled error', { error: err instanceof Error ? `${err.name}: ${err.message}` : String(err) });
        return withHeaders(errorResponse(500, 'internal_error', 'Something went wrong. Please try again.'), cors);
      }
    },
    /** Exposed for tests and maintenance scripts. */
    internals: { fulfill, keys },
  };
}

export type App = ReturnType<typeof createApp>;
