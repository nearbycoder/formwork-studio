import type { APIRoute, GetStaticPaths } from 'astro';
import { getOgEntries } from '../../lib/og-routes';
import { renderOgImage, type OgCardOptions } from '../../lib/og';

export const getStaticPaths = (async () => {
  const entries = await getOgEntries();
  return entries.map(({ key, card }) => ({ params: { slug: key }, props: { card } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const png = await renderOgImage((props as { card: OgCardOptions }).card);
  return new Response(png, {
    headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=31536000, immutable' },
  });
};
