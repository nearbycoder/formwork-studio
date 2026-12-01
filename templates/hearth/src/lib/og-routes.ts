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
  index: { title: 'A warm, unhurried place to begin again.', kicker: 'Counseling & therapy', subtitle: site.tagline },
  about: { title: 'A small practice, on purpose.', kicker: 'About the practice' },
  services: { title: 'Ways we can work together', kicker: 'Services', subtitle: 'Individual, couples and online therapy, coaching and small groups.' },
  specialties: { title: 'What we help with — and how', kicker: 'Specialties & approaches' },
  therapists: { title: 'The people you’ll talk to', kicker: 'Our therapists' },
  fees: { title: 'Fees & insurance, plainly', kicker: 'Fees', subtitle: 'Session fees, sliding scale, superbills and your right to a Good Faith Estimate.' },
  'start-here': { title: 'Is therapy right for me?', kicker: 'Start here', subtitle: 'What the first conversation and first session are like.' },
  faq: { title: 'Questions & answers', kicker: 'FAQ' },
  journal: { title: 'Journal', kicker: 'Notes from the practice', subtitle: 'Short, practical writing on anxiety, grief, relationships and rest.' },
  contact: { title: 'Say hello', kicker: 'Contact', subtitle: site.contact.phone },
};

export async function getOgEntries(): Promise<{ key: string; card: OgCardOptions }[]> {
  const entries = Object.entries(staticPages).map(([key, card]) => ({ key, card }));

  for (const service of await getCollection('services')) {
    entries.push({ key: `services/${service.id}`, card: { title: service.data.title, kicker: 'Services', subtitle: service.data.summary } });
  }
  for (const topic of await getCollection('specialties')) {
    entries.push({
      key: `specialties/${topic.id}`,
      card: { title: topic.data.title, kicker: topic.data.kind === 'approach' ? 'How we work' : 'What we help with', subtitle: topic.data.summary },
    });
  }
  for (const person of await getCollection('clinicians')) {
    const name = person.data.credentials ? `${person.data.name}, ${person.data.credentials}` : person.data.name;
    entries.push({ key: `therapists/${person.id}`, card: { title: name, kicker: person.data.role, subtitle: person.data.summary } });
  }
  for (const post of await getCollection('journal', ({ data }) => import.meta.env.DEV || !data.draft)) {
    entries.push({ key: `journal/${post.id}`, card: { title: post.data.title, kicker: 'Journal' } });
  }
  for (const page of await getCollection('pages')) {
    entries.push({ key: `policies/${page.id}`, card: { title: page.data.title, kicker: 'Policies' } });
  }
  return entries;
}

/** Map a page path to its OG image key: "/therapists/jane/" → "therapists/jane", "/" → "index". */
export function ogKeyFromPath(pathname: string): string {
  const trimmed = withoutBase(pathname).replace(/^\/+|\/+$/g, '');
  return trimmed || 'index';
}
