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
  index: { title: 'Advice that compounds.', kicker: 'Fee-only wealth management', subtitle: site.tagline },
  services: { title: 'One plan for your whole financial life.', kicker: 'Services' },
  'who-we-serve': { title: 'Who we serve', kicker: 'Clients', subtitle: 'Executives, business owners, retirees, families — and people in transition.' },
  approach: { title: 'A plan first. Then a portfolio.', kicker: 'Our approach' },
  fees: { title: 'One fee. Published. Paid only by you.', kicker: 'Fees' },
  team: { title: 'The advisers', kicker: 'Team', subtitle: 'Fiduciaries who hold the CFP®, CFA and CPA designations.' },
  insights: { title: 'Insights', kicker: 'Insights', subtitle: 'Notes on planning, taxes and markets from our advisers.' },
  calculator: { title: 'Compound growth calculator', kicker: 'Planning tools', subtitle: 'A hypothetical illustration — try your own assumptions.' },
  about: { title: 'An independent firm, owned by the people who advise you.', kicker: 'The firm' },
  contact: { title: 'Start with a conversation.', kicker: 'Contact', subtitle: site.contact.phone },
};

export async function getOgEntries(): Promise<{ key: string; card: OgCardOptions }[]> {
  const entries = Object.entries(staticPages).map(([key, card]) => ({ key, card }));

  for (const service of await getCollection('services')) {
    entries.push({ key: `services/${service.id}`, card: { title: service.data.title, kicker: 'Services', subtitle: service.data.summary } });
  }
  for (const segment of await getCollection('segments')) {
    entries.push({ key: `who-we-serve/${segment.id}`, card: { title: segment.data.title, kicker: 'Who we serve' } });
  }
  for (const person of await getCollection('team')) {
    entries.push({ key: `team/${person.id}`, card: { title: person.data.name, kicker: 'Team', subtitle: person.data.role } });
  }
  for (const post of await getCollection('insights', ({ data }) => import.meta.env.DEV || !data.draft)) {
    entries.push({ key: `insights/${post.id}`, card: { title: post.data.title, kicker: 'Insights' } });
  }
  for (const page of await getCollection('pages')) {
    entries.push({ key: `legal/${page.id}`, card: { title: page.data.title, kicker: 'Legal' } });
  }
  return entries;
}

/** Map a page path to its OG image key: "/team/jane/" → "team/jane", "/" → "index". */
export function ogKeyFromPath(pathname: string): string {
  const trimmed = withoutBase(pathname).replace(/^\/+|\/+$/g, '');
  return trimmed || 'index';
}
