import { site } from '../site.config';

const dateFormatter = new Intl.DateTimeFormat(site.lang, {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
});
const shortFormatter = new Intl.DateTimeFormat(site.lang, {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
});

/** "November 18, 2026" */
export function formatDate(date: Date): string {
  return dateFormatter.format(date);
}

/** "Nov 18, 2026" */
export function formatShortDate(date: Date): string {
  return shortFormatter.format(date);
}

/** ISO date (YYYY-MM-DD) for <time datetime>. */
export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** Estimated reading time in minutes from raw Markdown. */
export function readingTime(markdown = ''): number {
  const words = markdown
    .replace(/```[\s\S]*?```/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/^import .*$/gm, '')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}

/** Initials for generated avatars: "Mara Okonkwo" → "MO". */
export function initials(name: string): string {
  const parts = name.replace(/[^\p{L}\s-]/gu, '').split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '';
  const first = parts[0][0] ?? '';
  const last = parts.length > 1 ? (parts[parts.length - 1][0] ?? '') : '';
  return (first + last).toUpperCase();
}

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: site.pricing.currency, maximumFractionDigits: 0 });

/** "$29" */
export function formatPrice(value: number): string {
  return money.format(value);
}

/** "$140k" style salary bounds. */
export function formatSalary(value: number, currency = 'USD'): string {
  const symbol = new Intl.NumberFormat('en-US', { style: 'currency', currency, maximumFractionDigits: 0 }).format(0).replace(/0/g, '').trim();
  return `${symbol}${Math.round(value / 1000)}k`;
}

/** Two-digit index: 1 → "01". */
export function pad(n: number): string {
  return String(n).padStart(2, '0');
}

/** Turn "Getting started" into "getting-started". */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
