/**
 * Buy screen: Stripe Payment Element (deferred-intent flow) in Formwork's design.
 *
 * 1. Visitor picks a template + licence → amount updates (Elements is created in
 *    `mode: 'payment'` without an intent, so the price can change freely).
 * 2. On submit: elements.submit() validates the card form → POST /api/checkout
 *    creates the PaymentIntent server-side at the catalog price → confirmPayment()
 *    → Stripe redirects to /checkout/complete/.
 */
type Tier = 'single' | 'unlimited';
interface CheckoutData {
  mode: 'preview' | 'test' | 'live';
  api: string;
  publishableKey: string;
  stripeJs: string;
  currency: string;
  returnPath: string;
  items: { id: string; name: string; prices: Record<Tier, number> }[];
  licenses: Record<Tier, string>;
}

// Minimal typings for the parts of Stripe.js we use.
interface StripeError {
  message?: string;
  type?: string;
}
interface StripeElements {
  create(type: 'payment', options?: Record<string, unknown>): StripeElement;
  update(options: Record<string, unknown>): void;
  submit(): Promise<{ error?: StripeError }>;
}
interface StripeElement {
  mount(selector: string | HTMLElement): void;
  on(event: string, handler: (event: { complete?: boolean; error?: StripeError }) => void): void;
}
interface StripeInstance {
  elements(options: Record<string, unknown>): StripeElements;
  confirmPayment(options: { elements: StripeElements; clientSecret: string; confirmParams: Record<string, unknown> }): Promise<{ error?: StripeError }>;
}
declare global {
  interface Window {
    Stripe?: (key: string, options?: Record<string, unknown>) => StripeInstance;
  }
}

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window.Stripe) return resolve();
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.head.append(script);
  });
}

/** Payment Element appearance matched to the store's design tokens. */
function appearance() {
  const dark = document.documentElement.dataset.theme === 'dark';
  const ink = dark ? '#ece9e2' : '#141414';
  return {
    theme: dark ? 'night' : 'stripe',
    variables: {
      colorPrimary: dark ? '#ffd100' : '#141414',
      colorBackground: dark ? '#141414' : '#ffffff',
      colorText: ink,
      colorTextSecondary: dark ? '#a29e95' : '#57544e',
      colorDanger: dark ? '#ff8a80' : '#b3261e',
      fontFamily: 'Archivo, system-ui, -apple-system, Segoe UI, sans-serif',
      fontSizeBase: '16px',
      borderRadius: '0px',
      spacingUnit: '4px',
    },
    rules: {
      '.Input': { border: `2px solid ${ink}`, boxShadow: 'none' },
      '.Input:focus': { borderColor: ink, boxShadow: '0 0 0 3px #ffd100' },
      '.Tab': { border: `2px solid ${ink}`, boxShadow: 'none' },
      '.Tab:focus': { boxShadow: '0 0 0 3px #ffd100' },
      '.Tab--selected': { backgroundColor: '#ffd100', color: '#141414', borderColor: '#141414' },
      '.TabIcon--selected': { fill: '#141414' },
      '.TabLabel--selected': { color: '#141414' },
      '.Label': { fontWeight: '700' },
    },
  };
}

/** Pass the store's self-hosted Archivo to the Elements iframe (HTTPS only). */
function fontSources(): Record<string, string>[] {
  if (location.protocol !== 'https:') return [];
  try {
    for (const sheet of Array.from(document.styleSheets)) {
      for (const rule of Array.from(sheet.cssRules)) {
        if (rule instanceof CSSFontFaceRule && rule.style.getPropertyValue('font-family').includes('Archivo')) {
          const match = /url\(["']?([^"')]+)["']?\)/.exec(rule.style.getPropertyValue('src'));
          if (match) return [{ family: 'Archivo', src: `url(${new URL(match[1]!, location.href).href})`, weight: '400 900' }];
        }
      }
    }
  } catch {
    /* cross-origin stylesheet — fall back to system fonts */
  }
  return [];
}

function init(form: HTMLFormElement) {
  const data = JSON.parse(form.dataset.checkout ?? '{}') as CheckoutData;
  const submit = form.querySelector<HTMLButtonElement>('[data-submit]')!;
  const payLabel = form.querySelector<HTMLElement>('[data-pay-label]')!;
  const errorBox = form.querySelector<HTMLElement>('[data-error]')!;
  const totalEl = form.querySelector<HTMLElement>('[data-total]')!;
  const email = form.querySelector<HTMLInputElement>('#co-email')!;
  const agree = form.querySelector<HTMLInputElement>('#co-agree')!;
  const container = form.querySelector<HTMLElement>('#payment-element')!;
  const money = (cents: number, decimals = 2) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: data.currency.toUpperCase(), minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(cents / 100);

  // Initial selection from ?item=…&license=…
  const params = new URLSearchParams(location.search);
  const qItem = params.get('item');
  const qTier = params.get('license');
  if (qItem && data.items.some((i) => i.id === qItem)) form.querySelector<HTMLInputElement>(`input[name="item"][value="${qItem}"]`)!.checked = true;
  if (qTier === 'single' || qTier === 'unlimited') form.querySelector<HTMLInputElement>(`input[name="license"][value="${qTier}"]`)!.checked = true;

  const selection = () => {
    const itemId = (form.querySelector<HTMLInputElement>('input[name="item"]:checked')?.value ?? data.items[0]!.id) as string;
    const tier = (form.querySelector<HTMLInputElement>('input[name="license"]:checked')?.value ?? 'single') as Tier;
    const item = data.items.find((i) => i.id === itemId)!;
    return { item, tier, amount: item.prices[tier] };
  };

  let stripe: StripeInstance | undefined;
  let elements: StripeElements | undefined;
  let ready = false;

  const showError = (message: string) => {
    errorBox.textContent = message;
  };
  const setBusy = (busy: boolean) => {
    submit.disabled = busy || !ready;
    submit.setAttribute('aria-busy', String(busy));
    payLabel.textContent = busy ? 'Processing…' : data.mode === 'preview' ? 'Payments not live yet' : `Pay ${money(selection().amount)}`;
  };

  const render = () => {
    const { item, tier, amount } = selection();
    for (const el of form.querySelectorAll<HTMLElement>('[data-price-for]')) {
      const id = el.dataset.priceFor!;
      el.textContent = money(data.items.find((i) => i.id === id)!.prices[tier], 0);
    }
    totalEl.textContent = money(amount);
    if (data.mode !== 'preview') payLabel.textContent = `Pay ${money(amount)}`;
    history.replaceState(null, '', `?item=${encodeURIComponent(item.id)}&license=${tier}`);
    elements?.update({ amount });
  };
  form.addEventListener('change', (event) => {
    const name = (event.target as HTMLInputElement).name;
    if (name === 'item' || name === 'license') render();
  });
  render();

  if (data.mode === 'preview') {
    submit.disabled = true;
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      showError('This store is a preview — payments are not connected yet.');
    });
    return;
  }

  loadScript(data.stripeJs)
    .then(() => {
      if (!window.Stripe) throw new Error('Stripe.js unavailable');
      stripe = window.Stripe(data.publishableKey);
      elements = stripe.elements({
        mode: 'payment',
        amount: selection().amount,
        currency: data.currency,
        appearance: appearance(),
        fonts: fontSources(),
      });
      const paymentElement = elements.create('payment', { layout: { type: 'tabs', defaultCollapsed: false } });
      container.replaceChildren();
      container.dataset.state = 'mounting';
      paymentElement.mount(container);
      paymentElement.on('ready', () => {
        container.dataset.state = 'ready';
        ready = true;
        submit.disabled = false;
      });
      paymentElement.on('loaderror', () => showError('The payment form could not load. Please refresh the page.'));
      new MutationObserver(() => elements?.update({ appearance: appearance() })).observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-theme'],
      });
    })
    .catch(() => showError('Could not reach Stripe. Check your connection (or ad blocker) and reload the page.'));

  const attempt = (crypto.randomUUID?.() ?? `${Date.now()}${Math.random()}`).replace(/[^A-Za-z0-9]/g, '').slice(0, 32);

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    showError('');
    if (!email.value.trim() || !email.checkValidity()) {
      showError('Enter a valid email address — your licence is sent there.');
      email.focus();
      return;
    }
    if (!agree.checked) {
      showError('Please accept the terms to continue.');
      agree.focus();
      return;
    }
    if (!stripe || !elements) return;
    setBusy(true);
    try {
      const { error: validationError } = await elements.submit();
      if (validationError) {
        showError(validationError.message ?? 'Please check your payment details.');
        return;
      }
      const { item, tier } = selection();
      const response = await fetch(`${data.api}/api/checkout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ item: item.id, license: tier, email: email.value.trim(), attempt }),
      });
      const body = (await response.json().catch(() => ({}))) as { clientSecret?: string; error?: { message?: string } };
      if (!response.ok || !body.clientSecret) {
        showError(body.error?.message ?? 'Checkout is unavailable right now. Please try again in a moment.');
        return;
      }
      const { error } = await stripe.confirmPayment({
        elements,
        clientSecret: body.clientSecret,
        confirmParams: { return_url: new URL(data.returnPath, location.origin).href, receipt_email: email.value.trim() },
      });
      // confirmPayment only resolves here if something went wrong (success redirects).
      if (error) showError(error.message ?? 'Your payment could not be completed.');
    } catch {
      showError('Something went wrong. No payment was taken — please try again.');
    } finally {
      setBusy(false);
    }
  });
}

const form = document.querySelector<HTMLFormElement>('#checkout-form');
if (form) init(form);

export {};
