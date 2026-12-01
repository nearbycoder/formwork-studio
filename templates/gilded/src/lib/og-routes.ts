/**
 * The list of pages that get a generated Open Graph image.
 * Static pages are declared here; collection pages are added automatically.
 * When you add a new top-level page, add an entry to `staticPages`.
 */
import { getCollection } from 'astro:content';
import { site } from '../site.config';
import type { OgCardOptions } from './og';
import { withoutBase } from './url';

export const staticPages: Record<string, OgCardOptions> = {
  index: { title: site.name, kicker: `${site.descriptor} · Est. ${site.founded}`, subtitle: site.tagline },
  spaces: { title: 'The rooms & the gardens', kicker: 'The Spaces', subtitle: 'Six spaces for 20 to 400 guests, indoors and out.' },
  events: { title: 'Weddings, galas & celebrations', kicker: 'Events' },
  packages: { title: 'Packages & pricing', kicker: 'Packages', subtitle: 'Seasonal rates, food & beverage minimums and everything included.' },
  enquire: { title: 'Check your date', kicker: 'Availability', subtitle: site.contact.responseTime },
  gallery: { title: 'The gallery', kicker: 'Gallery', subtitle: 'Scenes from the estate.' },
  vendors: { title: 'Preferred vendors', kicker: 'Plan', subtitle: 'Caterers, florists, photographers and more who know the house.' },
  journal: { title: 'Real weddings & events', kicker: 'The Journal' },
  faq: { title: 'Questions & answers', kicker: 'FAQ', subtitle: 'Deposits, curfews, catering, accessibility and more.' },
  visit: { title: 'Getting here & where to stay', kicker: 'Visit', subtitle: `${site.address.street}, ${site.address.locality}` },
  about: { title: `The estate since ${site.founded}`, kicker: 'The Estate' },
};

export async function getOgEntries(): Promise<{ key: string; card: OgCardOptions }[]> {
  const entries = Object.entries(staticPages).map(([key, card]) => ({ key, card }));

  for (const space of await getCollection('spaces')) {
    entries.push({ key: `spaces/${space.id}`, card: { title: space.data.title, kicker: 'The Spaces', subtitle: `Up to ${space.data.capacity.seated} seated · ${space.data.capacity.standing} standing` } });
  }
  for (const event of await getCollection('events')) {
    entries.push({ key: `events/${event.id}`, card: { title: event.data.title, kicker: event.data.kicker } });
  }
  for (const post of await getCollection('journal', ({ data }) => import.meta.env.DEV || !data.draft)) {
    entries.push({ key: `journal/${post.id}`, card: { title: post.data.title, kicker: 'The Journal', subtitle: post.data.hosts } });
  }
  for (const page of await getCollection('pages')) {
    entries.push({ key: `legal/${page.id}`, card: { title: page.data.title, kicker: site.name } });
  }
  return entries;
}

/** Map a page path to its OG image key: "/spaces/grand-ballroom/" → "spaces/grand-ballroom", "/" → "index". */
export function ogKeyFromPath(pathname: string): string {
  const trimmed = withoutBase(pathname).replace(/^\/+|\/+$/g, '');
  return trimmed || 'index';
}
