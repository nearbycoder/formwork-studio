/**
 * The illustrated vignettes as cacheable SVG files: /art/<scene>.svg for the
 * day palette and /art/<scene>-night.svg for "night swim". Colours are read
 * from src/styles/tokens.css for your colour preset at build time, so editing
 * the --art-* tokens and rebuilding recolours every picture.
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import tokens from '../../styles/tokens.css?raw';
import { site } from '../../site.config';
import { vignette, vignettes, type Vignette } from '../../lib/art/scenes';
import { artPalette, artStyle } from '../../lib/art/palette';
import { stampArt } from '../../lib/art/motifs';
import { svgDocument } from '../../lib/art/kit';

const names = [...vignettes, 'stamp'] as const;

export const getStaticPaths = (() => names.flatMap((name) => [{ params: { name } }, { params: { name: `${name}-night` } }])) satisfies GetStaticPaths;

export const GET: APIRoute = ({ params }) => {
  const requested = params.name ?? '';
  const night = requested.endsWith('-night');
  const name = requested.replace(/-night$/, '');
  const palette = artPalette(tokens, site.theme.preset, night ? 'dark' : 'light');
  const [art, width, height] = name === 'stamp' ? [stampArt('s', 'stamp'), 132, 160] : [vignette(name as Vignette, name), 600, 400];
  const svg = svgDocument(art, width, height, artStyle(palette, art));
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' } });
};
