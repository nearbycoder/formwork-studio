import { site } from '../site.config';

const dateFormatter = new Intl.DateTimeFormat(site.lang, {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
});

/** "14 January 2027" style long date (dates are stored as UTC midnight). */
export function formatDate(date: Date): string {
  return dateFormatter.format(date);
}

/** ISO date (YYYY-MM-DD) for <time datetime>. */
export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** Parts for date stamps: { weekday: 'Thu', day: '14', month: 'Jan', year: '2027' }. */
export function dateParts(date: Date) {
  const get = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(site.lang, { ...options, timeZone: 'UTC' }).format(date);
  return {
    weekday: get({ weekday: 'short' }),
    weekdayLong: get({ weekday: 'long' }),
    day: get({ day: 'numeric' }),
    month: get({ month: 'short' }),
    monthLong: get({ month: 'long' }),
    year: get({ year: 'numeric' }),
  };
}

/** Estimated reading time in minutes from raw Markdown. */
export function readingTime(markdown = ''): number {
  const words = markdown
    .replace(/```[\s\S]*?```/g, '')
    .replace(/<[^>]+>/g, '')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}

/** "17:30" → "5:30pm", "17:00" → "5pm", "12:00" → "noon", "00:00" → "midnight". */
export function formatTime(hhmm: string): string {
  const [h, m] = hhmm.split(':').map(Number);
  if (h === 0 && m === 0) return 'midnight';
  if (h === 12 && m === 0) return 'noon';
  const suffix = h >= 12 && h < 24 ? 'pm' : 'am';
  const hour = h % 12 || 12;
  return m ? `${hour}:${String(m).padStart(2, '0')}${suffix}` : `${hour}${suffix}`;
}

/** "17:00"–"22:00" → "5–10pm"; "10:00"–"14:30" → "10am–2:30pm". */
export function formatTimeRange(opens: string, closes: string): string {
  const a = formatTime(opens);
  const b = formatTime(closes);
  const sameHalf = /[ap]m$/.test(a) && /[ap]m$/.test(b) && a.slice(-2) === b.slice(-2);
  return sameHalf ? `${a.slice(0, -2)}–${b}` : `${a}–${b}`;
}

/** Menu prices: 14 → "14", 3.5 → "3.50", "MP" stays "MP". */
export function formatPrice(price: number | string): string {
  if (typeof price === 'string') return price;
  return Number.isInteger(price) ? String(price) : price.toFixed(2);
}

const moneyFormatter = new Intl.NumberFormat(site.locale.replace('_', '-'), {
  style: 'currency',
  currency: site.currency,
  maximumFractionDigits: 0,
});

/** Ticket prices and minimum spends: 95 → "$95". */
export function formatMoney(amount: number): string {
  return moneyFormatter.format(amount);
}

/** "Tuesday" → "Tue". */
export function shortDay(day: string): string {
  return day.slice(0, 3);
}

/** Two-digit issue numbers for the zine look: 3 → "03". */
export function pad(n: number): string {
  return String(n).padStart(2, '0');
}
