#!/usr/bin/env node
/**
 * One-time Stripe setup from catalog/catalog.json:
 *  - creates (or reuses) a Product per catalog item and a Price per licence tier,
 *    addressed by lookup keys such as `precedent_single` (handy for reports and tax codes);
 *  - optionally creates the webhook endpoint and prints its signing secret.
 *
 *   STRIPE_SECRET_KEY=sk_test_… node scripts/stripe-setup.mjs
 *   STRIPE_SECRET_KEY=sk_test_… node scripts/stripe-setup.mjs --webhook-url https://checkout.example.com/api/webhooks/stripe
 *
 * Safe to re-run. Point STRIPE_API_BASE at stripe-mock to rehearse it offline.
 */
import { readFile } from 'node:fs/promises';

const API = (process.env.STRIPE_API_BASE ?? 'https://api.stripe.com').replace(/\/$/, '');
const KEY = process.env.STRIPE_SECRET_KEY;
const VERSION = '2026-09-30.endive';
const args = process.argv.slice(2);
const webhookUrl = args.includes('--webhook-url') ? args[args.indexOf('--webhook-url') + 1] : undefined;

if (!KEY) {
  console.error('Set STRIPE_SECRET_KEY (use a test key first: sk_test_…).');
  process.exit(1);
}
if (KEY.startsWith('sk_live_') && !args.includes('--live')) {
  console.error('Refusing to run against a live key without --live.');
  process.exit(1);
}

function encode(params, prefix = '', out = new URLSearchParams()) {
  for (const [k, v] of Object.entries(params)) {
    if (v === undefined) continue;
    const name = prefix ? `${prefix}[${k}]` : k;
    if (Array.isArray(v)) v.forEach((x, i) => (typeof x === 'object' ? encode(x, `${name}[${i}]`, out) : out.append(`${name}[${i}]`, String(x))));
    else if (v && typeof v === 'object') encode(v, name, out);
    else out.append(name, String(v));
  }
  return out;
}

async function stripe(method, path, params) {
  const query = method === 'GET' && params ? `?${encode(params)}` : '';
  const res = await fetch(`${API}${path}${query}`, {
    method,
    headers: { Authorization: `Bearer ${KEY}`, 'Stripe-Version': VERSION, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: method === 'POST' ? encode(params ?? {}).toString() : undefined,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(`${method} ${path}: ${data.error?.message ?? res.status}`);
  return data;
}

const catalog = JSON.parse(await readFile(new URL('../../../catalog/catalog.json', import.meta.url), 'utf8'));
console.log(`Stripe setup — ${API} (${KEY.startsWith('sk_live_') ? 'LIVE' : 'test'} mode)\n`);

for (const item of catalog.items) {
  for (const [tier, amount] of Object.entries(item.prices)) {
    const lookupKey = `${item.id}_${tier}`;
    const existing = await stripe('GET', '/v1/prices', { lookup_keys: [lookupKey], active: true, limit: 1 });
    const match = existing.data?.find((p) => p.lookup_key === lookupKey);
    if (match && match.unit_amount === amount && match.currency === catalog.currency) {
      console.log(`✓ ${lookupKey.padEnd(22)} ${match.id} (exists)`);
      continue;
    }
    const price = await stripe('POST', '/v1/prices', {
      currency: catalog.currency,
      unit_amount: amount,
      lookup_key: lookupKey,
      transfer_lookup_key: true,
      tax_behavior: 'exclusive',
      product_data: {
        name: `${item.name} — ${catalog.licenses[tier].name} licence`,
        metadata: { catalog_item: item.id, license: tier },
        // Digital goods: "General - Electronically Supplied Services". Confirm with your tax adviser.
        tax_code: 'txcd_10000000',
      },
      metadata: { catalog_item: item.id, license: tier },
    });
    console.log(`+ ${lookupKey.padEnd(22)} ${price.id} ${(amount / 100).toFixed(2)} ${catalog.currency.toUpperCase()}`);
  }
}

if (webhookUrl) {
  const endpoint = await stripe('POST', '/v1/webhook_endpoints', {
    url: webhookUrl,
    api_version: VERSION,
    description: 'Formwork checkout & delivery',
    enabled_events: ['payment_intent.succeeded', 'payment_intent.payment_failed', 'charge.refunded', 'charge.dispute.created', 'charge.dispute.closed'],
  });
  console.log(`\nWebhook endpoint ${endpoint.id} → ${endpoint.url}`);
  console.log(`Signing secret (store as STRIPE_WEBHOOK_SECRET): ${endpoint.secret}`);
}
console.log('\nDone.');
