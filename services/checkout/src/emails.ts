/**
 * Transactional email content (receipt + licence, and purchase recovery).
 * Plain, accessible HTML with a text alternative; no images or tracking.
 */
import type { EmailMessage } from './mailer.ts';

export interface EmailLink {
  label: string;
  url: string;
}

export interface ReceiptEmailData {
  to: string;
  storeName: string;
  orderNumber: string;
  licenseId: string;
  productName: string;
  licenseName: string;
  amount: string;
  date: string;
  downloads: EmailLink[];
  linkExpiry: string;
  redownloadUrl: string;
  supportEmail?: string;
  testMode: boolean;
}

const esc = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function layout(title: string, body: string, testMode: boolean): string {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${esc(title)}</title></head>
<body style="margin:0;background:#f3f1ec;color:#141414;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;line-height:1.5">
<div style="max-width:560px;margin:0 auto;padding:32px 20px">
${testMode ? '<p style="margin:0 0 16px;padding:8px 12px;background:#ffe9a8;border:1px solid #c9a227;font-size:13px"><strong>Test mode</strong> — no real payment was taken.</p>' : ''}
<p style="margin:0 0 24px;font-size:22px;font-weight:800;letter-spacing:-0.02em">Formwork</p>
${body}
</div></body></html>`;
}

export function receiptEmail(d: ReceiptEmailData): EmailMessage {
  const subject = `${d.testMode ? '[TEST] ' : ''}Your ${d.productName} download — order ${d.orderNumber}`;
  const text = [
    d.testMode ? 'TEST MODE — no real payment was taken.\n' : '',
    `Thank you for buying ${d.productName}.`,
    '',
    `Order:    ${d.orderNumber}`,
    `Licence:  ${d.licenseName}`,
    `Licence ID: ${d.licenseId}`,
    `Amount:   ${d.amount}`,
    `Date:     ${d.date}`,
    '',
    `Download (links expire ${d.linkExpiry}):`,
    ...d.downloads.map((l) => `  ${l.label}: ${l.url}`),
    '',
    `Need the files again later? Use your licence ID at ${d.redownloadUrl}`,
    '',
    'Keep this email: your licence ID is your proof of purchase.',
    d.supportEmail ? `Questions? Reply or write to ${d.supportEmail}.` : '',
  ].join('\n');
  const rows = [
    ['Order', d.orderNumber],
    ['Product', d.productName],
    ['Licence', d.licenseName],
    ['Licence ID', d.licenseId],
    ['Amount', d.amount],
    ['Date', d.date],
  ]
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 0;color:#5b5b5b;width:38%">${esc(k!)}</td><td style="padding:6px 0;font-weight:600${k === 'Licence ID' ? ';font-family:ui-monospace,Menlo,monospace' : ''}">${esc(v!)}</td></tr>`,
    )
    .join('');
  const buttons = d.downloads
    .map(
      (l) =>
        `<p style="margin:0 0 10px"><a href="${esc(l.url)}" style="display:inline-block;padding:12px 18px;background:#141414;color:#ffffff;text-decoration:none;font-weight:700">Download ${esc(l.label)}</a></p>`,
    )
    .join('');
  const html = layout(
    subject,
    `<h1 style="font-size:26px;line-height:1.2;margin:0 0 8px">Thank you — your template is ready.</h1>
<p style="margin:0 0 20px;color:#3d3d3d">Here is your receipt and licence for <strong>${esc(d.productName)}</strong>.</p>
<table role="presentation" style="width:100%;border-collapse:collapse;border-top:2px solid #141414;border-bottom:1px solid #cfcac0;margin:0 0 24px;font-size:15px">${rows}</table>
${buttons}
<p style="margin:12px 0 24px;font-size:13px;color:#5b5b5b">Download links expire ${esc(d.linkExpiry)}. You can get fresh links any time on the <a href="${esc(d.redownloadUrl)}" style="color:#141414">re-download page</a> with your licence ID.</p>
<p style="margin:0;font-size:13px;color:#5b5b5b">Keep this email — your licence ID is your proof of purchase.${d.supportEmail ? ` Questions? Write to <a href="mailto:${esc(d.supportEmail)}" style="color:#141414">${esc(d.supportEmail)}</a>.` : ''}</p>`,
    d.testMode,
  );
  return { to: d.to, subject, text, html };
}

export interface RecoveryEmailData {
  to: string;
  purchases: { productName: string; licenseName: string; licenseId: string; downloads: EmailLink[] }[];
  linkExpiry: string;
  redownloadUrl: string;
  testMode: boolean;
}

export function recoveryEmail(d: RecoveryEmailData): EmailMessage {
  const subject = `${d.testMode ? '[TEST] ' : ''}Your Formwork downloads`;
  const text = [
    'You asked for links to your Formwork purchases.',
    '',
    ...d.purchases.flatMap((p) => [
      `${p.productName} — ${p.licenseName} licence (${p.licenseId})`,
      ...p.downloads.map((l) => `  ${l.label}: ${l.url}`),
      '',
    ]),
    `Links expire ${d.linkExpiry}. Get new ones at ${d.redownloadUrl}`,
    "If you didn't ask for this email you can ignore it.",
  ].join('\n');
  const blocks = d.purchases
    .map(
      (p) => `<div style="border-top:2px solid #141414;padding:14px 0 6px;margin:0 0 12px">
<p style="margin:0 0 4px;font-weight:700">${esc(p.productName)} — ${esc(p.licenseName)} licence</p>
<p style="margin:0 0 12px;font-family:ui-monospace,Menlo,monospace;font-size:14px">${esc(p.licenseId)}</p>
${p.downloads.map((l) => `<p style="margin:0 0 8px"><a href="${esc(l.url)}" style="color:#141414;font-weight:600">Download ${esc(l.label)}</a></p>`).join('')}
</div>`,
    )
    .join('');
  const html = layout(
    subject,
    `<h1 style="font-size:24px;margin:0 0 12px">Your downloads</h1>
<p style="margin:0 0 20px;color:#3d3d3d">Here are fresh links for the purchases made with this email address.</p>
${blocks}
<p style="font-size:13px;color:#5b5b5b">Links expire ${esc(d.linkExpiry)}. If you didn't ask for this email you can ignore it.</p>`,
    d.testMode,
  );
  return { to: d.to, subject, text, html };
}
