#!/usr/bin/env node
/**
 * Fabricate a Stripe event, sign it with your webhook secret and POST it to a
 * running checkout service — like `stripe trigger`, but offline.
 *
 *   node scripts/send-test-webhook.mjs payment_intent.succeeded \
 *     --pi pi_123 --item precedent --license single --email you@example.com \
 *     --url http://127.0.0.1:4920/api/webhooks/stripe --secret whsec_...
 *
 *   node scripts/send-test-webhook.mjs charge.refunded --pi pi_123 --amount 7900
 *
 * Defaults come from STRIPE_WEBHOOK_SECRET and CHECKOUT_URL environment variables.
 */
import { createHmac } from 'node:crypto';

const args = process.argv.slice(2);
const type = args[0];
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : fallback;
};
if (!type || type.startsWith('--')) {
  console.error('Usage: send-test-webhook.mjs <event-type> [--pi pi_…] [--item id] [--license single|unlimited] [--email x] [--amount cents] [--url …] [--secret whsec_…]');
  process.exit(1);
}
const secret = opt('secret', process.env.STRIPE_WEBHOOK_SECRET);
const url = opt('url', process.env.CHECKOUT_URL ? `${process.env.CHECKOUT_URL.replace(/\/$/, '')}/api/webhooks/stripe` : 'http://127.0.0.1:4920/api/webhooks/stripe');
if (!secret) {
  console.error('Provide --secret or STRIPE_WEBHOOK_SECRET');
  process.exit(1);
}
const pi = opt('pi', `pi_test_${Date.now().toString(36)}`);
const amount = Number(opt('amount', '7900'));
const item = opt('item', 'precedent');
const license = opt('license', 'single');
const email = opt('email', 'buyer@example.com');

let object;
switch (type) {
  case 'payment_intent.succeeded':
  case 'payment_intent.payment_failed':
    object = {
      id: pi, object: 'payment_intent', amount, amount_received: type.endsWith('succeeded') ? amount : 0, currency: 'usd',
      status: type.endsWith('succeeded') ? 'succeeded' : 'requires_payment_method', client_secret: `${pi}_secret_test`,
      livemode: false, metadata: { item, license, email }, receipt_email: email, latest_charge: `ch_${pi.slice(3)}`, created: Math.floor(Date.now() / 1000),
    };
    break;
  case 'charge.refunded':
    object = { id: `ch_${pi.slice(3)}`, object: 'charge', amount, amount_refunded: amount, refunded: true, payment_intent: pi };
    break;
  case 'charge.dispute.created':
  case 'charge.dispute.closed':
    object = { id: `dp_${pi.slice(3)}`, object: 'dispute', charge: `ch_${pi.slice(3)}`, payment_intent: pi, status: opt('status', type.endsWith('created') ? 'needs_response' : 'won') };
    break;
  default:
    console.error(`Unsupported event type ${type}`);
    process.exit(1);
}
const event = {
  id: `evt_test_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
  object: 'event', api_version: '2026-09-30.endive', created: Math.floor(Date.now() / 1000), livemode: false, type, data: { object },
};
const payload = JSON.stringify(event);
const timestamp = Math.floor(Date.now() / 1000);
const signature = createHmac('sha256', secret).update(`${timestamp}.${payload}`).digest('hex');
const response = await fetch(url, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', 'Stripe-Signature': `t=${timestamp},v1=${signature}` },
  body: payload,
});
console.log(`${type} (${event.id}) → ${response.status} ${await response.text()}`);
process.exit(response.ok ? 0 : 1);
