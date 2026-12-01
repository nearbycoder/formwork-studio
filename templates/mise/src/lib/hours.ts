/**
 * Opening hours, derived from `services` in site.config.ts.
 */
import { site, type Weekday } from '../site.config';
import { formatTimeRange, shortDay } from './format';

export const WEEK: Weekday[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export interface DaySchedule {
  day: Weekday;
  services: { label: string; opens: string; closes: string; time: string }[];
}

/** One row per weekday with that day's services in time order. */
export function weekSchedule(): DaySchedule[] {
  return WEEK.map((day) => ({
    day,
    services: site.services
      .filter((s) => (s.days as readonly Weekday[]).includes(day))
      .map((s) => ({ label: s.label, opens: s.opens, closes: s.closes, time: formatTimeRange(s.opens, s.closes) }))
      .sort((a, b) => a.opens.localeCompare(b.opens)),
  }));
}

/**
 * Compact lines for small spaces: consecutive days with identical services are
 * grouped, e.g. "Tue–Thu  Dinner 5–10pm".
 */
export function compactSchedule(): { days: string; text: string; lines: string[] }[] {
  const rows = weekSchedule().map((d) => ({
    day: d.day,
    text: d.services.length ? d.services.map((s) => `${s.label} ${s.time}`).join(' · ') : 'Closed',
  }));
  const groups: { from: Weekday; to: Weekday; text: string }[] = [];
  for (const row of rows) {
    const last = groups[groups.length - 1];
    if (last && last.text === row.text) last.to = row.day;
    else groups.push({ from: row.day, to: row.day, text: row.text });
  }
  return groups.map((g) => ({
    days: g.from === g.to ? shortDay(g.from) : `${shortDay(g.from)}–${shortDay(g.to)}`,
    text: g.text,
    lines: g.text.split(' · '),
  }));
}
