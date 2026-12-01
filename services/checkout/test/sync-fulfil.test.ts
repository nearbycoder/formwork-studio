/**
 * Return-page fulfilment: when the buyer comes back before the webhook arrives,
 * GET /api/orders/:pi confirms with Stripe and fulfils the order itself. stripe-mock
 * never reports `succeeded`, so this test proxies stripe-mock and rewrites the status.
 * It also checks that the late webhook then sends the receipt exactly once.
 */
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { buildApp } from '../src/config.ts';
import { MemoryStore } from '../src/store.ts';
import { ensureStripeMock, env, fakeZip, paymentIntentObject, signedWebhookRequest, startMailCatcher, startMockGitHub, stripeEvent, type MockGitHub } from './helpers.ts';

const BASE = 'http://checkout.test';
let stripeMock: { stop: () => void };
let github: MockGitHub;
let mail: Awaited<ReturnType<typeof startMailCatcher>>;
let app: ReturnType<typeof buildApp>;

before(async () => {
  stripeMock = await ensureStripeMock();
  github = await startMockGitHub({ 'formwork-datum-1.0.0.zip': fakeZip('datum') });
  mail = await startMailCatcher();
  // Proxy real HTTP to stripe-mock, but report retrieved PaymentIntents as succeeded.
  const proxy = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const response = await fetch(input, init);
    const url = String(input);
    if (/\/v1\/payment_intents\/pi_[^/?]+$/.test(url.split('?')[0]!) && (init?.method ?? 'GET') === 'GET') {
      const body = (await response.json()) as Record<string, unknown>;
      const id = url.split('?')[0]!.split('/').pop()!;
      return Response.json({ ...body, id, status: 'succeeded', amount: 6900, amount_received: 6900, currency: 'usd', metadata: {} });
    }
    return response;
  }) as typeof fetch;
  app = buildApp(env(), { store: new MemoryStore(), fetch: proxy, log: () => {} });
});

after(async () => {
  await github?.close();
  await mail?.close();
  stripeMock?.stop();
});

test('order endpoint fulfils on return when the webhook is late; webhook then sends one receipt', async () => {
  const created = await app.fetch(
    new Request(`${BASE}/api/checkout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ item: 'datum', license: 'single', email: 'early@example.com' }),
    }),
  );
  const checkout = await created.json();
  assert.equal(created.status, 200);

  // Buyer lands on /checkout/complete/ before Stripe's webhook.
  const status = await (await app.fetch(new Request(`${BASE}/api/orders/${checkout.paymentIntentId}?client_secret=${encodeURIComponent(checkout.clientSecret)}`))).json();
  assert.equal(status.status, 'paid');
  assert.match(status.order.licenseId, /^FWL-/);
  assert.equal(status.downloads[0].fileName, 'formwork-datum-1.0.0.zip');
  assert.equal(mail.emails.length, 0, 'the return page does not send email');
  const dl = await app.fetch(new Request(status.downloads[0].url));
  assert.equal(dl.status, 200);

  // The webhook arrives later: same licence, receipt sent once, replay ignored.
  const event = stripeEvent('payment_intent.succeeded', paymentIntentObject(checkout.paymentIntentId, { item: 'datum', license: 'single', email: 'early@example.com', amount: 6900 }));
  assert.equal((await app.fetch(await signedWebhookRequest(BASE, event))).status, 200);
  assert.equal((await app.fetch(await signedWebhookRequest(BASE, event))).status, 200);
  assert.equal(mail.emails.length, 1);
  assert.ok(mail.emails[0]!.text.includes(status.order.licenseId), 'receipt carries the same licence ID');
});
