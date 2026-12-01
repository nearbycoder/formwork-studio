/**
 * /checkout/complete/ — Stripe redirects here with ?payment_intent=…&payment_intent_client_secret=…
 * Poll the checkout service until the order is fulfilled, then show receipt + licence + downloads.
 */
import { renderOrder, type OrderResponse } from './order-view';

const root = document.querySelector<HTMLElement>('[data-complete]');
if (root) run(root);

function message(root: HTMLElement, text: string, tone: 'info' | 'error' = 'info') {
  const p = document.createElement('p');
  p.className = 'state';
  p.dataset.state = tone;
  p.textContent = text;
  root.replaceChildren(p);
}

async function run(root: HTMLElement) {
  const api = root.dataset.api ?? '';
  const params = new URLSearchParams(location.search);
  const pi = params.get('payment_intent');
  const secret = params.get('payment_intent_client_secret');
  const redirectStatus = params.get('redirect_status');

  if (!api) return message(root, 'This store is a preview — no orders can be placed yet.');
  if (!pi || !secret) return message(root, 'There is no order to show here. If you just paid, check your email for your receipt and licence.', 'error');
  if (redirectStatus === 'failed') return message(root, 'Your payment did not go through and you have not been charged. Please go back and try again.', 'error');

  const deadline = Date.now() + 90_000;
  let delay = 1200;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(`${api}/api/orders/${encodeURIComponent(pi)}?client_secret=${encodeURIComponent(secret)}`);
      const data = (await response.json()) as OrderResponse & { error?: { message?: string } };
      if (response.status === 404) return message(root, 'We could not find this order. If you were charged, contact support with your receipt.', 'error');
      if (response.ok && data.status === 'paid') return renderOrder(root, data);
      if (data.status === 'review') return message(root, 'Your payment was received and your order is being reviewed. We will email your download shortly.');
      if (data.status === 'refunded' || data.status === 'disputed') return message(root, 'This order has been refunded or disputed, so downloads are unavailable.', 'error');
      if (data.status === 'canceled') return message(root, 'This payment was cancelled and you have not been charged.', 'error');
      message(root, data.status === 'processing' ? 'Your bank is processing the payment — this page updates automatically.' : 'Confirming your payment with Stripe…');
    } catch {
      message(root, 'Reconnecting…');
    }
    await new Promise((r) => setTimeout(r, delay));
    delay = Math.min(delay * 1.3, 4000);
  }
  message(root, 'This is taking longer than usual. Your receipt email will include your licence and download link as soon as the payment clears.', 'error');
}
