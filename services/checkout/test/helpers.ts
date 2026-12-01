/**
 * Test harness: stripe-mock, a mock GitHub release host, a mail catcher and
 * helpers to fabricate signed Stripe webhook events.
 */
import { spawn, type ChildProcess } from 'node:child_process';
import { createServer, type Server } from 'node:http';
import { signStripePayload } from '../src/stripe.ts';

export const PORTS = {
  stripeMock: 4910,
  stripeMockHttps: 4909,
  github: 4911,
  mail: 4912,
  node: 4920,
  worker: 4921,
};

export const SECRETS = {
  stripeKey: 'sk_test_123',
  webhook: 'whsec_test_formwork_webhook_secret',
  signing: 'test-signing-secret-0123456789abcdef0123456789',
  github: 'github_pat_test_scoped_token',
};

export const STORE_URL = 'http://127.0.0.1:4930/formwork/';

async function isUp(url: string, init?: RequestInit): Promise<boolean> {
  try {
    const res = await fetch(url, { ...init, signal: AbortSignal.timeout(1000) });
    return res.status < 500;
  } catch {
    return false;
  }
}

export async function waitFor(check: () => Promise<boolean>, timeoutMs = 20_000, label = 'condition'): Promise<void> {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    if (await check()) return;
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error(`Timed out waiting for ${label}`);
}

/** Start stripe-mock on PORTS.stripeMock unless one is already listening. */
export async function ensureStripeMock(): Promise<{ stop: () => void; base: string }> {
  const base = `http://127.0.0.1:${PORTS.stripeMock}`;
  const probe = () => isUp(`${base}/v1/balance`, { headers: { Authorization: `Bearer ${SECRETS.stripeKey}` } });
  if (await probe()) return { stop: () => {}, base };
  let child: ChildProcess;
  try {
    child = spawn('stripe-mock', ['-http-port', String(PORTS.stripeMock), '-https-port', String(PORTS.stripeMockHttps)], {
      stdio: 'ignore',
    });
  } catch (err) {
    throw new Error(`stripe-mock is required for these tests (brew install stripe/stripe-mock/stripe-mock): ${String(err)}`);
  }
  await new Promise<void>((resolve, reject) => {
    child.once('error', (err) => reject(new Error(`stripe-mock is required (brew install stripe/stripe-mock/stripe-mock): ${err.message}`)));
    waitFor(probe, 15_000, 'stripe-mock').then(resolve, reject);
  });
  return { stop: () => child.kill(), base };
}

export interface MockGitHub {
  server: Server;
  base: string;
  requests: { path: string; authorization: string | undefined }[];
  close: () => Promise<void>;
}

/**
 * Mimics the GitHub REST API for private release assets:
 *  - /repos/:owner/:repo/releases/(latest|tags/:tag) → JSON with assets (requires the token)
 *  - /repos/:owner/:repo/releases/assets/:id (Accept: application/octet-stream) → 302 to signed storage URL
 *  - /storage/:name → bytes; rejects requests that still carry Authorization (like S3 does)
 */
export async function startMockGitHub(files: Record<string, Uint8Array>, options: { port?: number; repo?: string; tag?: string } = {}): Promise<MockGitHub> {
  const port = options.port ?? PORTS.github;
  const repo = options.repo ?? 'formwork-test/releases';
  const tag = options.tag ?? 'templates-v1.0.0';
  const assets = Object.entries(files).map(([name, bytes], i) => ({ id: 1000 + i, name, size: bytes.length, content_type: 'application/zip' }));
  const requests: MockGitHub['requests'] = [];
  const server = createServer((req, res) => {
    const url = new URL(req.url ?? '/', `http://127.0.0.1:${port}`);
    requests.push({ path: url.pathname, authorization: req.headers.authorization });
    const authed = req.headers.authorization === `Bearer ${SECRETS.github}`;
    const send = (status: number, body: unknown, headers: Record<string, string> = {}) => {
      res.writeHead(status, { 'Content-Type': 'application/json', ...headers });
      res.end(typeof body === 'string' ? body : JSON.stringify(body));
    };
    if (url.pathname === `/repos/${repo}/releases/latest` || url.pathname === `/repos/${repo}/releases/tags/${tag}`) {
      if (!authed) return send(404, { message: 'Not Found' });
      return send(200, { tag_name: tag, assets });
    }
    const assetMatch = new RegExp(`^/repos/${repo}/releases/assets/(\\d+)$`).exec(url.pathname);
    if (assetMatch) {
      if (!authed) return send(404, { message: 'Not Found' });
      const asset = assets.find((a) => a.id === Number(assetMatch[1]));
      if (!asset) return send(404, { message: 'Not Found' });
      if (req.headers.accept !== 'application/octet-stream') return send(200, asset);
      res.writeHead(302, { Location: `http://127.0.0.1:${port}/storage/${asset.name}?X-Amz-Signature=fake` });
      return res.end();
    }
    const storage = /^\/storage\/(.+)$/.exec(url.pathname);
    if (storage) {
      if (req.headers.authorization) return send(400, 'Only one auth mechanism allowed');
      const bytes = files[decodeURIComponent(storage[1]!)];
      if (!bytes) return send(404, 'NoSuchKey');
      res.writeHead(200, { 'Content-Type': 'application/octet-stream', 'Content-Length': String(bytes.length) });
      return res.end(Buffer.from(bytes));
    }
    send(404, { message: 'Not Found' });
  });
  await new Promise<void>((r) => server.listen(port, '127.0.0.1', () => r()));
  return {
    server,
    base: `http://127.0.0.1:${port}`,
    requests,
    close: () => new Promise((r) => server.close(() => r())),
  };
}

export interface CapturedEmail {
  from: string;
  to: string;
  subject: string;
  text: string;
  html: string;
}

export async function startMailCatcher(port = PORTS.mail) {
  const emails: CapturedEmail[] = [];
  const server = createServer(async (req, res) => {
    const chunks: Buffer[] = [];
    for await (const c of req) chunks.push(c as Buffer);
    if (req.headers.authorization !== 'Bearer mail-hook-secret') {
      res.writeHead(401);
      return res.end();
    }
    emails.push(JSON.parse(Buffer.concat(chunks).toString('utf8')) as CapturedEmail);
    res.writeHead(202, { 'Content-Type': 'application/json' });
    res.end('{"queued":true}');
  });
  await new Promise<void>((r) => server.listen(port, '127.0.0.1', () => r()));
  return { emails, url: `http://127.0.0.1:${port}/send`, close: () => new Promise<void>((r) => server.close(() => r())) };
}

/** Deterministic fake zip bytes (content is irrelevant to the service). */
export function fakeZip(label: string): Uint8Array {
  const body = new TextEncoder().encode(`PK\u0003\u0004 fake zip for ${label} `.repeat(64));
  return body;
}

export function env(overrides: Record<string, string> = {}): Record<string, string> {
  return {
    STRIPE_SECRET_KEY: SECRETS.stripeKey,
    STRIPE_WEBHOOK_SECRET: SECRETS.webhook,
    STRIPE_API_BASE: `http://127.0.0.1:${PORTS.stripeMock}`,
    SIGNING_SECRET: SECRETS.signing,
    PUBLIC_STORE_URL: STORE_URL,
    ALLOWED_ORIGINS: 'http://127.0.0.1:4930',
    ASSET_SOURCE: 'github',
    GITHUB_TOKEN: SECRETS.github,
    GITHUB_RELEASES_REPO: 'formwork-test/releases',
    GITHUB_RELEASE_TAG: 'templates-v1.0.0',
    GITHUB_API_BASE: `http://127.0.0.1:${PORTS.github}`,
    EMAIL_PROVIDER: 'webhook',
    EMAIL_WEBHOOK_URL: `http://127.0.0.1:${PORTS.mail}/send`,
    EMAIL_WEBHOOK_SECRET: 'mail-hook-secret',
    EMAIL_FROM: 'Formwork <orders@formwork.example>',
    ...overrides,
  };
}

export function paymentIntentObject(id: string, opts: { item: string; license: string; email: string; amount: number; status?: string }) {
  return {
    id,
    object: 'payment_intent',
    amount: opts.amount,
    amount_received: opts.status && opts.status !== 'succeeded' ? 0 : opts.amount,
    currency: 'usd',
    status: opts.status ?? 'succeeded',
    client_secret: `${id}_secret_fabricated`,
    livemode: false,
    metadata: { item: opts.item, license: opts.license, email: opts.email },
    receipt_email: opts.email,
    latest_charge: `ch_${id.slice(3)}`,
    created: Math.floor(Date.now() / 1000),
  };
}

let eventCounter = 0;
export function stripeEvent(type: string, object: unknown) {
  eventCounter++;
  return {
    id: `evt_test_${Date.now().toString(36)}_${eventCounter}`,
    object: 'event',
    api_version: '2026-09-30.endive',
    created: Math.floor(Date.now() / 1000),
    livemode: false,
    pending_webhooks: 1,
    request: { id: null, idempotency_key: null },
    type,
    data: { object },
  };
}

/** Build a signed webhook Request exactly like Stripe would send it. */
export async function signedWebhookRequest(baseUrl: string, event: unknown, secret = SECRETS.webhook, timestamp?: number): Promise<Request> {
  const payload = JSON.stringify(event);
  return new Request(`${baseUrl}/api/webhooks/stripe`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Stripe-Signature': await signStripePayload(payload, secret, timestamp) },
    body: payload,
  });
}
