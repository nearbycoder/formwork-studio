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

/** Estimated reading time in minutes from raw Markdown/MDX. */
export function readingTime(markdown = ''): number {
  const words = markdown
    .replace(/```[\s\S]*?```/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/^import .*$/gm, '')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 230));
}

/** Initials for name badges: "Dr. Imogen Hale" → "IH". */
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

/** Friendly short name: "Dr. Imogen Hale" → "Dr. Hale", "Theo Marsh" → "Theo". */
export function shortName(name: string): string {
  const parts = name.split(/\s+/);
  if (/^Dr\.?$/i.test(parts[0] ?? '')) return `Dr. ${parts[parts.length - 1]}`;
  return parts[0] ?? name;
}

/** Tel: link target from a display number: "(303) 555-0142" → "+13035550142". */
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

/** 395 → "$395" */
export function formatPrice(amount: number): string {
  return money.format(amount);
}

/** Lowest amount in a price list — used for "from $…" labels. */
export function fromPrice(prices: { amount: number }[]): number {
  return Math.min(...prices.map((p) => p.amount));
}

/** ["a", "b", "c"] → "a, b and c" */
export function listJoin(items: string[]): string {
  if (items.length <= 1) return items.join('');
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
}

/* Opening hours -------------------------------------------------------------- */

export const DAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] as const;
export type Day = (typeof DAYS)[number];
export type HoursValue = string; // "08:00-18:00" or "closed"
export type WeeklyHours = Record<Day, HoursValue>;

const DAY_LABEL: Record<Day, { long: string; short: string }> = {
  monday: { long: 'Monday', short: 'Mon' },
  tuesday: { long: 'Tuesday', short: 'Tue' },
  wednesday: { long: 'Wednesday', short: 'Wed' },
  thursday: { long: 'Thursday', short: 'Thu' },
  friday: { long: 'Friday', short: 'Fri' },
  saturday: { long: 'Saturday', short: 'Sat' },
  sunday: { long: 'Sunday', short: 'Sun' },
};

export function dayLabel(day: Day, style: 'long' | 'short' = 'long'): string {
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

/** "08:00-18:00" → "8am–6pm", "closed" → "Closed" */
export function formatHours(value: HoursValue): string {
  const range = parseHours(value);
  return range ? `${formatTime(range.opens)}–${formatTime(range.closes)}` : 'Closed';
}

/** Collapse consecutive days with identical hours: "Mon–Fri · 8am–6pm". */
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

/** Short badges for location cards: early starts, late nights and weekend opening. */
export function hoursHighlights(hours: WeeklyHours): string[] {
  const out: string[] = [];
  const open = DAYS.map((d) => parseHours(hours[d])).filter((r): r is { opens: string; closes: string } => r !== null);
  const earliest = open.map((r) => r.opens).sort()[0];
  if (earliest && earliest < '08:00') out.push(`Opens ${formatTime(earliest)}`);
  const late = DAYS.filter((d) => {
    const r = parseHours(hours[d]);
    return r !== null && r.closes > '18:30';
  });
  if (late.length >= 5) out.push(`Open till ${formatTime(parseHours(hours[late[0]])!.closes)} weekdays`);
  else if (late.length) out.push(`Late ${late.map((d) => dayLabel(d, 'short')).join(' & ')}`);
  if (hours.saturday !== 'closed') out.push('Open Saturdays');
  if (hours.sunday !== 'closed') out.push('Open Sundays');
  return out;
}
