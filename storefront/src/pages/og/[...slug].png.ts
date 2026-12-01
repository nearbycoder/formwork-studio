import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { renderOg, type OgCard } from '../../lib/og';
import { getItem, money } from '../../lib/catalog';

export const getStaticPaths = (async () => {
  const templates = await getCollection('templates');
  const cards: Record<string, OgCard> = {
    index: { title: 'Websites cast in code', kicker: 'Template studio', subtitle: 'For law firms, clinics, architects & therapists' },
    compare: { title: 'Compare templates', kicker: 'Compare', subtitle: 'Four templates, side by side' },
    pricing: { title: 'Pay once', kicker: 'Pricing', subtitle: 'Single-site and Unlimited licences' },
    faq: { title: 'Questions', kicker: 'FAQ', subtitle: 'Buying, licensing, hosting, refunds' },
    downloads: { title: 'Re-download', kicker: 'Your purchases', subtitle: 'Fresh links with your licence ID' },
    checkout: { title: 'Checkout', kicker: 'Buy', subtitle: 'Pay once, download instantly' },
    'templates/collection': { title: 'All four', kicker: 'The Collection', subtitle: `Every template from ${money(getItem('collection').prices.single)}` },
  };
  for (const t of templates) {
    cards[`templates/${t.id}`] = { title: t.data.name, kicker: t.data.niche, subtitle: t.data.tagline, accent: '#ffd100' };
  }
  return Object.entries(cards).map(([slug, card]) => ({ params: { slug }, props: { card } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) =>
  new Response(await renderOg((props as { card: OgCard }).card), { headers: { 'Content-Type': 'image/png' } });
