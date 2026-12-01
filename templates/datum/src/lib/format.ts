import { site } from '../site.config';

const dateFormatter = new Intl.DateTimeFormat(site.lang, {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
});
const shortDate = new Intl.DateTimeFormat(site.lang, {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  timeZone: 'UTC',
});
const number = new Intl.NumberFormat(site.lang);

export function formatDate(date: Date): string {
  return dateFormatter.format(date);
}

/** Compact drawing-sheet style date: 2026.10.28 */
export function sheetDate(date: Date): string {
  const parts = shortDate.formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  return `${get('year')}.${get('month')}.${get('day')}`;
}

/** ISO date (YYYY-MM-DD) for <time datetime>. */
export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function formatNumber(n: number): string {
  return number.format(n);
}

/** Estimated reading time in minutes from raw Markdown/MDX. */
export function readingTime(markdown = ''): number {
  const words = markdown
    .replace(/^import .*$/gm, '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/<[^>]+>/g, '')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

/** Initials for monogram portraits: "Signe Holm" → "SH". */
export function initials(name: string): string {
  const parts = name.replace(/[^\p{L}\s-]/gu, '').split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '';
  const first = parts[0][0] ?? '';
  const last = parts.length > 1 ? (parts[parts.length - 1][0] ?? '') : '';
  return (first + last).toUpperCase();
}

/** Two-digit index: 3 → "03". */
export function pad2(n: number): string {
  return String(n).padStart(2, '0');
}
