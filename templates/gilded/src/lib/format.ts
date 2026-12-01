import { site } from '../site.config';

const locale = site.locale.replace('_', '-');

const dateFormatter = new Intl.DateTimeFormat(locale, {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
});

const monthFormatter = new Intl.DateTimeFormat(locale, { year: 'numeric', month: 'long', timeZone: 'UTC' });

export function formatDate(date: Date): string {
  return dateFormatter.format(date);
}

/** "June 2026" — for event dates in the journal. */
export function formatMonth(date: Date): string {
  return monthFormatter.format(date);
}

/** ISO date (YYYY-MM-DD) for <time datetime>. */
export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

const moneyFormatter = new Intl.NumberFormat(locale, {
  style: 'currency',
  currency: site.currency,
  maximumFractionDigits: 0,
});

/** Whole-unit price, e.g. 12500 → "$12,500". */
export function formatMoney(amount: number): string {
  return moneyFormatter.format(amount);
}

const numberFormatter = new Intl.NumberFormat(locale);

/** 6400 → "6,400". */
export function formatNumber(n: number): string {
  return numberFormatter.format(n);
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

/** Roman numerals for numbered sections (1 → I). */
export function roman(n: number): string {
  const map: [number, string][] = [
    [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'],
    [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I'],
  ];
  let out = '';
  for (const [value, numeral] of map) {
    while (n >= value) {
      out += numeral;
      n -= value;
    }
  }
  return out;
}

export type Setting = 'indoor' | 'outdoor' | 'indoor-outdoor';

/** Human label for a space's setting. */
export function settingLabel(setting: Setting): string {
  return { indoor: 'Indoor', outdoor: 'Outdoor', 'indoor-outdoor': 'Indoor & outdoor' }[setting];
}
