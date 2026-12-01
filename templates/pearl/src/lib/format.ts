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

/** Initials for avatars: "Dr. Amara Nwosu" → "AN". */
export function initials(name: string): string {
  const parts = name
    .replace(/^(Dr|Mr|Ms|Mrs|Mx)\.?\s+/i, '')
    .replace(/[^\p{L}\s-]/gu, '')
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return '';
  const first = parts[0][0] ?? '';
  const last = parts.length > 1 ? (parts[parts.length - 1][0] ?? '') : '';
  return (first + last).toUpperCase();
}

/** First name for friendly copy: "Dr. Amara Nwosu" → "Dr. Nwosu", "Jess Thornton" → "Jess". */
export function shortName(name: string): string {
  const parts = name.split(/\s+/);
  if (/^Dr\.?$/i.test(parts[0] ?? '')) return `Dr. ${parts[parts.length - 1]}`;
  return parts[0] ?? name;
}

/** Tel: link target from a display number: "(206) 555-0100" → "+12065550100". */
export function telHref(phone: string): string {
  const digits = phone.replace(/[^\d+]/g, '');
  if (digits.startsWith('+')) return digits;
  return digits.length === 10 ? `+1${digits}` : digits;
}

const money = new Intl.NumberFormat(site.lang === 'en' ? 'en-US' : site.lang, {
  style: 'currency',
  currency: site.currency,
  maximumFractionDigits: 0,
});

/** 1350 → "$1,350" */
export function formatPrice(amount: number): string {
  return money.format(amount);
}

/** Lowest amount in a price list — used for "from $…" labels. */
export function fromPrice(prices: { amount: number }[]): number {
  return Math.min(...prices.map((p) => p.amount));
}

/* Opening hours -------------------------------------------------------------- */

export const DAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] as const;
export type Day = (typeof DAYS)[number];
export type HoursValue = string; // "08:00-18:00" or "closed"
export type WeeklyHours = Record<Day, HoursValue>;

const DAY_LABEL: Record<Day, { long: string; short: string; schema: string }> = {
  monday: { long: 'Monday', short: 'Mon', schema: 'Monday' },
  tuesday: { long: 'Tuesday', short: 'Tue', schema: 'Tuesday' },
  wednesday: { long: 'Wednesday', short: 'Wed', schema: 'Wednesday' },
  thursday: { long: 'Thursday', short: 'Thu', schema: 'Thursday' },
  friday: { long: 'Friday', short: 'Fri', schema: 'Friday' },
  saturday: { long: 'Saturday', short: 'Sat', schema: 'Saturday' },
  sunday: { long: 'Sunday', short: 'Sun', schema: 'Sunday' },
};

export function dayLabel(day: Day, style: 'long' | 'short' | 'schema' = 'long'): string {
  return DAY_LABEL[day][style];
}

/** "08:00" → "8am", "18:30" → "6:30pm" */
export function formatTime(value: string): string {
  const [h, m] = value.split(':').map(Number);
  const suffix = h >= 12 ? 'pm' : 'am';
  const hour = h % 12 === 0 ? 12 : h % 12;
  return m ? `${hour}:${String(m).padStart(2, '0')}${suffix}` : `${hour}${suffix}`;
}

export function parseHours(value: HoursValue): { opens: string; closes: string } | null {
  if (value === 'closed') return null;
  const [opens, closes] = value.split('-');
  return { opens, closes };
}

/** "08:00-18:00" → "8am – 6pm", "closed" → "Closed" */
export function formatHours(value: HoursValue): string {
  const range = parseHours(value);
  return range ? `${formatTime(range.opens)} – ${formatTime(range.closes)}` : 'Closed';
}

/** Collapse consecutive days with identical hours: "Mon–Fri · 8am – 6pm". */
export function groupHours(hours: WeeklyHours): { days: string; hours: string; closed: boolean }[] {
  const groups: { from: Day; to: Day; value: HoursValue }[] = [];
  for (const day of DAYS) {
    const last = groups[groups.length - 1];
    if (last && last.value === hours[day]) last.to = day;
    else groups.push({ from: day, to: day, value: hours[day] });
  }
  return groups.map((g) => ({
    days: g.from === g.to ? dayLabel(g.from, 'short') : `${dayLabel(g.from, 'short')}–${dayLabel(g.to, 'short')}`,
    hours: formatHours(g.value),
    closed: g.value === 'closed',
  }));
}

/** Early, late and weekend opening — short badges for location cards. */
export function hoursHighlights(hours: WeeklyHours): string[] {
  const out: string[] = [];
  const earliest = DAYS.map((d) => parseHours(hours[d])?.opens)
    .filter((t): t is string => Boolean(t))
    .sort()[0];
  if (earliest && earliest < '08:00') out.push(`Opens ${formatTime(earliest)}`);
  const late = DAYS.filter((d) => {
    const r = parseHours(hours[d]);
    return r !== null && r.closes > '18:00';
  });
  if (late.length) out.push(`Late ${late.map((d) => dayLabel(d, 'short')).join(' & ')}`);
  if (hours.saturday !== 'closed' || hours.sunday !== 'closed') out.push('Weekends');
  return out;
}

/** "Open Mon–Sat" style summary of the days a location is open. */
export function openDays(hours: WeeklyHours): string {
  const open = DAYS.filter((d) => hours[d] !== 'closed');
  if (open.length === 0) return 'Closed';
  if (open.length === 7) return 'Open 7 days';
  const first = open[0];
  const last = open[open.length - 1];
  const contiguous = DAYS.indexOf(last) - DAYS.indexOf(first) + 1 === open.length;
  return contiguous
    ? `Open ${dayLabel(first, 'short')}–${dayLabel(last, 'short')}`
    : `Open ${open.map((d) => dayLabel(d, 'short')).join(', ')}`;
}
