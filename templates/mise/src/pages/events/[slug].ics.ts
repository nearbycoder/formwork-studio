/**
 * "Add to calendar" files: /events/<slug>.ics for every dated event.
 * Times are converted to UTC so every calendar app shows the right local time.
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { site as config } from '../../site.config';
import { localIso } from '../../lib/events';
import { absoluteUrl } from '../../lib/url';

export const getStaticPaths = (async () => {
  const events = await getCollection('events', ({ data }) => !!data.date && (import.meta.env.DEV || !data.draft));
  return events.map((event) => ({ params: { slug: event.id }, props: { event } }));
}) satisfies GetStaticPaths;

/** 2027-01-14T18:30:00-05:00 → 20270114T233000Z */
const utc = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
/** Escape text values (RFC 5545 §3.3.11). */
const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1');
/** Fold lines longer than 75 octets. */
const fold = (line: string) => {
  const out: string[] = [];
  let rest = line;
  while (Buffer.byteLength(rest) > 75) {
    let cut = 75;
    while (Buffer.byteLength(rest.slice(0, cut)) > 75) cut--;
    out.push(rest.slice(0, cut));
    rest = ` ${rest.slice(cut)}`;
  }
  out.push(rest);
  return out.join('\r\n');
};

export const GET: APIRoute = ({ props, site }) => {
  const { data, id } = (props as { event: CollectionEntry<'events'> }).event;
  const date = data.date!;
  const start = localIso(date, data.start ?? '18:00');
  const end = localIso(date, data.end ?? data.start ?? '21:00');
  const page = absoluteUrl(`/events/${id}/`, site);
  const where = `${config.name}, ${config.address.street}, ${config.address.locality}, ${config.address.region} ${config.address.postalCode}`;
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    `PRODID:-//${config.name}//Events//EN`,
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${id}@${new URL(page).host}`,
    // Stamped with the event's own start so builds stay reproducible.
    `DTSTAMP:${utc(start)}`,
    `DTSTART:${utc(start)}`,
    `DTEND:${utc(end)}`,
    `SUMMARY:${esc(data.title)}`,
    `DESCRIPTION:${esc(`${data.summary}\n\n${page}`)}`,
    `LOCATION:${esc(where)}`,
    `URL:${page}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return new Response(lines.map(fold).join('\r\n') + '\r\n', {
    headers: { 'Content-Type': 'text/calendar; charset=utf-8' },
  });
};
