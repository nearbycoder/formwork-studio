/**
 * Opening-hours helpers.
 */
import { site } from '../site.config';

const WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const short = (d: string) => d.slice(0, 3);

/** "Wed – Sun" — the span of days you're open (assumes one continuous run). */
export function openDaysShort(): string {
  const open = WEEK.filter((d) => site.openingHours.some((h) => (h.days as readonly string[]).includes(d)));
  if (!open.length) return '';
  if (open.length === 7) return 'every day';
  return open.length === 1 ? short(open[0]) : `${short(open[0])} – ${short(open[open.length - 1])}`;
}

/** Weekday names (0 = Monday) each row of `site.hours` covers, for highlighting today. */
export function hoursRows() {
  return site.hours.map((row) => {
    const [from, to] = row.days.split(/\s*[–-]\s*/);
    const a = WEEK.indexOf(from.trim());
    const b = to ? WEEK.indexOf(to.trim()) : a;
    const days = a >= 0 && b >= 0 ? WEEK.slice(a, b + 1).map((d) => (WEEK.indexOf(d) + 1) % 7) : [];
    return { ...row, days: row.days, jsDays: days.join(','), closed: /closed/i.test(row.value) };
  });
}

/** "Wednesday to Sunday". */
export function openDaysLong(): string {
  const open = WEEK.filter((d) => site.openingHours.some((h) => (h.days as readonly string[]).includes(d)));
  if (!open.length) return '';
  if (open.length === 7) return 'every day';
  return open.length === 1 ? open[0] : `${open[0]} to ${open[open.length - 1]}`;
}
