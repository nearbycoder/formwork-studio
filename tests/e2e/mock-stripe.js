/*
 * Test double for https://js.stripe.com/endive/stripe.js used by the purchase E2E test.
 * Implements the subset of Stripe.js the buy screen calls: Stripe(), elements(),
 * create('payment').mount/on, elements.submit/update, confirmPayment.
 *
 * Cards: 4242424242424242 succeeds (redirects like Stripe does),
 *        4000000000000002 is declined (confirmPayment resolves with an error).
 */
(function () {
  let lastCheckout = null;
  const nativeFetch = window.fetch.bind(window);
  // Remember the PaymentIntent id returned by our own /api/checkout call, the way
  // real Stripe knows which intent a client secret belongs to.
  window.fetch = async function (input, init) {
    const response = await nativeFetch(input, init);
    try {
      if (String(input).endsWith('/api/checkout') && response.ok) lastCheckout = await response.clone().json();
    } catch (e) {}
    return response;
  };

  window.Stripe = function (publishableKey) {
    if (!/^pk_test_/.test(publishableKey)) throw new Error('mock Stripe.js only accepts pk_test_ keys');
    window.__stripeMock = { publishableKey, calls: [] };
    return {
      elements(options) {
        window.__stripeMock.calls.push(['elements', options]);
        const handlers = {};
        let host = null;
        const element = {
          mount(target) {
            host = typeof target === 'string' ? document.querySelector(target) : target;
            host.innerHTML =
              '<div data-testid="mock-payment-element" style="display:grid;gap:8px;padding:12px;border:2px solid currentColor">' +
              '<label style="display:grid;gap:4px;font-weight:700">Card number (test)<input data-testid="mock-card" inputmode="numeric" autocomplete="off" style="padding:10px;border:2px solid currentColor"></label>' +
              '</div>';
            setTimeout(() => (handlers.ready || []).forEach((h) => h({})), 30);
          },
          on(event, handler) {
            (handlers[event] = handlers[event] || []).push(handler);
          },
        };
        return {
          create(type, opts) {
            window.__stripeMock.calls.push(['create', type, opts]);
            return element;
          },
          update(opts) {
            window.__stripeMock.calls.push(['update', opts]);
          },
          async submit() {
            const card = host && host.querySelector('[data-testid="mock-card"]').value.replace(/\s/g, '');
            if (!card || card.length < 16) return { error: { type: 'validation_error', message: 'Your card number is incomplete.' } };
            return {};
          },
          __card() {
            return host ? host.querySelector('[data-testid="mock-card"]').value.replace(/\s/g, '') : '';
          },
        };
      },
      async confirmPayment({ elements, clientSecret, confirmParams }) {
        window.__stripeMock.calls.push(['confirmPayment', { clientSecret, confirmParams }]);
        if (elements.__card() === '4000000000000002') {
          return { error: { type: 'card_error', code: 'card_declined', message: 'Your card was declined.' } };
        }
        const pi = (lastCheckout && lastCheckout.paymentIntentId) || clientSecret.split('_secret_')[0];
        const url = new URL(confirmParams.return_url);
        url.searchParams.set('payment_intent', pi);
        url.searchParams.set('payment_intent_client_secret', clientSecret);
        url.searchParams.set('redirect_status', 'succeeded');
        window.location.assign(url.href);
        return new Promise(() => {});
      },
    };
  };
})();
