/** /downloads/ — recover a purchase with email + licence ID, or have links emailed. */
import { renderOrder, type OrderResponse } from './order-view';

const page = document.querySelector<HTMLElement>('[data-downloads-page]');
if (page) init(page);

function init(page: HTMLElement) {
  const api = page.dataset.api ?? '';
  const result = document.querySelector<HTMLElement>('[data-result]')!;
  const prefill = new URLSearchParams(location.search).get('license');
  if (prefill) page.querySelector<HTMLInputElement>('#r-license')!.value = prefill;

  for (const form of page.querySelectorAll<HTMLFormElement>('form[data-recover]')) {
    const error = form.querySelector<HTMLElement>('[data-error]')!;
    const sent = form.querySelector<HTMLElement>('[data-sent]');
    const button = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      error.textContent = '';
      if (sent) sent.textContent = '';
      if (!api) {
        error.textContent = 'The store is a preview — there are no purchases yet.';
        return;
      }
      const invalid = [...form.querySelectorAll<HTMLInputElement>('input')].find((i) => !i.value.trim() || !i.checkValidity());
      if (invalid) {
        error.textContent = invalid.type === 'email' ? 'Enter the email address you used at checkout.' : 'Enter your licence ID (it starts with FWL-).';
        invalid.focus();
        return;
      }
      const body = Object.fromEntries(new FormData(form)) as Record<string, string>;
      button.disabled = true;
      try {
        const response = await fetch(`${api}/api/recover`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        });
        const data = (await response.json().catch(() => ({}))) as OrderResponse & { message?: string; error?: { message?: string } };
        if (!response.ok) {
          error.textContent = data.error?.message ?? 'Something went wrong. Please try again.';
          return;
        }
        if (form.dataset.recover === 'email') {
          if (sent) sent.textContent = data.message ?? 'If that address has purchases, we have emailed links to it.';
          form.reset();
          return;
        }
        renderOrder(result, data);
        result.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      } catch {
        error.textContent = 'Could not reach the download service. Please try again.';
      } finally {
        button.disabled = false;
      }
    });
  }
}
