/**
 * Event dates. One-off events store a calendar date plus local start/end times
 * (24-hour clock) in the restaurant's time zone (site.config.ts → timezone).
 */
import type { CollectionEntry } from 'astro:content';
import { site } from '../site.config';

type EventEntry = CollectionEntry<'events'>;

/** The UTC offset ("-05:00") in force in the site's time zone at a given instant. */
function offsetAt(instant: Date): string {
  const name =
    new Intl.DateTimeFormat('en-US', { timeZone: site.timezone, timeZoneName: 'longOffset' })
      .formatToParts(instant)
      .find((p) => p.type === 'timeZoneName')?.value ?? 'GMT';
  const m = /GMT([+-]\d{2})(?::?(\d{2}))?/.exec(name);
  return m ? `${m[1]}:${m[2] ?? '00'}` : '+00:00';
}

/** ISO 8601 timestamp with offset for a calendar date + local "HH:MM". */
export function localIso(date: Date, hhmm = '00:00'): string {
  const [h, m] = hhmm.split(':').map(Number);
  const day = date.toISOString().slice(0, 10);
  // Guess the instant (wall time read as UTC), then read the zone's offset at that moment.
  const guess = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate(), h, m));
  const offset = offsetAt(guess);
  return `${day}T${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:00${offset}`;
}

/** Start instant of a one-off event (undefined for recurring specials). */
export function eventStart(event: EventEntry): Date | undefined {
  if (!event.data.date) return undefined;
  return new Date(localIso(event.data.date, event.data.start ?? '00:00'));
}

/** An event stays "upcoming" until the end of its day. */
export function isUpcoming(event: EventEntry, now = new Date()): boolean {
  if (!event.data.date) return false;
  const endOfDay = new Date(localIso(event.data.date, '23:59'));
  return endOfDay.getTime() >= now.getTime();
}

/** Split events into upcoming (soonest first), weekly specials and past (latest first). */
export function splitEvents(events: EventEntry[], now = new Date()) {
  const dated = events.filter((e) => e.data.date);
  const time = (e: EventEntry) => eventStart(e)?.getTime() ?? 0;
  return {
    upcoming: dated.filter((e) => isUpcoming(e, now)).sort((a, b) => time(a) - time(b)),
    recurring: events.filter((e) => !e.data.date).sort((a, b) => a.data.order - b.data.order),
    past: dated.filter((e) => !isUpcoming(e, now)).sort((a, b) => time(b) - time(a)),
  };
}

export const statusLabel: Record<EventEntry['data']['status'], string> = {
  'on-sale': 'Tickets on sale',
  'few-left': 'A few seats left',
  'sold-out': 'Sold out',
  cancelled: 'Cancelled',
};
