/**
 * The list of pages that get a generated Open Graph image.
 * Static pages are declared here; collection pages are added automatically.
 * When you add a new top-level page, add an entry to `staticPages`.
 */
import { getCollection } from 'astro:content';
import { site } from '../site.config';
import type { OgCardOptions } from './og';
import { withoutBase } from './url';
import { money } from './format';

export const staticPages: Record<string, OgCardOptions> = {
  index: { title: `${site.name} — ${site.tagline}`, kicker: 'Greetings', art: 'panorama' },
  rooms: { title: 'Rooms & suites', kicker: 'Stay', subtitle: `${site.hotel.numberOfRooms} rooms, most of them facing the sea.`, art: 'bed' },
  experiences: { title: 'Experiences & packages', kicker: 'Do', subtitle: 'Sails, tide pools, picnics and long weekends.', art: 'sail' },
  dining: { title: 'The Lamp Room & the Gull Bar', kicker: 'Eat & drink', subtitle: 'Sea-to-table cooking and sundowners on the terrace.', art: 'table' },
  offers: { title: 'Offers & seasonal rates', kicker: 'Offers', subtitle: 'Book direct for our best rate.', art: 'balcony' },
  gallery: { title: 'The gallery', kicker: 'Gallery', subtitle: 'Rooms, terraces and the coast.', art: 'harbor' },
  journal: { title: 'The local guide', kicker: 'Local guide', subtitle: `Beaches, walks and suppers around ${site.place}.`, art: 'cliff-path' },
  'getting-here': { title: 'Getting here', kicker: 'Getting here', subtitle: `${site.address.street}, ${site.address.locality}, ${site.address.region}`, art: 'bike' },
  faq: { title: 'Questions & house policies', kicker: 'FAQ', subtitle: 'Check-in, pets, cancellations and accessible rooms.', art: 'sea-window' },
  book: { title: 'Check availability', kicker: 'Book direct', subtitle: site.booking.perks[0], art: 'hotel' },
  contact: { title: 'Groups, long stays & enquiries', kicker: 'Enquiries', subtitle: site.contact.phone, art: 'courtyard' },
  about: { title: `The story of ${site.name}`, kicker: 'The hotel', subtitle: `On the cliffs at ${site.place} since ${site.founded}.`, art: 'hotel' },
  'legal/privacy': { title: 'Privacy policy', kicker: 'Policies', art: 'lighthouse' },
  'legal/accessibility': { title: 'Accessibility statement', kicker: 'Policies', art: 'lighthouse' },
};

export async function getOgEntries(): Promise<{ key: string; card: OgCardOptions }[]> {
  const entries = Object.entries(staticPages).map(([key, card]) => ({ key, card }));

  for (const room of await getCollection('rooms')) {
    const cover = room.data.gallery.find((g) => g.vignette)?.vignette ?? 'bed';
    entries.push({ key: `rooms/${room.id}`, card: { title: room.data.title, kicker: `${room.data.category} · from ${money(room.data.rateFrom)}`, subtitle: room.data.summary, art: cover } });
  }
  for (const exp of await getCollection('experiences')) {
    entries.push({ key: `experiences/${exp.id}`, card: { title: exp.data.title, kicker: exp.data.kind === 'package' ? 'Package' : 'Experience', subtitle: exp.data.duration, art: exp.data.image.vignette ?? 'sail' } });
  }
  for (const post of await getCollection('journal', ({ data }) => import.meta.env.DEV || !data.draft)) {
    entries.push({ key: `journal/${post.id}`, card: { title: post.data.title, kicker: post.data.category, art: post.data.cover.vignette ?? 'cliff-path' } });
  }
  return entries;
}

/** Map a page path to its OG image key: "/rooms/keepers-suite/" → "rooms/keepers-suite", "/" → "index". */
export function ogKeyFromPath(pathname: string): string {
  const trimmed = withoutBase(pathname).replace(/^\/+|\/+$/g, '');
  return trimmed || 'index';
}
