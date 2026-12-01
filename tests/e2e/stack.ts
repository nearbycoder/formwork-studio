/**
 * Local stack for the purchase E2E test:
 *   stripe-mock :4910 · mock GitHub releases :4911 · mail catcher :4912
 *   checkout service (Node adapter) :4920 · storefront test build :4930/formwork/
 */
import { spawn, spawnSync, type ChildProcess } from 'node:child_process';
import { createHmac } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { createServer, type Server } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
// @ts-expect-error — plain ESM module
import { serveStatic } from '../../scripts/serve-static.mjs';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const PORTS = { stripe: 4910, github: 4911, mail: 4912, checkout: 4920, store: 4930 };
export const STORE = `http://127.0.0.1:${PORTS.store}/formwork/`;
export const API = `http://127.0.0.1:${PORTS.checkout}`;
export const WEBHOOK_SECRET = 'whsec_e2e_formwork_secret';
const REPO = 'formwork-e2e/releases';
const GH_TOKEN = 'github_pat_e2e_scoped';

export interface Email {
  to: string;
  subject: string;
  text: string;
  html: string;
}

async function up(url: string, init?: RequestInit) {
  try {
    return (await fetch(url, { ...init, signal: AbortSignal.timeout(800) })).status < 500;
  } catch {
    return false;
  }
}
async function waitFor(check: () => Promise<boolean>, label: string, ms = 30_000) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    if (await check()) return;
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error(`Timed out waiting for ${label}`);
}

export async function startStack() {
  const children: ChildProcess[] = [];
  const servers: Server[] = [];

  // 1. stripe-mock
  const stripeProbe = () => up(`http://127.0.0.1:${PORTS.stripe}/v1/balance`, { headers: { Authorization: 'Bearer sk_test_123' } });
  if (!(await stripeProbe())) {
    children.push(spawn('stripe-mock', ['-http-port', String(PORTS.stripe), '-https-port', '4909'], { stdio: 'ignore' }));
    await waitFor(stripeProbe, 'stripe-mock');
  }

  // 2. Mock GitHub release host serving the real packaged zips from release/
  const releaseDir = path.join(ROOT, 'release');
  const zips = existsSync(releaseDir) ? readdirSync(releaseDir).filter((f) => f.endsWith('.zip')) : [];
  const assets = zips.map((name, i) => ({ id: 500 + i, name, size: readFileSync(path.join(releaseDir, name)).length }));
  const github = createServer((req, res) => {
    const url = new URL(req.url ?? '/', 'http://localhost');
    const authed = req.headers.authorization === `Bearer ${GH_TOKEN}`;
    if (url.pathname === `/repos/${REPO}/releases/latest`) {
      res.writeHead(authed ? 200 : 404, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify(authed ? { tag_name: 'e2e', assets } : { message: 'Not Found' }));
    }
    const m = new RegExp(`^/repos/${REPO}/releases/assets/(\\d+)$`).exec(url.pathname);
    if (m && authed) {
      const asset = assets.find((a) => a.id === Number(m[1]));
      if (!asset) return res.writeHead(404).end();
      res.writeHead(302, { Location: `http://127.0.0.1:${PORTS.github}/storage/${asset.name}?sig=e2e` });
      return res.end();
    }
    const s = /^\/storage\/(.+)$/.exec(url.pathname);
    if (s && !req.headers.authorization) {
      const file = path.join(releaseDir, path.basename(decodeURIComponent(s[1]!)));
      if (!existsSync(file)) return res.writeHead(404).end();
      res.writeHead(200, { 'Content-Type': 'application/octet-stream' });
      return res.end(readFileSync(file));
    }
    res.writeHead(404).end();
  });
  await new Promise<void>((r) => github.listen(PORTS.github, '127.0.0.1', () => r()));
  servers.push(github);

  // 3. Mail catcher (EMAIL_PROVIDER=webhook)
  const emails: Email[] = [];
  const mail = createServer(async (req, res) => {
    const chunks: Buffer[] = [];
    for await (const c of req) chunks.push(c as Buffer);
    emails.push(JSON.parse(Buffer.concat(chunks).toString('utf8')));
    res.writeHead(202).end('{}');
  });
  await new Promise<void>((r) => mail.listen(PORTS.mail, '127.0.0.1', () => r()));
  servers.push(mail);

  // 4. Checkout service (Node adapter)
  const checkout = spawn(process.execPath, [path.join(ROOT, 'services/checkout/src/node-server.ts')], {
    cwd: path.join(ROOT, 'services/checkout'),
    env: {
      ...process.env,
      PORT: String(PORTS.checkout),
      STRIPE_SECRET_KEY: 'sk_test_123',
      STRIPE_WEBHOOK_SECRET: WEBHOOK_SECRET,
      STRIPE_API_BASE: `http://127.0.0.1:${PORTS.stripe}`,
      SIGNING_SECRET: 'e2e-signing-secret-0123456789abcdef-0123456789',
      PUBLIC_STORE_URL: STORE,
      ALLOWED_ORIGINS: `http://127.0.0.1:${PORTS.store}`,
      ASSET_SOURCE: 'github',
      GITHUB_TOKEN: GH_TOKEN,
      GITHUB_RELEASES_REPO: REPO,
      GITHUB_RELEASE_TAG: 'latest',
      GITHUB_API_BASE: `http://127.0.0.1:${PORTS.github}`,
      EMAIL_PROVIDER: 'webhook',
      EMAIL_WEBHOOK_URL: `http://127.0.0.1:${PORTS.mail}/send`,
      EMAIL_FROM: 'Formwork <orders@formwork.example>',
      SUPPORT_EMAIL: 'support@formwork.example',
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let checkoutLog = '';
  checkout.stdout?.on('data', (d) => (checkoutLog += d));
  checkout.stderr?.on('data', (d) => (checkoutLog += d));
  children.push(checkout);
  await waitFor(() => up(`${API}/api/health`), 'checkout service').catch((e) => {
    throw new Error(`${e.message}\n${checkoutLog}`);
  });

  // 5. Storefront built in test mode against the local checkout service
  const outDir = path.join(ROOT, 'storefront', 'dist-e2e');
  const build = spawnSync('npx', ['astro', 'build', '--outDir', outDir], {
    cwd: path.join(ROOT, 'storefront'),
    env: { ...process.env, BASE_PATH: '/formwork/', SITE_URL: `http://127.0.0.1:${PORTS.store}`, PUBLIC_CHECKOUT_API: API, PUBLIC_STRIPE_PUBLISHABLE_KEY: 'pk_test_e2e_formwork' },
    encoding: 'utf8',
  });
  if (build.status !== 0) throw new Error(`storefront e2e build failed:\n${build.stdout}\n${build.stderr}`);
  servers.push(await serveStatic({ dir: outDir, port: PORTS.store, base: '/formwork/' }));

  return {
    emails,
    zips,
    log: () => checkoutLog,
    async stop() {
      for (const s of servers) await new Promise<void>((r) => s.close(() => r()));
      for (const c of children) c.kill();
    },
  };
}

/** Send a Stripe event exactly as Stripe would: JSON body + HMAC Stripe-Signature header. */
export async function sendWebhook(type: string, object: Record<string, unknown>) {
  const event = {
    id: `evt_e2e_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`,
    object: 'event',
    api_version: '2026-09-30.endive',
    created: Math.floor(Date.now() / 1000),
    livemode: false,
    type,
    data: { object },
  };
  const payload = JSON.stringify(event);
  const t = Math.floor(Date.now() / 1000);
  const sig = createHmac('sha256', WEBHOOK_SECRET).update(`${t}.${payload}`).digest('hex');
  return fetch(`${API}/api/webhooks/stripe`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Stripe-Signature': `t=${t},v1=${sig}` },
    body: payload,
  });
}

export function succeededIntent(id: string, item: string, license: string, email: string, amount: number) {
  return {
    id,
    object: 'payment_intent',
    amount,
    amount_received: amount,
    currency: 'usd',
    status: 'succeeded',
    livemode: false,
    metadata: { item, license, email },
    receipt_email: email,
    latest_charge: `ch_${id.slice(3)}`,
    created: Math.floor(Date.now() / 1000),
  };
}
