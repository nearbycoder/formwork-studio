/**
 * The list of pages that get a generated Open Graph image.
 * Static pages are declared here; collection pages are added automatically.
 * When you add a new top-level page, add an entry to `staticPages`.
 */
import { getCollection } from 'astro:content';
import { site } from '../site.config';
import { category } from './taxonomy';
import { money } from './format';
import type { OgCardOptions } from './og';
import { withoutBase } from './url';

export const staticPages: Record<string, OgCardOptions> = {
  index: { title: 'Refinement, never reinvention.', kicker: 'Medical aesthetics', subtitle: site.tagline },
  treatments: { title: 'The treatment menu', kicker: 'Treatments', subtitle: 'Injectables, lasers, facials, body and wellness.' },
  providers: { title: 'Our providers', kicker: 'Providers', subtitle: `Led by ${site.medical.director}.` },
  memberships: { title: 'The Aurelle Circle', kicker: 'Membership', subtitle: 'Monthly care, member pricing and treatment series.' },
  pricing: { title: 'Prices, plainly', kicker: 'Pricing', subtitle: 'Every treatment, with member rates.' },
  results: { title: 'Results, shown honestly', kicker: 'Before & after', subtitle: 'Shared with consent. Results vary.' },
  consultation: {
    title: 'Begin with a conversation',
    kicker: 'Consultations',
    subtitle: site.consultation.fee > 0 ? `${money(site.consultation.fee)}, credited toward treatment.` : 'Complimentary.',
  },
  faq: { title: 'Questions & answers', kicker: 'FAQ' },
  journal: { title: 'The Journal', kicker: 'Journal', subtitle: 'Skin notes from our medical team.' },
  about: { title: 'A quieter kind of clinic', kicker: 'The clinic', subtitle: `Physician-led since ${site.founded}.` },
  policies: { title: 'Care & policies', kicker: 'Policies' },
};

export async function getOgEntries(): Promise<{ key: string; card: OgCardOptions }[]> {
  const entries = Object.entries(staticPages).map(([key, card]) => ({ key, card }));

  for (const t of await getCollection('treatments')) {
    entries.push({ key: `treatments/${t.id}`, card: { title: t.data.title, kicker: category(t.data.category).label, subtitle: `From ${money(t.data.priceFrom)}` } });
  }
  for (const person of await getCollection('providers')) {
    entries.push({
      key: `providers/${person.id}`,
      card: { title: person.data.credentials ? `${person.data.name}, ${person.data.credentials}` : person.data.name, kicker: person.data.role },
    });
  }
  for (const post of await getCollection('journal', ({ data }) => import.meta.env.DEV || !data.draft)) {
    entries.push({ key: `journal/${post.id}`, card: { title: post.data.title, kicker: post.data.category } });
  }
  for (const page of await getCollection('policies')) {
    entries.push({ key: `policies/${page.id}`, card: { title: page.data.title, kicker: page.data.group === 'care' ? 'Care' : 'Policies' } });
  }
  return entries;
}

/** Map a page path to its OG image key: "/providers/jane/" → "providers/jane", "/" → "index". */
export function ogKeyFromPath(pathname: string): string {
  const trimmed = withoutBase(pathname).replace(/^\/+|\/+$/g, '');
  return trimmed || 'index';
}
