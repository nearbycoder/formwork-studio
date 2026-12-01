import { getCollection, type CollectionEntry } from 'astro:content';

export type Event = CollectionEntry<'events'>;

/** The moment the site is built: events ending before it are "past". */
const now = Date.now();

export function isPast(event: Event): boolean {
  return (event.data.end ?? event.data.start).getTime() < now;
}

export async function getEvents() {
  const all = (await getCollection('events')).sort((a, b) => a.data.start.valueOf() - b.data.start.valueOf());
  return {
    all,
    upcoming: all.filter((e) => !isPast(e)),
    past: all.filter(isPast).reverse(),
  };
}
