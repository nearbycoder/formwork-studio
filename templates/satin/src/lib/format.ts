import { site } from '../site.config';

const dateFormatter = new Intl.DateTimeFormat(site.lang, {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
});

export function formatDate(date: Date): string {
  return dateFormatter.format(date);
}

/** ISO date (YYYY-MM-DD) for <time datetime>. */
export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

const moneyFormatter = new Intl.NumberFormat(site.locale.replace('_', '-'), {
  style: 'currency',
  currency: site.currency,
  maximumFractionDigits: 0,
});

/** Whole-unit price: 1200 → "$1,200". */
export function money(amount: number): string {
  return moneyFormatter.format(amount);
}

/** The currency symbol on its own ("$"), for display typesetting. */
export const currencySymbol =
  moneyFormatter.formatToParts(0).find((part) => part.type === 'currency')?.value ?? site.currency;

/** Price without the currency symbol: 1200 → "1,200". */
export function amount(value: number): string {
  return moneyFormatter
    .formatToParts(value)
    .filter((part) => part.type !== 'currency' && part.type !== 'literal')
    .map((part) => part.value)
    .join('');
}

/** Estimated reading time in minutes from raw Markdown. */
export function readingTime(markdown = ''): number {
  const words = markdown
    .replace(/```[\s\S]*?```/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/^import .*$/gm, '')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}

/** Initials for cameo portraits: "Dr. Helena Marchetti" → "HM". */
export function initials(name: string): string {
  const parts = name
    .replace(/^(Dr|Mr|Mrs|Ms|Mx)\.?\s+/i, '')
    .replace(/[^\p{L}\s-]/gu, '')
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return '';
  const first = parts[0][0] ?? '';
  const last = parts.length > 1 ? (parts[parts.length - 1][0] ?? '') : '';
  return (first + last).toUpperCase();
}

/** Two-digit index: 3 → "03". */
export function pad(n: number): string {
  return String(n).padStart(2, '0');
}

/** First name for friendly copy: "Dr. Helena Marchetti" → "Dr. Marchetti", "Claire Whitfield" → "Claire". */
export function shortName(name: string): string {
  if (/^Dr\.?\s/i.test(name)) {
    const parts = name.split(/\s+/);
    return `Dr. ${parts[parts.length - 1]}`;
  }
  return name.split(/\s+/)[0];
}
