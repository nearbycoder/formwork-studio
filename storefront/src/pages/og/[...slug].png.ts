import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { renderOg, type OgCard } from '../../lib/og';

export const getStaticPaths = (async () => {
  const templates = await getCollection('templates');
  const cards: Record<string, OgCard> = {
    index: { title: 'Websites cast in code', kicker: 'Open template studio · MIT', subtitle: `${templates.length} free Astro templates for ${templates.length} niches` },
    compare: { title: 'Compare templates', kicker: 'Compare', subtitle: `${templates.length} free templates, side by side` },
    faq: { title: 'Questions', kicker: 'FAQ', subtitle: 'MIT license, downloads, hosting & customising' },
    'templates/collection': { title: `All ${templates.length}`, kicker: 'Complete Archive · MIT', subtitle: `All ${templates.length} Astro templates in one free ZIP` },
    'legal/license': { title: 'MIT License', kicker: 'Open Source', subtitle: 'Free for unlimited personal & client sites' },
    'legal/privacy': { title: 'Privacy', kicker: 'Open Source', subtitle: 'Static gallery · zero cookies · zero trackers' },
  };
  for (const t of templates) {
    cards[`templates/${t.id}`] = { title: t.data.name, kicker: `${t.data.niche} · Free MIT`, subtitle: t.data.tagline, accent: '#ffd100' };
  }
  return Object.entries(cards).map(([slug, card]) => ({ params: { slug }, props: { card } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) =>
  new Response(await renderOg((props as { card: OgCard }).card), { headers: { 'Content-Type': 'image/png' } });
