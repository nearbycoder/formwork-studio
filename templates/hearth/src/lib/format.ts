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

/** Whole-unit price, e.g. 165 → "$165". */
export function formatMoney(amount: number): string {
  return moneyFormatter.format(amount);
}

/** Session length, e.g. 50 → "50 minutes", 90 → "90 minutes". */
export function formatMinutes(minutes: number): string {
  return `${minutes} minutes`;
}

export type ServiceFormat = 'in-person' | 'online' | 'both';

/** Human label for a service format. */
export function formatLabel(format: ServiceFormat | 'in-person' | 'online'): string {
  return { 'in-person': 'In person', online: 'Online', both: 'In person or online' }[format];
}

/** Estimated reading time in minutes from raw Markdown. */
export function readingTime(markdown = ''): number {
  const words = markdown
    .replace(/```[\s\S]*?```/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/^import .*$/gm, '')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

/** First name for friendly copy: "Dr. Samuel Osei" → "Samuel". */
export function firstName(name: string): string {
  const parts = name.split(/\s+/).filter((p) => !/^(dr|mr|mrs|ms|mx)\.?$/i.test(p));
  return parts[0] ?? name;
}

/** Initials: "Maren Ellery" → "ME". */
export function initials(name: string): string {
  const parts = name
    .replace(/[^\p{L}\s-]/gu, '')
    .split(/\s+/)
    .filter((p) => p && !/^(dr|mr|mrs|ms|mx)$/i.test(p));
  if (parts.length === 0) return '';
  const first = parts[0][0] ?? '';
  const last = parts.length > 1 ? (parts[parts.length - 1][0] ?? '') : '';
  return (first + last).toUpperCase();
}

/** Join a list in prose: ["a", "b", "c"] → "a, b and c". */
export function listFormat(items: readonly string[]): string {
  return new Intl.ListFormat(site.lang, { style: 'long', type: 'conjunction' }).format(items);
}
