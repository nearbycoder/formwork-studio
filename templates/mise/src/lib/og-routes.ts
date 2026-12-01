/**
 * The list of pages that get a generated Open Graph image.
 * Static pages are declared here; menus, events and journal posts are added
 * automatically. When you add a new top-level page, add an entry to `staticPages`.
 */
import { getCollection } from 'astro:content';
import { site } from '../site.config';
import type { OgCardOptions } from './og';
import { withoutBase } from './url';
import { formatDate } from './format';

export const staticPages: Record<string, OgCardOptions> = {
  index: { title: 'Small plates, wild wine & oysters till late.', kicker: 'Wine bar · Kitchen', subtitle: site.hoursSummary, motif: 'oyster' },
  menus: { title: 'Dinner, brunch, drinks & the wine list', kicker: 'Menus', subtitle: 'Seasonal, printable, with dietary labels.', motif: 'tomato' },
  events: { title: 'Supper clubs, tastings & weekly specials', kicker: 'Events', motif: 'lemon' },
  'private-dining': { title: 'Private dining & parties', kicker: 'Private dining', subtitle: 'From eight at the counter to ninety for a takeover.', motif: 'bottle' },
  story: { title: 'A neighbourhood place on Cannery Street', kicker: 'Our story', subtitle: `Cooking and pouring since ${site.founded}.`, motif: 'fish' },
  journal: { title: 'Notes from the kitchen, the bakery and the wine cellar', kicker: 'Journal', motif: 'bread' },
  visit: { title: 'Hours, directions & reservations', kicker: 'Visit', subtitle: `${site.address.street}, ${site.address.locality}`, motif: 'cutlery' },
  faq: { title: 'Questions & answers', kicker: 'FAQ', subtitle: 'Reservations, allergies, kids, access and corkage.', motif: 'olives' },
  'legal/privacy': { title: 'Privacy policy', kicker: 'Small print', motif: 'coffee' },
  'legal/accessibility': { title: 'Accessibility statement', kicker: 'Small print', motif: 'coffee' },
};

export async function getOgEntries(): Promise<{ key: string; card: OgCardOptions }[]> {
  const entries = Object.entries(staticPages).map(([key, card]) => ({ key, card }));

  for (const menu of await getCollection('menus')) {
    entries.push({ key: `menus/${menu.id}`, card: { title: menu.data.title, kicker: 'Menu', subtitle: menu.data.served, motif: menu.data.motif } });
  }
  for (const event of await getCollection('events', ({ data }) => import.meta.env.DEV || !data.draft)) {
    const when = event.data.date ? formatDate(event.data.date) : event.data.recurring;
    entries.push({ key: `events/${event.id}`, card: { title: event.data.title, kicker: event.data.kind, subtitle: when, motif: event.data.motif } });
  }
  for (const post of await getCollection('journal', ({ data }) => import.meta.env.DEV || !data.draft)) {
    entries.push({ key: `journal/${post.id}`, card: { title: post.data.title, kicker: 'Journal', motif: post.data.motif } });
  }
  return entries;
}

/** Map a page path to its OG image key: "/menus/wine/" → "menus/wine", "/" → "index". */
export function ogKeyFromPath(pathname: string): string {
  const trimmed = withoutBase(pathname).replace(/^\/+|\/+$/g, '');
  return trimmed || 'index';
}
