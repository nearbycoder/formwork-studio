import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site as config } from '../../site.config';
import { url } from '../../lib/url';

/** Changelog feed: /changelog/rss.xml */
export const GET: APIRoute = async ({ site }) => {
  const entries = (await getCollection('changelog', ({ data }) => !data.draft)).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  return rss({
    title: `${config.name} — Changelog`,
    description: `New features, improvements and fixes to ${config.name}.`,
    site: site ?? 'https://example.com',
    items: entries.map((entry) => ({
      title: `v${entry.data.version} — ${entry.data.title}`,
      description: entry.data.description,
      pubDate: entry.data.date,
      link: url(`/changelog/${entry.id}/`),
      categories: entry.data.tags,
    })),
    customData: `<language>${config.lang}</language>`,
  });
};
