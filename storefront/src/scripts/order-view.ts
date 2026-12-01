/** Shared rendering of an order + downloads (used by /checkout/complete/ and /downloads/). */
export interface OrderResponse {
  status: string;
  order?: {
    number: string;
    licenseId: string;
    status: string;
    item: { id: string; name: string; kind: string };
    license: { tier: string; name: string };
    amountFormatted: string;
    email: string;
    createdAt: string;
    testMode: boolean;
  };
  downloads?: { id: string; name: string; version: string; fileName: string; url: string; expiresAt: string }[];
}

const dateFmt = new Intl.DateTimeFormat('en-US', { dateStyle: 'long' });
const timeFmt = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeStyle: 'short' });

export function renderOrder(target: HTMLElement, data: OrderResponse): void {
  const tpl = document.querySelector<HTMLTemplateElement>('#order-template');
  const itemTpl = document.querySelector<HTMLTemplateElement>('#download-item');
  if (!tpl || !itemTpl || !data.order) return;
  const node = tpl.content.cloneNode(true) as DocumentFragment;
  const o = data.order;
  const set = (field: string, value: string) => node.querySelectorAll(`[data-field="${field}"]`).forEach((el) => (el.textContent = value));
  set('product', o.item.name);
  set('license', `${o.license.name} licence${o.item.kind === 'bundle' ? ` — all ${data.downloads?.length ?? ''} templates`.replace('  ', ' ') : ''}`);
  set('number', o.number);
  set('date', dateFmt.format(new Date(o.createdAt)));
  set('amount', o.amountFormatted);
  set('email', o.email);
  set('licenseId', o.licenseId);
  if (!o.testMode) node.querySelector('[data-if="test"]')?.remove();

  const list = node.querySelector('[data-downloads]')!;
  for (const d of data.downloads ?? []) {
    const li = itemTpl.content.cloneNode(true) as DocumentFragment;
    const a = li.querySelector('a')!;
    a.href = d.url;
    li.querySelector('[data-dl-label]')!.textContent = `Download ${d.name} ${d.version}`;
    li.querySelector('[data-dl-file]')!.textContent = d.fileName;
    list.append(li);
  }
  const expiry = data.downloads?.[0]?.expiresAt;
  set('expiry', expiry ? `Links expire ${timeFmt.format(new Date(expiry))}. Your receipt email has its own links.` : '');

  const copy = node.querySelector<HTMLButtonElement>('[data-copy]')!;
  const label = node.querySelector<HTMLElement>('[data-copy-label]')!;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(o.licenseId);
      label.textContent = 'Copied';
    } catch {
      label.textContent = 'Select & copy';
    }
    setTimeout(() => (label.textContent = 'Copy'), 2500);
  });
  target.replaceChildren(node);
}
