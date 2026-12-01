/**
 * "Add to calendar" — an iCalendar (.ics) file for every event.
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { site } from '../../site.config';

export const getStaticPaths = (async () => {
  const events = await getCollection('events');
  return events.map((event) => ({ params: { slug: event.id }, props: { event } }));
}) satisfies GetStaticPaths;

const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
const escape = (s: string) => s.replace(/\\/g, '\\\\').replace(/([,;])/g, '\\$1').replace(/\n/g, '\\n');
/** Fold long lines at 75 octets, as RFC 5545 requires. */
const fold = (line: string) => line.match(/.{1,74}/g)?.join('\r\n ') ?? line;

export const GET: APIRoute = ({ props, site: siteUrl }) => {
  const { event } = props as { event: CollectionEntry<'events'> };
  const e = event.data;
  const end = e.end ?? new Date(e.start.getTime() + 2 * 3600 * 1000);
  const a = site.address;
  const pageUrl = new URL(`${import.meta.env.BASE_URL.replace(/\/?$/, '/')}events/${event.id}/`, siteUrl ?? 'https://example.com').href;
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    `PRODID:-//${site.name}//Events//EN`,
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${event.id}@${new URL(pageUrl).hostname}`,
    `DTSTAMP:${stamp(e.start)}`,
    `DTSTART:${stamp(e.start)}`,
    `DTEND:${stamp(end)}`,
    `SUMMARY:${escape(`${e.title} — ${site.name}`)}`,
    `DESCRIPTION:${escape(`${e.summary} ${pageUrl}`)}`,
    `LOCATION:${escape(`${e.location}, ${site.legalName}, ${a.street}, ${a.locality}, ${a.region} ${a.postalCode}`)}`,
    `URL:${pageUrl}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].map(fold);
  return new Response(lines.join('\r\n') + '\r\n', {
    headers: { 'Content-Type': 'text/calendar; charset=utf-8' },
  });
};
