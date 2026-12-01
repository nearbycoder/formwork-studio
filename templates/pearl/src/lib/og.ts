/**
 * Open Graph image renderer.
 *
 * Every page gets a 1200×630 social card generated at build time with Satori
 * (layout → SVG) and Sharp (SVG → PNG). Edit `ogCard()` below to change the
 * design; colours follow the preset chosen in site.config.ts.
 */
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import { site } from '../site.config';

const require = createRequire(path.join(process.cwd(), 'package.json'));

async function font(spec: string): Promise<ArrayBuffer> {
  const buffer = await readFile(require.resolve(spec));
  return buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength) as ArrayBuffer;
}

let fontsPromise: Promise<Parameters<typeof satori>[1]['fonts']> | undefined;
function loadFonts() {
  fontsPromise ??= Promise.all([
    font('@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-500-normal.woff'),
    font('@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-700-normal.woff'),
    font('@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-800-normal.woff'),
  ]).then(([regular, bold, heavy]) => [
    { name: 'Plus Jakarta Sans', data: regular, weight: 500 as const, style: 'normal' as const },
    { name: 'Plus Jakarta Sans', data: bold, weight: 700 as const, style: 'normal' as const },
    { name: 'Plus Jakarta Sans', data: heavy, weight: 800 as const, style: 'normal' as const },
  ]);
  return fontsPromise;
}

/** Minimal hyperscript helper so we don't need React for Satori. */
type Node = { type: string; props: Record<string, unknown> };
function h(type: string, style: Record<string, unknown>, ...children: (Node | string)[]): Node {
  return { type, props: { style, children: children.length === 1 ? children[0] : children } };
}
function img(src: string, width: number, height: number, style: Record<string, unknown> = {}): Node {
  return { type: 'img', props: { src, width, height, style } };
}

/** Palettes mirror the primitives in src/styles/tokens.css. */
const palettes = {
  lagoon: {
    bg: '#f4f8f8', tint: '#d5eeea', warmTint: '#ffe8df', ink: '#11292d', muted: '#476468',
    brand: '#0b766d', brandLight: '#ade0d8', brandMid: '#45b3a7', brandDeep: '#095e58',
    warmLight: '#ffcdbd', warmMid: '#ffab92', warmDeep: '#d9502f',
  },
  orchid: {
    bg: '#f7f5fb', tint: '#ebe1f8', warmTint: '#ffe5eb', ink: '#221a33', muted: '#5b5270',
    brand: '#6a3dab', brandLight: '#d8c6f1', brandMid: '#9f74db', brandDeep: '#552f8c',
    warmLight: '#ffc9d5', warmMid: '#ffa9bc', warmDeep: '#d6476f',
  },
  citrus: {
    bg: '#f7f8f2', tint: '#dcefda', warmTint: '#ffead3', ink: '#1a2a1e', muted: '#4f6253',
    brand: '#1f7139', brandLight: '#b9dfb9', brandMid: '#57ae6a', brandDeep: '#185a2e',
    warmLight: '#ffd3a6', warmMid: '#ffb872', warmDeep: '#d06a12',
  },
} as const;
const p = palettes[site.theme.preset];

const svgUri = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;

const logoMark = svgUri(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${p.brandMid}"/><stop offset="1" stop-color="${p.brandDeep}"/></linearGradient><radialGradient id="b" cx=".36" cy=".32" r=".7"><stop offset="0" stop-color="#fff"/><stop offset=".42" stop-color="${p.warmMid}"/><stop offset="1" stop-color="${p.warmDeep}"/></radialGradient></defs><rect width="40" height="40" rx="13" fill="url(#a)"/><path d="M9.5 21c2.7 5.4 6.4 8 10.5 8s7.8-2.6 10.5-8" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/><circle cx="27.8" cy="12.6" r="4.6" fill="url(#b)"/></svg>`,
);
const sparkle = (color: string) =>
  svgUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><defs><radialGradient id="s"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="${color}"/></radialGradient></defs><path d="M12 0c.9 7.6 3.4 10.1 12 12-8.6 1.9-11.1 4.4-12 12-.9-7.6-3.4-10.1-12-12 8.6-1.9 11.1-4.4 12-12Z" fill="url(#s)"/></svg>`,
  );

export interface OgCardOptions {
  /** Main headline (page title). */
  title: string;
  /** Small label above the headline, e.g. "Treatments" or "Journal". */
  kicker?: string;
  /** Optional line below the headline. */
  subtitle?: string;
}

function orb(size: number, light: string, mid: string, deep: string, style: Record<string, unknown>): Node {
  return h('div', {
    position: 'absolute',
    width: size,
    height: size,
    borderRadius: size,
    backgroundImage: `radial-gradient(circle at 34% 28%, #ffffff 0%, ${light} 22%, ${mid} 55%, ${deep} 100%)`,
    ...style,
  });
}

/** Shorten long subtitles at a word boundary so the card never feels crowded. */
function clip(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,.;:—–-]+$/, '')}…`;
}

function ogCard({ title, kicker, subtitle }: OgCardOptions): Node {
  const titleSize = title.length > 64 ? 54 : title.length > 38 ? 64 : 76;
  const host = (() => {
    try {
      return new URL(import.meta.env.SITE ?? 'https://example.com').host.replace(/^www\./, '');
    } catch {
      return '';
    }
  })();
  return h(
    'div',
    {
      width: 1200,
      height: 630,
      display: 'flex',
      position: 'relative',
      backgroundColor: p.bg,
      backgroundImage: `linear-gradient(135deg, ${p.bg} 0%, ${p.tint} 55%, ${p.warmTint} 100%)`,
      color: p.ink,
      fontFamily: 'Plus Jakarta Sans',
      overflow: 'hidden',
    },
    // Decorative shapes
    orb(420, p.brandLight, p.brandMid, p.brandDeep, { right: -90, top: 150 }),
    orb(150, p.warmLight, p.warmMid, p.warmDeep, { right: 300, top: 70 }),
    orb(90, '#ffffff', '#eef2f2', '#b9c6cc', { right: 120, top: 60 }),
    h('div', {
      position: 'absolute',
      right: 230,
      bottom: 40,
      width: 230,
      height: 92,
      borderRadius: 92,
      transform: 'rotate(-24deg)',
      backgroundImage: `linear-gradient(150deg, ${p.warmLight} 0%, ${p.warmMid} 48%, ${p.warmDeep} 100%)`,
    }),
    img(sparkle(p.warmMid), 52, 52, { position: 'absolute', right: 296, top: 252 }),
    img(sparkle(p.brandMid), 34, 34, { position: 'absolute', right: 70, top: 520 }),
    // Content
    h(
      'div',
      {
        display: 'flex',
        flexDirection: 'column',
        width: 760,
        margin: '56px 0 56px 72px',
      },
      h(
        'div',
        { display: 'flex', alignItems: 'center', gap: 16 },
        img(logoMark, 60, 60),
        h('div', { display: 'flex', fontSize: 34, fontWeight: 800, letterSpacing: -1.2 }, site.name),
      ),
      h(
        'div',
        { display: 'flex', flexDirection: 'column', justifyContent: 'center', flexGrow: 1, padding: '28px 0' },
        ...(kicker
          ? [
              h(
                'div',
                {
                  display: 'flex',
                  alignSelf: 'flex-start',
                  alignItems: 'center',
                  gap: 12,
                  padding: '10px 22px 10px 14px',
                  marginBottom: 26,
                  borderRadius: 40,
                  backgroundColor: '#ffffff',
                  fontSize: 24,
                  fontWeight: 700,
                  color: p.muted,
                },
                h('div', {
                  display: 'flex',
                  width: 20,
                  height: 20,
                  borderRadius: 20,
                  backgroundImage: `radial-gradient(circle at 34% 30%, #ffffff 0%, ${p.warmMid} 45%, ${p.warmDeep} 100%)`,
                }),
                kicker,
              ),
            ]
          : []),
        h(
          'div',
          { display: 'flex', fontSize: titleSize, fontWeight: 800, lineHeight: 1.06, letterSpacing: -2.4 },
          title,
        ),
        ...(subtitle
          ? [
              h(
                'div',
                { display: 'flex', marginTop: 20, fontSize: 27, fontWeight: 500, lineHeight: 1.4, color: p.muted, maxWidth: 680 },
                clip(subtitle, 100),
              ),
            ]
          : []),
      ),
      h(
        'div',
        { display: 'flex', alignItems: 'center', gap: 18, fontSize: 24, fontWeight: 700 },
        h(
          'div',
          {
            display: 'flex',
            padding: '12px 26px',
            borderRadius: 40,
            backgroundColor: p.brand,
            color: '#ffffff',
          },
          site.booking.label,
        ),
        h('div', { display: 'flex', color: p.muted, fontWeight: 600 }, `${site.contact.phone}${host ? `  ·  ${host}` : ''}`),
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
