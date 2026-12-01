/**
 * The list of pages that get a generated Open Graph image.
 * Static pages are declared here; collection pages are added automatically.
 * When you add a new top-level page, add an entry to `staticPages`.
 */
import { getCollection } from 'astro:content';
import { site } from '../site.config';
import { treatmentCategories } from './categories';
import type { OgCardOptions } from './og';
import { withoutBase } from './url';

export const staticPages: Record<string, OgCardOptions> = {
  index: { title: 'Dentistry that feels like a deep breath.', kicker: 'Dental studio', subtitle: site.tagline },
  treatments: { title: 'Treatments & prices', kicker: 'Treatments', subtitle: 'Everyday care, cosmetic dentistry, clear aligners and implants — with prices up front.' },
  team: { title: 'Meet the team', kicker: 'Our clinicians', subtitle: 'Dentists, specialists and hygienists who take their time.' },
  locations: { title: 'Two calm studios', kicker: 'Locations', subtitle: 'Early starts, late evenings and Saturday appointments.' },
  pricing: { title: 'Insurance & pricing', kicker: 'Pricing', subtitle: 'Transparent fees, in-network plans and a membership for patients without insurance.' },
  'new-patients': { title: 'Your first visit', kicker: 'New patients', subtitle: 'What to expect, what to bring and the forms to fill in.' },
  book: { title: 'Book an appointment', kicker: 'Book', subtitle: site.booking.note },
  'smile-gallery': { title: 'Smile gallery', kicker: 'Before & after', subtitle: site.legal.results },
  journal: { title: 'The Journal', kicker: 'Journal', subtitle: 'Straight answers about teeth, gums and smiles from our clinicians.' },
  faq: { title: 'Questions & answers', kicker: 'FAQ', subtitle: 'Insurance, first visits, emergencies and comfort.' },
  about: { title: 'A dental studio designed around calm', kicker: 'About', subtitle: `Caring for Seattle smiles since ${site.founded}.` },
};

export async function getOgEntries(): Promise<{ key: string; card: OgCardOptions }[]> {
  const entries = Object.entries(staticPages).map(([key, card]) => ({ key, card }));

  for (const t of await getCollection('treatments')) {
    entries.push({ key: `treatments/${t.id}`, card: { title: t.data.title, kicker: treatmentCategories[t.data.category].label, subtitle: t.data.summary } });
  }
  for (const person of await getCollection('team')) {
    const name = person.data.credentials ? `${person.data.name}, ${person.data.credentials}` : person.data.name;
    entries.push({ key: `team/${person.id}`, card: { title: name, kicker: person.data.role, subtitle: person.data.summary } });
  }
  for (const loc of await getCollection('locations')) {
    entries.push({ key: `locations/${loc.id}`, card: { title: `${loc.data.name} studio`, kicker: 'Location', subtitle: `${loc.data.street}, ${loc.data.locality} · ${loc.data.phone}` } });
  }
  for (const post of await getCollection('journal', ({ data }) => import.meta.env.DEV || !data.draft)) {
    entries.push({ key: `journal/${post.id}`, card: { title: post.data.title, kicker: post.data.category } });
  }
  for (const page of await getCollection('pages')) {
    entries.push({ key: `legal/${page.id}`, card: { title: page.data.title, kicker: 'Patient information' } });
  }
  return entries;
}

/** Map a page path to its OG image key: "/team/jane/" → "team/jane", "/" → "index". */
export function ogKeyFromPath(pathname: string): string {
  const trimmed = withoutBase(pathname).replace(/^\/+|\/+$/g, '');
  return trimmed || 'index';
}
