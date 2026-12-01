/** The wide engraved scenes (/art/scenes/mill.svg, /art/scenes/map.svg), lettered from site.config.ts. */
import type { APIRoute, GetStaticPaths } from 'astro';
import { scenes, sceneFile, type Scene } from '../../../lib/art';
import { site } from '../../../site.config';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

function lettering(scene: Scene): string {
  const a = site.address;
  if (scene === 'mill') {
    return `<text x="212" y="115.6" class="sc-sign" font-size="7" letter-spacing="1.6" text-anchor="middle">${esc(site.name.toUpperCase())}</text>`;
  }
  return [
    `<text x="70" y="114" class="sc-italic" font-size="12" transform="rotate(8 70 114)">${esc(a.locality.split(' ')[0])} River</text>`,
    `<text x="300" y="28" class="sc-caps" font-size="8.5" letter-spacing="2" transform="rotate(-14 300 28)">ROUTE 9</text>`,
    `<text x="146" y="236" class="sc-caps" font-size="9" letter-spacing="2.4">${esc(a.locality.toUpperCase())}</text>`,
    `<text x="248" y="196" class="sc-caps sc-strong" font-size="9.5" letter-spacing="1.6">${esc(site.name.toUpperCase())}</text>`,
    `<text x="300" y="218" class="sc-italic" font-size="10">the orchard</text>`,
    `<text x="210" y="142" class="sc-italic" font-size="9" text-anchor="end">covered bridge</text>`,
    `<text x="436" y="244" class="sc-caps" font-size="9" text-anchor="middle">N</text>`,
  ].join('');
}

export const getStaticPaths = (() => scenes.map((scene) => ({ params: { scene } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ params }) =>
  new Response(sceneFile(params.scene as Scene, lettering(params.scene as Scene)), {
    headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' },
  });
