import { site } from '../site.config';

const tz = site.timeZone;

const dateFormatter = new Intl.DateTimeFormat(site.lang, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
const shortDate = new Intl.DateTimeFormat(site.lang, { month: 'short', day: 'numeric', timeZone: 'UTC' });

/** Calendar dates from frontmatter (journal, pages) are midnight UTC. */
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

/* Event dates and times are shown in the business's own time zone. */
const parts = (date: Date, opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(site.lang, { timeZone: tz, ...opts }).format(date);

export function eventDay(date: Date): string {
  return parts(date, { day: 'numeric' });
}
export function eventMonth(date: Date): string {
  return parts(date, { month: 'short' });
}
export function eventMonthLong(date: Date): string {
  return parts(date, { month: 'long', year: 'numeric' });
}
export function eventWeekday(date: Date): string {
  return parts(date, { weekday: 'long' });
}
export function eventDate(date: Date): string {
  return parts(date, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
}
export function eventTime(date: Date): string {
  return parts(date, { hour: 'numeric', minute: '2-digit' }).replace(':00', '').replace(' ', '').toLowerCase();
}
export function eventTimeRange(start: Date, end?: Date): string {
  return end ? `${eventTime(start)} – ${eventTime(end)}` : eventTime(start);
}

const currency = new Intl.NumberFormat(site.locale.replace('_', '-'), { style: 'currency', currency: site.currency, maximumFractionDigits: 0 });
const currencyCents = new Intl.NumberFormat(site.locale.replace('_', '-'), { style: 'currency', currency: site.currency, minimumFractionDigits: 2 });

/** $7, or $7.50 when there are cents. */
export function formatPrice(amount: number): string {
  return Number.isInteger(amount) ? currency.format(amount) : currencyCents.format(amount);
}

/** 6.8% (always one decimal for beer-strength drinks, none for spirits over 20%). */
export function formatAbv(abv: number): string {
  return abv >= 20 && Number.isInteger(abv) ? `${abv}%` : `${abv.toFixed(1)}%`;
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

/** Two-digit tap or batch number: 7 → "07". */
export function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

/** "Brewhouse tour" → "brewhouse-tour" for ids. */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
