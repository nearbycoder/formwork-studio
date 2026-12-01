/**
 * Workers compatibility: runs the real Worker bundle in workerd via `wrangler dev`
 * (local mode, simulated KV) and drives the full purchase → delivery → refund flow
 * over HTTP against stripe-mock, the mock GitHub host and the mail catcher.
 *
 * Skip with SKIP_WORKER_TESTS=1 (e.g. where wrangler can't run).
 */
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn, type ChildProcess } from 'node:child_process';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  PORTS,
  ensureStripeMock,
  env,
  fakeZip,
  paymentIntentObject,
  signedWebhookRequest,
  startMailCatcher,
  startMockGitHub,
  stripeEvent,
  waitFor,
  type MockGitHub,
} from './helpers.ts';

const skip = process.env.SKIP_WORKER_TESTS === '1';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASE = `http://127.0.0.1:${PORTS.worker}`;
const files = { 'formwork-hearth-1.0.0.zip': fakeZip('hearth'), 'formwork-datum-1.0.0.zip': fakeZip('datum') };

let wrangler: ChildProcess | undefined;
let stateDir = '';
let stripeMock: { stop: () => void };
let github: MockGitHub;
let mail: Awaited<ReturnType<typeof startMailCatcher>>;
let output = '';

before(async () => {
  if (skip) return;
  stripeMock = await ensureStripeMock();
  github = await startMockGitHub(files);
  mail = await startMailCatcher();
  stateDir = await mkdtemp(path.join(os.tmpdir(), 'formwork-worker-'));
  const envFile = path.join(stateDir, 'worker.env');
  await writeFile(
    envFile,
    Object.entries(env({ ALLOWED_ORIGINS: 'http://127.0.0.1:4930' }))
      .map(([k, v]) => `${k}=${JSON.stringify(v)}`)
      .join('\n'),
  );
  wrangler = spawn(
    path.join(ROOT, 'node_modules', '.bin', 'wrangler'),
    ['dev', '--port', String(PORTS.worker), '--ip', '127.0.0.1', '--env-file', envFile, '--persist-to', path.join(stateDir, 'state'), '--show-interactive-dev-session=false', '--log-level', 'warn'],
    { cwd: ROOT, env: { ...process.env, WRANGLER_SEND_METRICS: 'false', CI: '1' }, stdio: ['ignore', 'pipe', 'pipe'] },
  );
  wrangler.stdout?.on('data', (d) => (output += d));
  wrangler.stderr?.on('data', (d) => (output += d));
  await waitFor(
    async () => {
      try {
        return (await fetch(`${BASE}/api/health`, { signal: AbortSignal.timeout(1000) })).ok;
      } catch {
        return false;
      }
    },
    60_000,
    'wrangler dev',
  ).catch((err) => {
    throw new Error(`${err.message}\n--- wrangler output ---\n${output}`);
  });
});

after(async () => {
  wrangler?.kill('SIGINT');
  await new Promise((r) => setTimeout(r, 500));
  if (wrangler && wrangler.exitCode === null) wrangler.kill('SIGKILL');
  await github?.close();
  await mail?.close();
  stripeMock?.stop();
  if (stateDir) await rm(stateDir, { recursive: true, force: true });
});

test('full purchase, delivery, recovery and refund flow inside workerd', { skip }, async () => {
  const health = await (await fetch(`${BASE}/api/health`)).json();
  assert.equal(health.store, 'cloudflare-kv', 'uses the KV binding in workerd');
  assert.equal(health.testMode, true);

  // 1. Buyer starts checkout from the store.
  const created = await fetch(`${BASE}/api/checkout`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: 'http://127.0.0.1:4930' },
    body: JSON.stringify({ item: 'hearth', license: 'unlimited', email: 'clinic.owner@example.com' }),
  });
  assert.equal(created.status, 200, await created.clone().text());
  assert.equal(created.headers.get('access-control-allow-origin'), 'http://127.0.0.1:4930');
  const checkout = await created.json();
  assert.equal(checkout.amount, 14900);

  // 2. Stripe confirms payment → signed webhook.
  const event = stripeEvent(
    'payment_intent.succeeded',
    paymentIntentObject(checkout.paymentIntentId, { item: 'hearth', license: 'unlimited', email: 'clinic.owner@example.com', amount: 14900 }),
  );
  const hook = await fetch(await signedWebhookRequest(BASE, event));
  assert.equal(hook.status, 200, await hook.clone().text());
  const forged = await fetch(await signedWebhookRequest(BASE, event, 'whsec_wrong'));
  assert.equal(forged.status, 400);
  assert.equal(mail.emails.length, 1);
  const licenseId = /FWL-[0-9A-Z-]{19}/.exec(mail.emails[0]!.text)![0];

  // 3. Return page shows the receipt + signed link.
  const status = await (await fetch(`${BASE}/api/orders/${checkout.paymentIntentId}?client_secret=${encodeURIComponent(checkout.clientSecret)}`)).json();
  assert.equal(status.status, 'paid');
  assert.equal(status.order.licenseId, licenseId);
  assert.ok(status.downloads[0].url.startsWith(`${BASE}/api/download?token=`));

  // 4. Download streams from the private release host.
  const download = await fetch(status.downloads[0].url);
  assert.equal(download.status, 200);
  assert.equal(download.headers.get('content-disposition'), 'attachment; filename="formwork-hearth-1.0.0.zip"');
  assert.deepEqual(new Uint8Array(await download.arrayBuffer()), files['formwork-hearth-1.0.0.zip']);
  assert.equal(github.requests.find((r) => r.path.startsWith('/storage/'))?.authorization, undefined);

  // 5. Re-download page.
  const recovered = await fetch(`${BASE}/api/recover`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'clinic.owner@example.com', licenseId }),
  });
  assert.equal(recovered.status, 200);

  // 6. Refund revokes access.
  const refund = stripeEvent('charge.refunded', { id: 'ch_w', object: 'charge', amount: 14900, amount_refunded: 14900, refunded: true, payment_intent: checkout.paymentIntentId });
  assert.equal((await fetch(await signedWebhookRequest(BASE, refund))).status, 200);
  assert.equal((await fetch(status.downloads[0].url)).status, 403);
});
