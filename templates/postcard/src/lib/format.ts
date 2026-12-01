/**
 * Formatting helpers: dates, money, times, opening days, room facts.
 * Locale and currency come from src/site.config.ts.
 */
import { site } from '../site.config';

const locale = site.locale.replace('_', '-');

const dateFormatter = new Intl.DateTimeFormat(locale, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
const shortDate = new Intl.DateTimeFormat(locale, { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const moneyFormatter = new Intl.NumberFormat(locale, { style: 'currency', currency: site.currency, maximumFractionDigits: 0 });
const priceFormatter = new Intl.NumberFormat(locale, { minimumFractionDigits: 0, maximumFractionDigits: 2 });

export function formatDate(date: Date): string {
  return dateFormatter.format(date);
}

export function formatShortDate(date: Date): string {
  return shortDate.format(date);
}

/** ISO date (YYYY-MM-DD) for <time datetime>. */
export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** "$345" — whole-unit currency. */
export function money(amount: number): string {
  return moneyFormatter.format(amount);
}

/** Menu prices without the currency sign: "18" or "12.5". */
export function menuPrice(amount: number): string {
  return priceFormatter.format(amount);
}

/** "15:00" → "3pm" in English, "15:00" elsewhere. */
export function formatTime(hhmm: string): string {
  if (!site.lang.startsWith('en')) return hhmm;
  const [h, m] = hhmm.split(':').map(Number);
  if (h === 0 && m === 0) return 'midnight';
  if (h === 12 && m === 0) return 'noon';
  const suffix = h < 12 ? 'am' : 'pm';
  const hour = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${hour}${suffix}` : `${hour}:${String(m).padStart(2, '0')}${suffix}`;
}

const DAY_ORDER = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'] as const;
const DAY_NAMES: Record<string, string> = { Mo: 'Mon', Tu: 'Tue', We: 'Wed', Th: 'Thu', Fr: 'Fri', Sa: 'Sat', Su: 'Sun' };
const SCHEMA_DAYS: Record<string, string> = {
  Mo: 'Monday',
  Tu: 'Tuesday',
  We: 'Wednesday',
  Th: 'Thursday',
  Fr: 'Friday',
  Sa: 'Saturday',
  Su: 'Sunday',
};

/** ["We","Th","Fr","Sa","Su"] → "Wed–Sun"; all seven → "Daily". */
export function formatDays(days: readonly string[]): string {
  const sorted = DAY_ORDER.filter((d) => days.includes(d));
  if (sorted.length === 7) return 'Daily';
  const idx = sorted.map((d) => DAY_ORDER.indexOf(d));
  const contiguous = idx.every((v, i) => i === 0 || v === idx[i - 1] + 1);
  if (contiguous && sorted.length > 2) return `${DAY_NAMES[sorted[0]]}–${DAY_NAMES[sorted[sorted.length - 1]]}`;
  return sorted.map((d) => DAY_NAMES[d]).join(', ');
}

/** schema.org day names for openingHoursSpecification. */
export function schemaDays(days: readonly string[]): string[] {
  return DAY_ORDER.filter((d) => days.includes(d)).map((d) => `https://schema.org/${SCHEMA_DAYS[d]}`);
}

/** 24 → "24 m² · 258 ft²" (per `sizeUnits` in the site config). */
export function sizeLabel(m2: number): string {
  const ft2 = Math.round(m2 * 10.7639);
  if (site.sizeUnits === 'm2') return `${m2} m²`;
  if (site.sizeUnits === 'ft2') return `${ft2} ft²`;
  return `${m2} m² · ${ft2} ft²`;
}

export function occupancyLabel(o: { adults: number; children: number }): string {
  const adults = `${o.adults} adult${o.adults === 1 ? '' : 's'}`;
  return o.children ? `${adults} + ${o.children} child${o.children === 1 ? '' : 'ren'}` : adults;
}

/** [{ type: 'King', count: 1 }, { type: 'Sofa bed', count: 1 }] → "1 king bed + 1 sofa bed". */
export function bedsLabel(beds: readonly { type: string; count: number }[]): string {
  return beds
    .map((b) => {
      const noun = b.type === 'Sofa bed' ? 'sofa bed' : b.type === 'Bunk' ? 'bunk bed' : `${b.type.toLowerCase()} bed`;
      return `${b.count} ${noun}${b.count > 1 ? 's' : ''}`;
    })
    .join(' + ');
}

/** Estimated reading time in minutes from raw Markdown. */
export function readingTime(markdown = ''): number {
  const words = markdown
    .replace(/```[\s\S]*?```/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/^import .*$/gm, '')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 230));
}

/** Two-digit numbering for lists: 1 → "01". */
export const num = (n: number): string => String(n).padStart(2, '0');
