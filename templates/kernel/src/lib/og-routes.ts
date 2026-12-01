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
  index: { title: 'Data at the edge. Answers in milliseconds.', kicker: 'The edge database', subtitle: site.description },
  features: { title: 'Everything a database should do at the edge', kicker: 'Features', subtitle: 'Replicas in 38 regions, branching, vector search and point-in-time restore.' },
  integrations: { title: 'Integrations', kicker: 'Ecosystem', subtitle: 'Connect Basalt to your framework, platform, auth provider and AI stack.' },
  pricing: { title: 'Simple pricing that scales with you', kicker: 'Pricing', subtitle: 'Start free. Pay for what you use. Upgrade when you are ready.' },
  docs: { title: 'Basalt documentation', kicker: 'Docs', subtitle: 'Guides, concepts, API reference and SDKs.' },
  changelog: { title: 'Changelog', kicker: 'What’s new', subtitle: 'New features, improvements and fixes, every two weeks.' },
  blog: { title: 'The Basalt blog', kicker: 'Blog', subtitle: 'Engineering deep dives, product news and practical guides.' },
  customers: { title: 'Teams shipping on Basalt', kicker: 'Customers', subtitle: 'How engineering teams cut latency and simplify their stack.' },
  about: { title: 'We build databases that live next to your users', kicker: 'About' },
  careers: { title: 'Build the database of the edge with us', kicker: 'Careers', subtitle: 'Remote-first. Small teams. Hard problems.' },
  contact: { title: 'Talk to sales', kicker: 'Contact', subtitle: 'Architecture reviews, volume pricing and enterprise plans.' },
};

export async function getOgEntries(): Promise<{ key: string; card: OgCardOptions }[]> {
  const entries = Object.entries(staticPages).map(([key, card]) => ({ key, card: { path: key, ...card } }));

  for (const doc of await getCollection('docs')) {
    entries.push({ key: `docs/${doc.id}`, card: { title: doc.data.title, kicker: `Docs · ${doc.data.section}`, subtitle: doc.data.description, path: `docs/${doc.id}` } });
  }
  for (const entry of await getCollection('changelog', ({ data }) => import.meta.env.DEV || !data.draft)) {
    entries.push({ key: `changelog/${entry.id}`, card: { title: entry.data.title, kicker: `Changelog · v${entry.data.version}`, subtitle: entry.data.description, path: `changelog/${entry.id}` } });
  }
  for (const post of await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft)) {
    entries.push({ key: `blog/${post.id}`, card: { title: post.data.title, kicker: `Blog · ${post.data.category}`, path: `blog/${post.id}` } });
  }
  for (const story of await getCollection('customers')) {
    entries.push({ key: `customers/${story.id}`, card: { title: story.data.title, kicker: `Customers · ${story.data.company}`, path: `customers/${story.id}` } });
  }
  for (const item of await getCollection('integrations')) {
    entries.push({ key: `integrations/${item.id}`, card: { title: `${site.name} + ${item.data.name}`, kicker: `Integrations · ${item.data.category}`, subtitle: item.data.summary, path: `integrations/${item.id}` } });
  }
  for (const role of await getCollection('roles')) {
    entries.push({ key: `careers/${role.id}`, card: { title: role.data.title, kicker: `Careers · ${role.data.team}`, subtitle: role.data.location, path: `careers/${role.id}` } });
  }
  for (const page of await getCollection('legal')) {
    entries.push({ key: `legal/${page.id}`, card: { title: page.data.title, kicker: 'Legal', path: `legal/${page.id}` } });
  }
  return entries;
}

/** Map a page path to its OG image key: "/docs/quickstart/" → "docs/quickstart", "/" → "index". */
export function ogKeyFromPath(pathname: string): string {
  const trimmed = withoutBase(pathname).replace(/^\/+|\/+$/g, '');
  return trimmed || 'index';
}
