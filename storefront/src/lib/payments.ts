/**
 * Payment mode for this build:
 *  - "preview": no checkout service configured — the store is browsable, buying is disabled.
 *  - "test":    Stripe test keys; a test-mode banner is shown everywhere.
 *  - "live":    real payments.
 */
export const checkoutApi = (import.meta.env.PUBLIC_CHECKOUT_API ?? '').replace(/\/+$/, '');
export const publishableKey = import.meta.env.PUBLIC_STRIPE_PUBLISHABLE_KEY ?? '';
export const paymentMode: 'preview' | 'test' | 'live' = !checkoutApi || !publishableKey ? 'preview' : publishableKey.startsWith('pk_live_') ? 'live' : 'test';
/** Versioned Stripe.js (matches the API version pinned by the checkout service). */
export const STRIPE_JS_URL = 'https://js.stripe.com/endive/stripe.js';
