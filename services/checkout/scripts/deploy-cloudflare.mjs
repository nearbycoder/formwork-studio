#!/usr/bin/env node
/**
 * One-command deploy to Cloudflare Workers.
 *
 *   npm run deploy                # uses .env.production
 *   npm run deploy -- --dry-run   # validate and bundle without touching Cloudflare
 *
 * Steps: validate .env.production → ensure the ORDERS KV namespace exists →
 * write wrangler.deploy.jsonc with its id and your vars → upload secrets with
 * `wrangler secret bulk` → `wrangler deploy`. Requires `npx wrangler login` once.
 */
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync, rmSync, mkdtempSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dryRun = process.argv.includes('--dry-run');
const envFile = path.join(ROOT, process.argv.find((a) => a.startsWith('--env='))?.slice(6) ?? '.env.production');
const wrangler = path.join(ROOT, 'node_modules', '.bin', 'wrangler');
const SECRET_KEYS = ['STRIPE_SECRET_KEY', 'STRIPE_WEBHOOK_SECRET', 'SIGNING_SECRET', 'GITHUB_TOKEN', 'EMAIL_API_KEY', 'EMAIL_WEBHOOK_SECRET', 'UPSTASH_REDIS_REST_TOKEN'];
const REQUIRED = ['STRIPE_SECRET_KEY', 'STRIPE_WEBHOOK_SECRET', 'SIGNING_SECRET', 'PUBLIC_STORE_URL'];

function fail(message) {
  console.error(`\n✗ ${message}`);
  process.exit(1);
}

if (!existsSync(envFile)) fail(`Missing ${path.basename(envFile)} — copy .env.example to .env.production and fill it in.`);
const env = Object.fromEntries(
  readFileSync(envFile, 'utf8')
    .split(/\r?\n/)
    .filter((l) => l.trim() && !l.trim().startsWith('#'))
    .map((l) => {
      const i = l.indexOf('=');
      const raw = l.slice(i + 1).trim();
      const quoted = /^(['"])(.*)\1$/.exec(raw);
      return [l.slice(0, i).trim(), quoted ? quoted[2] : raw.replace(/\s+#.*$/, '')];
    }),
);
const missing = REQUIRED.filter((k) => !env[k]);
if (missing.length) fail(`${path.basename(envFile)} is missing: ${missing.join(', ')}`);
if ((env.ASSET_SOURCE ?? 'github') === 'github' && (!env.GITHUB_TOKEN || !env.GITHUB_RELEASES_REPO)) fail('ASSET_SOURCE=github needs GITHUB_TOKEN and GITHUB_RELEASES_REPO');
if (env.SIGNING_SECRET.length < 32) fail('SIGNING_SECRET must be at least 32 characters (try: openssl rand -base64 48)');
console.log(`✓ ${path.basename(envFile)} looks complete (${env.STRIPE_SECRET_KEY.startsWith('sk_live_') ? 'LIVE' : 'test'} mode)`);

const run = (args, opts = {}) => execFileSync(wrangler, args, { cwd: ROOT, encoding: 'utf8', env: { ...process.env, WRANGLER_SEND_METRICS: 'false' }, ...opts });

let kvId = '00000000000000000000000000000000';
if (!dryRun) {
  try {
    run(['whoami']);
  } catch {
    fail('Not logged in to Cloudflare. Run: npx wrangler login');
  }
  const list = JSON.parse(run(['kv', 'namespace', 'list']));
  const existing = list.find((ns) => ns.title === 'formwork-checkout-ORDERS' || ns.title === 'formwork-orders');
  if (existing) kvId = existing.id;
  else {
    const out = run(['kv', 'namespace', 'create', 'formwork-orders']);
    kvId = /"?id"?\s*[:=]\s*"([0-9a-f]{32})"/.exec(out)?.[1] ?? fail(`Could not read the new KV namespace id from:\n${out}`);
  }
  console.log(`✓ KV namespace ORDERS = ${kvId}`);
}

const base = readFileSync(path.join(ROOT, 'wrangler.jsonc'), 'utf8').replace(/^\s*\/\/.*$/gm, '');
const config = JSON.parse(base);
config.kv_namespaces = [{ binding: 'ORDERS', id: kvId }];
config.vars = { ...config.vars };
for (const [k, v] of Object.entries(env)) if (!SECRET_KEYS.includes(k)) config.vars[k] = v;
const deployConfig = path.join(ROOT, 'wrangler.deploy.jsonc');
writeFileSync(deployConfig, JSON.stringify(config, null, 2));
console.log('✓ wrote wrangler.deploy.jsonc');

const secrets = Object.fromEntries(Object.entries(env).filter(([k, v]) => SECRET_KEYS.includes(k) && v));
if (dryRun) {
  console.log(`• would upload secrets: ${Object.keys(secrets).join(', ')}`);
  const r = spawnSync(wrangler, ['deploy', '--dry-run', '--outdir', '.wrangler/dist', '--config', deployConfig], { cwd: ROOT, stdio: 'inherit', env: { ...process.env, WRANGLER_SEND_METRICS: 'false' } });
  process.exit(r.status ?? 1);
}

const tmp = mkdtempSync(path.join(os.tmpdir(), 'formwork-secrets-'));
const secretsFile = path.join(tmp, 'secrets.json');
writeFileSync(secretsFile, JSON.stringify(secrets), { mode: 0o600 });
try {
  run(['secret', 'bulk', secretsFile, '--config', deployConfig], { stdio: 'inherit' });
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
console.log('✓ secrets uploaded');
const deploy = spawnSync(wrangler, ['deploy', '--config', deployConfig], { cwd: ROOT, stdio: 'inherit', env: { ...process.env, WRANGLER_SEND_METRICS: 'false' } });
if (deploy.status !== 0) fail('wrangler deploy failed');
console.log('\n✓ Deployed. Next: create the Stripe webhook endpoint for <worker-url>/api/webhooks/stripe (npm run stripe:setup -- --webhook-url …) and set PUBLIC_CHECKOUT_API in the storefront.');
