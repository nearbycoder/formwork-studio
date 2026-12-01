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
  index: { title: 'Counsel for the matters that define a company.', kicker: 'Litigation & Counsel', subtitle: site.tagline },
  about: { title: 'A firm built around the courtroom.', kicker: 'The Firm' },
  'practice-areas': { title: 'Practice areas', kicker: 'Practice', subtitle: 'Six disciplines. One standard of preparation.' },
  attorneys: { title: 'Our attorneys', kicker: 'Attorneys', subtitle: 'Partners who try the cases they take on.' },
  results: { title: 'The record', kicker: 'Results', subtitle: site.legal.results },
  insights: { title: 'Insights', kicker: 'Insights', subtitle: 'Notes on the law, written by the lawyers who practise it.' },
  contact: { title: 'Request a consultation', kicker: 'Contact', subtitle: site.contact.phone },
  'legal/disclaimer': { title: 'Legal disclaimer', kicker: 'Legal' },
  'legal/privacy': { title: 'Privacy policy', kicker: 'Legal' },
};

export async function getOgEntries(): Promise<{ key: string; card: OgCardOptions }[]> {
  const entries = Object.entries(staticPages).map(([key, card]) => ({ key, card }));

  for (const area of await getCollection('practiceAreas')) {
    entries.push({ key: `practice-areas/${area.id}`, card: { title: area.data.title, kicker: 'Practice', subtitle: area.data.summary } });
  }
  for (const person of await getCollection('attorneys')) {
    entries.push({ key: `attorneys/${person.id}`, card: { title: person.data.name, kicker: person.data.role, subtitle: person.data.summary } });
  }
  for (const post of await getCollection('insights', ({ data }) => import.meta.env.DEV || !data.draft)) {
    entries.push({ key: `insights/${post.id}`, card: { title: post.data.title, kicker: 'Insights' } });
  }
  return entries;
}

/** Map a page path to its OG image key: "/attorneys/jane/" → "attorneys/jane", "/" → "index". */
export function ogKeyFromPath(pathname: string): string {
  const trimmed = withoutBase(pathname).replace(/^\/+|\/+$/g, '');
  return trimmed || 'index';
}
