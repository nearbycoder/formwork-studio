/**
 * One SVG file per engraving (/art/hops.svg …). Pages draw them with
 * <use href="/art/hops.svg#art">, so each drawing downloads once, is cached,
 * and still follows the theme through CSS custom properties.
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { motifs, motifFile, type Motif } from '../../lib/art';

export const getStaticPaths = (() => motifs.map((motif) => ({ params: { motif } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ params }) =>
  new Response(motifFile(params.motif as Motif), {
    headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' },
  });
