/** One SVG label per drink (/art/labels/overshot-ipa.svg), generated from its frontmatter. */
import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { labelFile } from '../../../lib/art';
import { labelSpec } from '../../../lib/drinks';

export const getStaticPaths = (async () => {
  const drinks = await getCollection('drinks');
  return drinks.map((drink) => ({ params: { slug: drink.id }, props: { drink } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) =>
  new Response(labelFile(labelSpec((props as { drink: CollectionEntry<'drinks'> }).drink)), {
    headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' },
  });
