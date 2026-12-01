import { test } from 'node:test';
import assert from 'node:assert/strict';
import { base64url, base64urlDecode, crockford, timingSafeEqual } from '../src/crypto.ts';
import { deriveLicenseId, deriveOrderNumber, normalizeLicenseId, signDownloadToken, verifyDownloadToken } from '../src/tokens.ts';
import { formEncode, signStripePayload, verifyStripeSignature } from '../src/stripe.ts';
import { catalog, deliverablesFor, describePurchase, priceFor } from '../src/catalog.ts';
import { loadConfig, ConfigError } from '../src/config.ts';
import { createMailer, PostmarkMailer, ResendMailer } from '../src/mailer.ts';
import { KVStore, MemoryStore, UpstashStore } from '../src/store.ts';

const SECRET = 'unit-test-secret-unit-test-secret-1234';

test('base64url round-trips arbitrary bytes', () => {
  const bytes = crypto.getRandomValues(new Uint8Array(257));
  assert.deepEqual(base64urlDecode(base64url(bytes)), bytes);
  assert.equal(base64urlDecode('not*valid'), null);
});

test('timingSafeEqual compares contents and length', () => {
  assert.equal(timingSafeEqual(new Uint8Array([1, 2, 3]), new Uint8Array([1, 2, 3])), true);
  assert.equal(timingSafeEqual(new Uint8Array([1, 2, 3]), new Uint8Array([1, 2, 4])), false);
  assert.equal(timingSafeEqual(new Uint8Array([1, 2, 3]), new Uint8Array([1, 2])), false);
});

test('crockford output uses only unambiguous characters', () => {
  const out = crockford(crypto.getRandomValues(new Uint8Array(32)), 40);
  assert.equal(out.length, 40);
  assert.match(out, /^[0-9A-HJKMNP-TV-Z]+$/);
});

test('download tokens verify, expire and resist tampering', async () => {
  const now = 1_800_000_000;
  const token = await signDownloadToken(SECRET, { v: 1, lid: 'FWL-AAAA-BBBB-CCCC-DDDD', f: 'precedent', exp: now + 60 });
  const ok = await verifyDownloadToken(SECRET, token, now);
  assert.equal(ok.ok, true);
  if (ok.ok) assert.equal(ok.claims.f, 'precedent');

  assert.deepEqual(await verifyDownloadToken(SECRET, token, now + 61), { ok: false, reason: 'expired' });
  assert.deepEqual(await verifyDownloadToken('another-secret-another-secret-123456', token, now), { ok: false, reason: 'signature' });

  // Swap the payload for one claiming a different file — the signature no longer matches.
  const [, sig] = token.split('.');
  const forged = `${base64url(new TextEncoder().encode(JSON.stringify({ v: 1, lid: 'FWL-AAAA-BBBB-CCCC-DDDD', f: 'pearl', exp: now + 60 })))}.${sig}`;
  assert.deepEqual(await verifyDownloadToken(SECRET, forged, now), { ok: false, reason: 'signature' });
  assert.deepEqual(await verifyDownloadToken(SECRET, 'garbage', now), { ok: false, reason: 'malformed' });
});

test('licence IDs and order numbers are deterministic per PaymentIntent', async () => {
  const a = await deriveLicenseId(SECRET, 'pi_123');
  assert.equal(a, await deriveLicenseId(SECRET, 'pi_123'));
  assert.notEqual(a, await deriveLicenseId(SECRET, 'pi_124'));
  assert.match(a, /^FWL-[0-9A-HJKMNP-TV-Z]{4}-[0-9A-HJKMNP-TV-Z]{4}-[0-9A-HJKMNP-TV-Z]{4}-[0-9A-HJKMNP-TV-Z]{4}$/);
  assert.match(await deriveOrderNumber(SECRET, 'pi_123'), /^FW-[0-9A-HJKMNP-TV-Z]{8}$/);
});

test('licence IDs typed by humans are normalised', async () => {
  const id = await deriveLicenseId(SECRET, 'pi_normalise');
  const messy = ` ${id.toLowerCase().replace(/-/g, ' ')} `;
  assert.equal(normalizeLicenseId(messy), id);
  assert.equal(normalizeLicenseId('fwl-0000-1111-2222-333o'), 'FWL-0000-1111-2222-3330');
});

test('Stripe signatures: valid, wrong secret, stale, tampered, multiple v1', async () => {
  const payload = JSON.stringify({ id: 'evt_1', type: 'payment_intent.succeeded' });
  const ts = 1_800_000_000;
  const header = await signStripePayload(payload, 'whsec_a', ts);
  assert.equal((await verifyStripeSignature(payload, header, 'whsec_a', 300, ts + 10)).ok, true);
  assert.equal((await verifyStripeSignature(payload, header, 'whsec_b', 300, ts + 10)).ok, false);
  assert.equal((await verifyStripeSignature(payload, header, 'whsec_a', 300, ts + 301)).ok, false);
  assert.equal((await verifyStripeSignature(`${payload} `, header, 'whsec_a', 300, ts)).ok, false);
  assert.equal((await verifyStripeSignature(payload, null, 'whsec_a')).ok, false);
  // Secret rolling: Stripe may send several v1 signatures; any valid one passes.
  const other = (await signStripePayload(payload, 'whsec_old', ts)).split(',')[1];
  assert.equal((await verifyStripeSignature(payload, `${header},${other}`, 'whsec_a', 300, ts)).ok, true);
});

test('form encoding matches Stripe bracket syntax', () => {
  const body = formEncode({ amount: 7900, metadata: { item: 'precedent' }, automatic_payment_methods: { enabled: true }, list: ['a', 'b'] });
  assert.equal(body.toString(), 'amount=7900&metadata%5Bitem%5D=precedent&automatic_payment_methods%5Benabled%5D=true&list%5B0%5D=a&list%5B1%5D=b');
});

test('catalog: prices, bundle expansion, descriptions', () => {
  assert.equal(priceFor('precedent', 'single'), 7900);
  const templates = catalog.items.filter((i) => i.kind === 'template');
  const bundle = catalog.items.find((i) => i.kind === 'bundle')!;
  assert.equal(templates.length, 12, 'twelve templates in the catalog');
  assert.deepEqual(bundle.includes, templates.map((t) => t.id), 'the Collection includes every template');
  assert.deepEqual(
    deliverablesFor('collection').map((d) => d.fileName),
    templates.map((t) => `formwork-${t.id}-${t.version}.zip`),
  );
  assert.equal(describePurchase('hearth', 'unlimited'), 'Formwork — Hearth (Unlimited licence)');
  for (const t of templates) {
    const single = priceFor(t.id, 'single')!;
    assert.ok(single >= 4900 && single <= 9900, `${t.id} single price within $49–$99`);
    assert.ok(priceFor(t.id, 'unlimited')! > single, `${t.id} unlimited costs more than single-site`);
  }
  const separate = templates.reduce((sum, t) => sum + t.prices.single, 0);
  assert.ok(bundle.prices.single < separate, 'the Collection is cheaper than buying separately');
});

test('config validation reports every missing variable', () => {
  assert.throws(() => loadConfig({}), (err: unknown) => {
    assert.ok(err instanceof ConfigError);
    for (const name of ['STRIPE_SECRET_KEY', 'STRIPE_WEBHOOK_SECRET', 'SIGNING_SECRET', 'PUBLIC_STORE_URL']) assert.match(err.message, new RegExp(name));
    return true;
  });
  const cfg = loadConfig({ STRIPE_SECRET_KEY: 'sk_live_x', STRIPE_WEBHOOK_SECRET: 'whsec_x', SIGNING_SECRET: SECRET, PUBLIC_STORE_URL: 'https://shop.example/store' });
  assert.equal(cfg.testMode, false);
  assert.equal(cfg.storeUrl, 'https://shop.example/store/');
  assert.deepEqual(cfg.allowedOrigins, ['https://shop.example']);
});

test('email providers send the right HTTP requests', async () => {
  const calls: { url: string; init: RequestInit }[] = [];
  const fakeFetch = (async (url: string, init: RequestInit) => {
    calls.push({ url, init });
    return new Response('{}', { status: 200 });
  }) as unknown as typeof fetch;
  const msg = { to: 'buyer@example.com', subject: 'Hi', text: 'Text', html: '<p>Html</p>' };
  await new ResendMailer({ provider: 'resend', from: 'Shop <s@shop.example>', apiKey: 're_test' }, fakeFetch).send(msg);
  await new PostmarkMailer({ provider: 'postmark', from: 's@shop.example', apiKey: 'pm_test' }, fakeFetch).send(msg);
  assert.equal(calls[0]!.url, 'https://api.resend.com/emails');
  assert.equal((calls[0]!.init.headers as Record<string, string>).Authorization, 'Bearer re_test');
  assert.deepEqual(JSON.parse(String(calls[0]!.init.body)).to, ['buyer@example.com']);
  assert.equal(calls[1]!.url, 'https://api.postmarkapp.com/email');
  assert.equal((calls[1]!.init.headers as Record<string, string>)['X-Postmark-Server-Token'], 'pm_test');
  assert.equal(JSON.parse(String(calls[1]!.init.body)).HtmlBody, '<p>Html</p>');
  assert.throws(() => createMailer({ provider: 'carrier-pigeon', from: 'x' }), /Unknown EMAIL_PROVIDER/);
});

test('stores: memory TTL, KV adapter, Upstash adapter', async () => {
  let clock = 0;
  const mem = new MemoryStore(() => clock);
  await mem.put('a', { x: 1 }, { ttlSeconds: 10 });
  assert.deepEqual(await mem.get('a'), { x: 1 });
  clock = 10_001;
  assert.equal(await mem.get('a'), null);

  const kvData = new Map<string, { value: string; ttl?: number }>();
  const kv = new KVStore({
    get: async (k: string) => (kvData.has(k) ? JSON.parse(kvData.get(k)!.value) : null),
    put: async (k: string, v: string, o?: { expirationTtl?: number }) => void kvData.set(k, { value: v, ttl: o?.expirationTtl }),
    delete: async (k: string) => void kvData.delete(k),
  });
  await kv.put('b', [1, 2], { ttlSeconds: 5 });
  assert.deepEqual(await kv.get('b'), [1, 2]);
  assert.equal(kvData.get('b')!.ttl, 60, 'KV TTL is clamped to the 60s minimum');

  const commands: unknown[] = [];
  const upstash = new UpstashStore({
    url: 'https://redis.example',
    token: 't',
    fetch: (async (_u: string, init: RequestInit) => {
      const cmd = JSON.parse(String(init.body));
      commands.push(cmd);
      return new Response(JSON.stringify({ result: cmd[0] === 'GET' ? JSON.stringify({ y: 2 }) : 'OK' }));
    }) as unknown as typeof fetch,
  });
  await upstash.put('c', { y: 2 }, { ttlSeconds: 30 });
  assert.deepEqual(await upstash.get('c'), { y: 2 });
  assert.deepEqual(commands[0], ['SET', 'c', '{"y":2}', 'EX', 30]);
});
