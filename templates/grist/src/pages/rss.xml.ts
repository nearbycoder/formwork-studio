import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getCollection, getEntry } from 'astro:content';
import { site as config } from '../site.config';
import { url } from '../lib/url';

export const GET: APIRoute = async ({ site }) => {
  const posts = (await getCollection('journal', ({ data }) => !data.draft)).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  const items = await Promise.all(
    posts.map(async (post) => {
      const author = await getEntry(post.data.author);
      return {
        title: post.data.title,
        description: post.data.description,
        pubDate: post.data.date,
        link: url(`/journal/${post.id}/`),
        author: author ? `${config.contact.email} (${author.data.name})` : undefined,
        categories: [post.data.category, ...post.data.tags],
      };
    }),
  );
  return rss({
    title: `${config.name} — Journal`,
    description: 'Notes from the brewhouse, the still house and the orchard.',
    // Channel link = the site's home page, including any base path.
    site: new URL(import.meta.env.BASE_URL, site ?? 'https://example.com').href,
    items,
    customData: `<language>${config.lang}</language>`,
  });
};
