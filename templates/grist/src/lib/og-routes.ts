/**
 * The list of pages that get a generated Open Graph image.
 * Static pages are declared here; collection pages are added automatically.
 * When you add a new top-level page, add an entry to `staticPages`.
 */
import { getCollection } from 'astro:content';
import { site } from '../site.config';
import type { OgCardOptions } from './og';
import { withoutBase } from './url';
import { labelSpec } from './drinks';
import { eventDate, eventTimeRange } from './format';

export const staticPages: Record<string, OgCardOptions> = {
  index: { title: 'Brewed slow. Distilled by hand.', kicker: 'Since 1887 · Est. 2013', subtitle: site.tagline, motif: 'waterwheel' },
  drinks: { title: 'Beer, cider & spirits', kicker: 'Our drinks', subtitle: 'Brewed, pressed and distilled at the mill.', motif: 'hops' },
  'on-tap': { title: 'On tap now', kicker: 'The tap list', subtitle: 'Twelve taps, poured twenty feet from the brewhouse.', motif: 'glass' },
  visit: { title: 'Tasting room & tours', kicker: 'Visit the mill', subtitle: `${site.address.street}, ${site.address.locality}, ${site.address.region}`, motif: 'kettle' },
  'private-events': { title: 'Private events at the mill', kicker: 'Gather here', subtitle: 'The Grain Loft, the Barrel Room and the riverside patio.', motif: 'barrel' },
  events: { title: 'Events at the mill', kicker: 'The almanac', subtitle: 'Releases, suppers, music and the midwinter wassail.', motif: 'apple' },
  'where-to-buy': { title: 'Where to buy', kicker: 'Stockists', subtitle: 'In good shops, bars and restaurants across New England.', motif: 'bottle' },
  'our-story': { title: 'From grain to glass', kicker: 'Our story', subtitle: 'An 1887 grist mill, put back to work.', motif: 'millstone' },
  journal: { title: 'The mill journal', kicker: 'Journal', subtitle: 'Notes from the brewhouse, still house and orchard.', motif: 'barley' },
  faq: { title: 'Questions & answers', kicker: 'Before you visit', subtitle: 'Kids, dogs, food, access and more.', motif: 'oak' },
  'legal/privacy': { title: 'Privacy policy', kicker: 'The small print', motif: 'juniper' },
  'legal/accessibility': { title: 'Accessibility statement', kicker: 'The small print', motif: 'juniper' },
};

export async function getOgEntries(): Promise<{ key: string; card: OgCardOptions }[]> {
  const entries = Object.entries(staticPages).map(([key, card]) => ({ key, card }));

  for (const drink of await getCollection('drinks')) {
    const spec = labelSpec(drink);
    entries.push({
      key: `drinks/${drink.id}`,
      card: {
        title: spec.title,
        subtitle: drink.data.style,
        motif: spec.motif,
        drink: { stock: spec.stock, accent: spec.accent, stats: spec.stats, maker: spec.maker },
      },
    });
  }
  for (const event of await getCollection('events')) {
    entries.push({
      key: `events/${event.id}`,
      card: { title: event.data.title, kicker: event.data.category, subtitle: `${eventDate(event.data.start)} · ${eventTimeRange(event.data.start, event.data.end)}`, motif: event.data.motif },
    });
  }
  for (const post of await getCollection('journal', ({ data }) => import.meta.env.DEV || !data.draft)) {
    entries.push({ key: `journal/${post.id}`, card: { title: post.data.title, kicker: post.data.category, motif: post.data.motif } });
  }
  return entries;
}

/** Map a page path to its OG image key: "/drinks/overshot-ipa/" → "drinks/overshot-ipa", "/" → "index". */
export function ogKeyFromPath(pathname: string): string {
  const trimmed = withoutBase(pathname).replace(/^\/+|\/+$/g, '');
  return trimmed || 'index';
}
