import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site as config } from '../site.config';
import { url } from '../lib/url';

export const GET: APIRoute = async ({ site }) => {
  const posts = (await getCollection('journal', ({ data }) => !data.draft)).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  return rss({
    title: `${config.name} — Local guide`,
    description: `Beaches, walks, day trips and where to eat around ${config.place}, from ${config.name}.`,
    site: site ?? 'https://example.com',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: url(`/journal/${post.id}/`),
      author: `${config.contact.email} (${post.data.author})`,
      categories: [post.data.category, ...post.data.tags],
    })),
    customData: `<language>${config.lang}</language>`,
  });
};
