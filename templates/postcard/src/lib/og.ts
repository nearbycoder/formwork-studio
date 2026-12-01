/**
 * Open Graph image renderer.
 *
 * Every page gets a 1200×630 social card generated at build time with Satori
 * (layout → SVG) and Sharp (SVG → PNG). Each card is drawn as a postcard: the
 * page's illustration on the left under a "Greetings from" band, and the back
 * of the card on the right with a stamp, a postmark and the page title. Colours
 * are read from src/styles/tokens.css for your colour preset.
 */
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import { site } from '../site.config';
import { artPalette, artStyle, colorToken } from './art/palette.ts';
import { panorama, PANORAMA } from './art/panorama.ts';
import { vignette, type Vignette } from './art/scenes.ts';
import { svgDocument } from './art/kit.ts';
import { stampArt, postmarkArt } from './art/motifs.ts';
import tokensCss from '../styles/tokens.css?raw';

const require = createRequire(path.join(process.cwd(), 'package.json'));

async function font(spec: string): Promise<ArrayBuffer> {
  const buffer = await readFile(require.resolve(spec));
  return buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength) as ArrayBuffer;
}

let fontsPromise: Promise<Parameters<typeof satori>[1]['fonts']> | undefined;
function loadFonts() {
  fontsPromise ??= Promise.all([
    font('@fontsource/big-shoulders-display/files/big-shoulders-display-latin-800-normal.woff'),
    font('@fontsource/dm-serif-text/files/dm-serif-text-latin-400-normal.woff'),
    font('@fontsource/dm-serif-text/files/dm-serif-text-latin-400-italic.woff'),
  ]).then(([display, serif, serifItalic]) => [
    { name: 'Big Shoulders Display', data: display, weight: 800 as const, style: 'normal' as const },
    { name: 'DM Serif Text', data: serif, weight: 400 as const, style: 'normal' as const },
    { name: 'DM Serif Text', data: serifItalic, weight: 400 as const, style: 'italic' as const },
  ]);
  return fontsPromise;
}

/** Colours for the card, read once from tokens.css. */
let theme: { art: string; paper: string; ink: string; muted: string; accent: string; band: string; onBand: string } | undefined;
function loadTheme() {
  if (theme) return theme;
  const css = tokensCss;
  const preset = site.theme.preset;
  const palette = artPalette(css, preset, 'light');
  const resolve = (name: string, fallback: string) => {
    const value = colorToken(css, preset, name) ?? fallback;
    const ref = /^var\(--([\w-]+)\)$/.exec(value);
    return ref ? (colorToken(css, preset, ref[1]) ?? fallback) : value;
  };
  theme = {
    art: artStyle(palette),
    paper: resolve('color-bg-raised', '#fbf6ec'),
    ink: resolve('color-text', '#0f2f31'),
    muted: resolve('color-text-muted', '#4a5a55'),
    accent: resolve('color-accent-ink', '#a83a25'),
    band: palette.sea3 ?? '#17504f',
    onBand: resolve('color-on-band', '#fbf6ec'),
  };
  return theme;
}

/** Minimal hyperscript helper so we don't need React for Satori. */
type Node = { type: string; props: Record<string, unknown> };
function h(type: string, style: Record<string, unknown>, ...children: (Node | string)[]): Node {
  return { type, props: { style, children: children.length === 1 ? children[0] : children } };
}
function img(src: string, width: number, height: number, style: Record<string, unknown> = {}): Node {
  return { type: 'img', props: { src, width, height, style: { width, height, ...style } } };
}
const dataUri = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;

export interface OgCardOptions {
  /** Main headline (page title). */
  title: string;
  /** Small label above the headline, e.g. "Rooms & Suites". */
  kicker?: string;
  /** Optional line below the headline. */
  subtitle?: string;
  /** Which illustration to put on the front of the card (defaults to the home poster). */
  art?: Vignette | 'panorama';
}

const ART_W = 520;
const ART_H = 574;

function artImage(art: OgCardOptions['art'], css: string): string {
  const aspect = ART_W / ART_H;
  if (!art || art === 'panorama') {
    const w = PANORAMA.height * aspect;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${380} 0 ${w} ${PANORAMA.height}" width="${ART_W}" height="${ART_H}" preserveAspectRatio="xMidYMid slice"><style>${css}</style>${panorama()}</svg>`;
    return dataUri(svg);
  }
  const w = 400 * aspect;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${(600 - w) / 2} 0 ${w} 400" width="${ART_W}" height="${ART_H}" preserveAspectRatio="xMidYMid slice"><style>${css}</style>${vignette(art, 'og')}</svg>`;
  return dataUri(svg);
}

function ogCard({ title, kicker, subtitle, art }: OgCardOptions): Node {
  const t = loadTheme();
  const titleSize = title.length > 64 ? 46 : title.length > 38 ? 56 : 68;
  const rule = { display: 'flex', height: 0, borderBottom: `2px solid ${t.ink}`, opacity: 0.3 };
  return h(
    'div',
    { width: 1200, height: 630, display: 'flex', background: t.paper, color: t.ink, fontFamily: 'DM Serif Text' },
    h(
      'div',
      { display: 'flex', flexGrow: 1, margin: 28 },
      // Front of the card: the illustration with a "Greetings from" band.
      h(
        'div',
        { display: 'flex', position: 'relative', width: ART_W, height: ART_H, flexShrink: 0, borderRadius: 6, overflow: 'hidden' },
        img(artImage(art, t.art), ART_W, ART_H),
        h(
          'div',
          {
            display: 'flex',
            flexDirection: 'column',
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            padding: '18px 30px 22px',
            background: t.band,
            color: t.onBand,
          },
          h('div', { display: 'flex', fontStyle: 'italic', fontSize: 30, lineHeight: 1 }, 'Greetings from'),
          h('div', { display: 'flex', fontFamily: 'Big Shoulders Display', fontWeight: 800, fontSize: site.place.length > 12 ? 64 : 80, lineHeight: 0.92, textTransform: 'uppercase', letterSpacing: 1 }, site.place),
        ),
      ),
      // Back of the card.
      h(
        'div',
        { display: 'flex', flexDirection: 'column', flexGrow: 1, marginLeft: 36, paddingLeft: 36, borderLeft: `2px solid ${t.ink}33`, position: 'relative' },
        h(
          'div',
          { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', height: 170 },
          h(
            'div',
            { display: 'flex', flexDirection: 'column', paddingTop: 14 },
            h('div', { display: 'flex', fontFamily: 'Big Shoulders Display', fontWeight: 800, fontSize: 26, letterSpacing: 4, textTransform: 'uppercase', color: t.accent }, kicker ?? site.name),
            h('div', { display: 'flex', fontSize: 22, fontStyle: 'italic', color: t.muted, marginTop: 6 }, `${site.address.locality}, ${site.address.region} · Est. ${site.founded}`),
          ),
          h(
            'div',
            { display: 'flex', position: 'relative', width: 196, height: 170 },
            img(dataUri(svgDocument(stampArt(), 132, 160, t.art)), 132, 160, { position: 'absolute', right: 0, top: 0 }),
            img(dataUri(svgDocument(postmarkArt(), 150, 120, `.pm{fill:none;stroke:${t.ink};stroke-width:3;opacity:.55}`)), 150, 120, { position: 'absolute', left: 0, top: 36 }),
          ),
        ),
        h(
          'div',
          { display: 'flex', flexDirection: 'column', justifyContent: 'center', flexGrow: 1 },
          h('div', { display: 'flex', fontSize: titleSize, lineHeight: 1.06, letterSpacing: -0.5 }, title),
          ...(subtitle ? [h('div', { display: 'flex', marginTop: 18, fontSize: 26, fontStyle: 'italic', color: t.muted, lineHeight: 1.3 }, subtitle)] : []),
        ),
        h(
          'div',
          { display: 'flex', flexDirection: 'column' },
          h('div', rule),
          h(
            'div',
            { display: 'flex', justifyContent: 'space-between', padding: '12px 0 10px', fontFamily: 'Big Shoulders Display', fontWeight: 800, fontSize: 24, letterSpacing: 3, textTransform: 'uppercase' },
            h('div', { display: 'flex' }, site.name),
            h('div', { display: 'flex', color: t.muted }, site.contact.phone),
          ),
          h('div', rule),
        ),
      ),
    ),
  );
}

export async function renderOgImage(options: OgCardOptions): Promise<ArrayBuffer> {
  const svg = await satori(ogCard(options) as unknown as Parameters<typeof satori>[0], {
    width: 1200,
    height: 630,
    fonts: await loadFonts(),
  });
  const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
  return png.buffer.slice(png.byteOffset, png.byteOffset + png.byteLength) as ArrayBuffer;
}
