/**
 * Integration tests: the real request handler talking to stripe-mock, a mock
 * private GitHub release host and a mail catcher, driven by fabricated signed
 * Stripe webhook events.
 */
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { buildApp } from '../src/config.ts';
import { catalog } from '../src/catalog.ts';
import { MemoryStore } from '../src/store.ts';
import {
  ensureStripeMock,
  env,
  fakeZip,
  paymentIntentObject,
  signedWebhookRequest,
  startMailCatcher,
  startMockGitHub,
  stripeEvent,
  type MockGitHub,
} from './helpers.ts';

const BASE = 'http://checkout.test';
const BUYER = 'Avery.Buyer@example.com';
const templateItems = catalog.items.filter((i) => i.kind === 'template');
const bundlePrice = catalog.items.find((i) => i.kind === 'bundle')!.prices;
const files: Record<string, Uint8Array> = Object.fromEntries(
  templateItems.map((t) => [`formwork-${t.id}-${t.version}.zip`, fakeZip(t.id)]),
);

let clock = Date.UTC(2026, 10, 30, 12, 0, 0);
let stripeMock: { stop: () => void };
let github: MockGitHub;
let mail: Awaited<ReturnType<typeof startMailCatcher>>;
let app: ReturnType<typeof buildApp>;
const silent = () => {};

const call = (path: string, init?: RequestInit & { ip?: string }) => {
  const headers = new Headers(init?.headers);
  headers.set('x-real-ip', init?.ip ?? '203.0.113.7');
  return app.fetch(new Request(`${BASE}${path}`, { ...init, headers }));
};
const post = (path: string, body: unknown, ip?: string) =>
  call(path, { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: 'http://127.0.0.1:4930' }, body: JSON.stringify(body), ip });

// State shared across the ordered tests below.
let checkout: { paymentIntentId: string; clientSecret: string; amount: number };
let licenseId = '';
let downloadUrl = '';

before(async () => {
  stripeMock = await ensureStripeMock();
  github = await startMockGitHub(files);
  mail = await startMailCatcher();
  app = buildApp(env(), { store: new MemoryStore(() => clock), now: () => clock, log: silent });
});

after(async () => {
  await github?.close();
  await mail?.close();
  stripeMock?.stop();
});

test('health reports test mode and adapters', async () => {
  const res = await call('/api/health');
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.testMode, true);
  assert.equal(body.assets, 'github-release');
  assert.equal(body.mailer, 'webhook');
});

test('checkout rejects bad input', async () => {
  assert.equal((await post('/api/checkout', { item: 'nope', license: 'single', email: BUYER })).status, 400);
  assert.equal((await post('/api/checkout', { item: 'precedent', license: 'forever', email: BUYER })).status, 400);
  assert.equal((await post('/api/checkout', { item: 'precedent', license: 'single', email: 'not-an-email' })).status, 400);
  const res = await call('/api/checkout', { method: 'POST', body: '{nope' });
  assert.equal(res.status, 400);
});

test('checkout creates a PaymentIntent in stripe-mock at the catalog price', async () => {
  const res = await post('/api/checkout', { item: 'precedent', license: 'single', email: BUYER, amount: 1 });
  assert.equal(res.status, 200);
  assert.equal(res.headers.get('access-control-allow-origin'), 'http://127.0.0.1:4930');
  const body = await res.json();
  assert.match(body.paymentIntentId, /^pi_/);
  assert.match(body.clientSecret, /_secret_/);
  assert.equal(body.amount, 7900, 'client-supplied amount is ignored');
  assert.equal(body.amountFormatted, '$79.00');
  assert.equal(body.license.name, 'Single-site');
  assert.equal(body.testMode, true);
  checkout = body;
});

test('order status is pending until Stripe confirms the payment', async () => {
  const res = await call(`/api/orders/${checkout.paymentIntentId}?client_secret=${encodeURIComponent(checkout.clientSecret)}`);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.status, 'pending');
  assert.equal(body.downloads, undefined);
});

test('order status requires the matching client secret', async () => {
  const res = await call(`/api/orders/${checkout.paymentIntentId}?client_secret=pi_x_secret_wrong`);
  assert.equal(res.status, 404);
});

test('webhook rejects missing, invalid and stale signatures', async () => {
  const event = stripeEvent('payment_intent.succeeded', paymentIntentObject(checkout.paymentIntentId, { item: 'precedent', license: 'single', email: BUYER, amount: 7900 }));
  const noSig = await app.fetch(new Request(`${BASE}/api/webhooks/stripe`, { method: 'POST', body: JSON.stringify(event) }));
  assert.equal(noSig.status, 400);
  const wrongSecret = await app.fetch(await signedWebhookRequest(BASE, event, 'whsec_attacker'));
  assert.equal(wrongSecret.status, 400);
  const stale = await app.fetch(await signedWebhookRequest(BASE, event, undefined, Math.floor(clock / 1000) - 3600));
  assert.equal(stale.status, 400);
  assert.equal(mail.emails.length, 0);
});

test('payment_intent.succeeded fulfils the order and emails a receipt with licence + link', async () => {
  const event = stripeEvent('payment_intent.succeeded', paymentIntentObject(checkout.paymentIntentId, { item: 'precedent', license: 'single', email: BUYER, amount: 7900 }));
  const res = await app.fetch(await signedWebhookRequest(BASE, event, undefined, Math.floor(clock / 1000)));
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { received: true });
  assert.equal(mail.emails.length, 1);
  const email = mail.emails[0]!;
  assert.equal(email.to, BUYER);
  assert.equal(email.from, 'Formwork <orders@formwork.example>');
  assert.match(email.subject, /^\[TEST\] Your Precedent download — order FW-/);
  const lid = /FWL-[0-9A-Z]{4}-[0-9A-Z]{4}-[0-9A-Z]{4}-[0-9A-Z]{4}/.exec(email.text)?.[0];
  assert.ok(lid, 'licence ID in email');
  licenseId = lid;
  assert.match(email.text, /http:\/\/checkout\.test\/api\/download\?token=/);
  assert.match(email.html, /Test mode/);
  assert.match(email.text, /127\.0\.0\.1:4930\/formwork\/downloads\/\?license=FWL-/);

  // Replaying the same event is acknowledged but does nothing.
  const replay = await app.fetch(await signedWebhookRequest(BASE, event, undefined, Math.floor(clock / 1000)));
  assert.deepEqual(await replay.json(), { received: true, duplicate: true });
  assert.equal(mail.emails.length, 1);
});

test('order endpoint returns the receipt, licence and a signed download link', async () => {
  const res = await call(`/api/orders/${checkout.paymentIntentId}?client_secret=${encodeURIComponent(checkout.clientSecret)}`);
  const body = await res.json();
  assert.equal(body.status, 'paid');
  assert.equal(body.order.licenseId, licenseId);
  assert.equal(body.order.amountFormatted, '$79.00');
  assert.equal(body.order.item.name, 'Precedent');
  assert.equal(body.order.testMode, true);
  assert.equal(body.downloads.length, 1);
  assert.equal(body.downloads[0].fileName, 'formwork-precedent-1.0.0.zip');
  assert.equal(Date.parse(body.downloads[0].expiresAt) - clock, 24 * 3600 * 1000);
  downloadUrl = body.downloads[0].url;
});

test('download streams the private release asset without leaking the token to storage', async () => {
  const res = await app.fetch(new Request(downloadUrl));
  assert.equal(res.status, 200);
  assert.equal(res.headers.get('content-type'), 'application/zip');
  assert.equal(res.headers.get('content-disposition'), 'attachment; filename="formwork-precedent-1.0.0.zip"');
  assert.equal(res.headers.get('cache-control'), 'private, no-store');
  const bytes = new Uint8Array(await res.arrayBuffer());
  assert.deepEqual(bytes, files['formwork-precedent-1.0.0.zip']);
  const storageHit = github.requests.find((r) => r.path.startsWith('/storage/'));
  assert.ok(storageHit, 'followed the redirect to storage');
  assert.equal(storageHit.authorization, undefined, 'no Authorization header sent to the storage host');
  assert.ok(github.requests.filter((r) => r.path.startsWith('/repos/')).every((r) => r.authorization === 'Bearer github_pat_test_scoped_token'));
});

test('tampered and expired download links are refused', async () => {
  const url = new URL(downloadUrl);
  const token = url.searchParams.get('token')!;
  const tampered = `${token.slice(0, -2)}${token.endsWith('A') ? 'B' : 'A'}A`;
  assert.equal((await app.fetch(new Request(`${BASE}/api/download?token=${encodeURIComponent(tampered)}`))).status, 403);
  assert.equal((await app.fetch(new Request(`${BASE}/api/download?token=nonsense`))).status, 403);

  const saved = clock;
  clock += 25 * 3600 * 1000;
  const expired = await app.fetch(new Request(downloadUrl));
  assert.equal(expired.status, 410);
  assert.match(await expired.text(), /expired/);
  clock = saved;
});

test('re-download with email + licence ID returns fresh links', async () => {
  const res = await post('/api/recover', { email: BUYER.toUpperCase(), licenseId: licenseId.toLowerCase().replace(/-/g, ' ') }, '198.51.100.1');
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.order.licenseId, licenseId);
  assert.equal(body.downloads.length, 1);
  const dl = await app.fetch(new Request(body.downloads[0].url));
  assert.equal(dl.status, 200);

  const wrong = await post('/api/recover', { email: 'someone.else@example.com', licenseId }, '198.51.100.1');
  assert.equal(wrong.status, 404);
});

test('re-download by email only sends links without revealing whether the email exists', async () => {
  const before = mail.emails.length;
  const known = await post('/api/recover', { email: BUYER }, '198.51.100.2');
  const unknown = await post('/api/recover', { email: 'nobody@example.com' }, '198.51.100.2');
  assert.equal(known.status, 202);
  assert.equal(unknown.status, 202);
  assert.deepEqual(await known.json(), await unknown.json());
  assert.equal(mail.emails.length, before + 1);
  const email = mail.emails.at(-1)!;
  assert.equal(email.to, BUYER);
  assert.match(email.subject, /Your Formwork downloads/);
  assert.match(email.text, new RegExp(licenseId));
});

test('the collection delivers every template', async () => {
  const res = await post('/api/checkout', { item: 'collection', license: 'unlimited', email: 'agency@example.com' });
  const body = await res.json();
  assert.equal(body.amount, bundlePrice.unlimited);
  const event = stripeEvent('payment_intent.succeeded', paymentIntentObject(body.paymentIntentId, { item: 'collection', license: 'unlimited', email: 'agency@example.com', amount: bundlePrice.unlimited }));
  assert.equal((await app.fetch(await signedWebhookRequest(BASE, event, undefined, Math.floor(clock / 1000)))).status, 200);
  const order = await (await call(`/api/orders/${body.paymentIntentId}?client_secret=${encodeURIComponent(body.clientSecret)}`)).json();
  assert.equal(order.order.license.name, 'Unlimited');
  assert.deepEqual(order.downloads.map((d: { id: string }) => d.id), templateItems.map((t) => t.id));
  for (const d of order.downloads) {
    const dl = await app.fetch(new Request(d.url));
    assert.equal(dl.status, 200, d.fileName);
    assert.deepEqual(new Uint8Array(await dl.arrayBuffer()), files[d.fileName]);
  }
});

test('an underpaid PaymentIntent is held for review and nothing is delivered', async () => {
  const res = await post('/api/checkout', { item: 'pearl', license: 'single', email: 'under@example.com' });
  const body = await res.json();
  const pi = paymentIntentObject(body.paymentIntentId, { item: 'pearl', license: 'single', email: 'under@example.com', amount: 100 });
  const before = mail.emails.length;
  await app.fetch(await signedWebhookRequest(BASE, stripeEvent('payment_intent.succeeded', pi), undefined, Math.floor(clock / 1000)));
  const order = await (await call(`/api/orders/${body.paymentIntentId}?client_secret=${encodeURIComponent(body.clientSecret)}`)).json();
  assert.equal(order.status, 'review');
  assert.deepEqual(order.downloads, []);
  assert.equal(mail.emails.length, before);
});

test('a dispute pauses downloads and winning it restores them', async () => {
  const dispute = { id: 'dp_1', object: 'dispute', charge: 'ch_x', payment_intent: checkout.paymentIntentId, status: 'needs_response' };
  await app.fetch(await signedWebhookRequest(BASE, stripeEvent('charge.dispute.created', dispute), undefined, Math.floor(clock / 1000)));
  assert.equal((await app.fetch(new Request(downloadUrl))).status, 403);
  await app.fetch(await signedWebhookRequest(BASE, stripeEvent('charge.dispute.closed', { ...dispute, status: 'won' }), undefined, Math.floor(clock / 1000)));
  assert.equal((await app.fetch(new Request(downloadUrl))).status, 200);
});

test('a full refund revokes the licence, including links already issued', async () => {
  const charge = { id: 'ch_1', object: 'charge', amount: 7900, amount_refunded: 7900, refunded: true, payment_intent: checkout.paymentIntentId };
  const res = await app.fetch(await signedWebhookRequest(BASE, stripeEvent('charge.refunded', charge), undefined, Math.floor(clock / 1000)));
  assert.equal(res.status, 200);
  const dl = await app.fetch(new Request(downloadUrl));
  assert.equal(dl.status, 403);
  assert.match(await dl.text(), /not active/);
  const recover = await post('/api/recover', { email: BUYER, licenseId }, '198.51.100.3');
  assert.equal(recover.status, 403);
});

test('CORS only answers allowed origins', async () => {
  const ok = await app.fetch(new Request(`${BASE}/api/checkout`, { method: 'OPTIONS', headers: { Origin: 'http://127.0.0.1:4930' } }));
  assert.equal(ok.status, 204);
  assert.equal(ok.headers.get('access-control-allow-origin'), 'http://127.0.0.1:4930');
  const denied = await app.fetch(new Request(`${BASE}/api/checkout`, { method: 'OPTIONS', headers: { Origin: 'https://evil.example' } }));
  assert.equal(denied.headers.get('access-control-allow-origin'), null);
});

test('recovery attempts are rate limited per IP', async () => {
  const statuses: number[] = [];
  for (let i = 0; i < 12; i++) statuses.push((await post('/api/recover', { email: `probe${i}@example.com` }, '192.0.2.99')).status);
  assert.deepEqual(statuses.slice(0, 10), Array(10).fill(202));
  assert.equal(statuses[10], 429);
});

test('unknown routes 404 as JSON', async () => {
  const res = await call('/api/nothing-here');
  assert.equal(res.status, 404);
  assert.equal((await res.json()).error.code, 'not_found');
});
