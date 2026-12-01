import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getCollection, getEntry } from 'astro:content';
import { site as config } from '../site.config';
import { url } from '../lib/url';

/** Blog feed: /rss.xml (the changelog has its own at /changelog/rss.xml). */
export const GET: APIRoute = async ({ site }) => {
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  const items = await Promise.all(
    posts.map(async (post) => {
      const author = await getEntry(post.data.author);
      return {
        title: post.data.title,
        description: post.data.description,
        pubDate: post.data.date,
        link: url(`/blog/${post.id}/`),
        author: author ? `${config.contact.supportEmail} (${author.data.name})` : undefined,
        categories: [post.data.category, ...post.data.tags],
      };
    }),
  );
  return rss({
    title: `${config.name} — Blog`,
    description: config.description,
    site: site ?? 'https://example.com',
    items,
    customData: `<language>${config.lang}</language>`,
  });
};
