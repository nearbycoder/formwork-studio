/**
 * Open Graph image renderer.
 *
 * Every page gets a 1200×630 social card generated at build time with Satori
 * (layout → SVG) and Sharp (SVG → PNG). Edit `ogCard()` below to change the
 * design; colours match the "blush" palette in tokens.css.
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
    font('@fontsource/bodoni-moda/files/bodoni-moda-latin-400-normal.woff'),
    font('@fontsource/bodoni-moda/files/bodoni-moda-latin-400-italic.woff'),
    font('@fontsource/jost/files/jost-latin-400-normal.woff'),
    font('@fontsource/jost/files/jost-latin-500-normal.woff'),
  ]).then(([serif, serifItalic, sans, sansMedium]) => [
    { name: 'Bodoni Moda', data: serif, weight: 400 as const, style: 'normal' as const },
    { name: 'Bodoni Moda', data: serifItalic, weight: 400 as const, style: 'italic' as const },
    { name: 'Jost', data: sans, weight: 400 as const, style: 'normal' as const },
    { name: 'Jost', data: sansMedium, weight: 500 as const, style: 'normal' as const },
  ]);
  return fontsPromise;
}

/** Minimal hyperscript helper so we don't need React for Satori. */
type Node = { type: string; props: Record<string, unknown> };
function h(type: string, style: Record<string, unknown>, ...children: (Node | string)[]): Node {
  return { type, props: { style, children: children.length === 1 ? children[0] : children } };
}

const palette = {
  pearl: '#f7f0ea',
  ink: '#261915',
  soft: '#4b362d',
  muted: '#694f45',
  accent: '#8c4a3f',
  rule: '#e2d0c5',
  shade: '#bf8a7a',
  mid: '#ddb8aa',
  light: '#f3e0d7',
  sheen: '#fffaf6',
};

export interface OgCardOptions {
  /** Main headline (page title). */
  title: string;
  /** Small label above the headline, e.g. "Injectables" or "Journal". */
  kicker?: string;
  /** Optional line below the headline. */
  subtitle?: string;
}

function pearl(size: number, left: number, top: number): Node {
  return h('div', {
    position: 'absolute',
    left,
    top,
    width: size,
    height: size,
    borderRadius: size,
    backgroundImage: `radial-gradient(circle at 36% 32%, #ffffff 0%, #f7eee8 30%, #ead9cf 62%, #c6ab9f 100%)`,
    boxShadow: `${Math.round(size * 0.1)}px ${Math.round(size * 0.35)}px ${Math.round(size * 0.5)}px rgba(110, 67, 55, 0.28)`,
  });
}

function ogCard({ title, kicker, subtitle }: OgCardOptions): Node {
  const titleSize = title.length > 64 ? 54 : title.length > 26 ? 66 : 82;
  return h(
    'div',
    { width: 1200, height: 630, display: 'flex', background: palette.pearl, color: palette.ink, fontFamily: 'Jost' },
    // Satin panel
    h(
      'div',
      {
        position: 'absolute',
        right: 0,
        top: 0,
        width: 400,
        height: 630,
        display: 'flex',
        backgroundImage: `linear-gradient(118deg, ${palette.light} 0%, ${palette.mid} 22%, ${palette.sheen} 40%, ${palette.mid} 58%, ${palette.shade} 74%, ${palette.light} 100%)`,
      },
      h('div', {
        position: 'absolute',
        inset: 0,
        width: 400,
        height: 630,
        backgroundImage: `radial-gradient(circle at 25% 15%, rgba(255,250,246,0.85) 0%, rgba(255,250,246,0) 45%), radial-gradient(circle at 85% 95%, rgba(140, 74, 63, 0.28) 0%, rgba(140,74,63,0) 50%)`,
      }),
      pearl(118, 120, 220),
      pearl(54, 268, 390),
      pearl(30, 84, 440),
    ),
    // Copy — a fixed 800×630 column with an inner margin box (Satori lets root padding overflow).
    h(
      'div',
      { display: 'flex', width: 800, height: 630 },
      h(
      'div',
      { display: 'flex', flexDirection: 'column', flexGrow: 1, margin: '60px 72px 52px 72px' },
      h(
        'div',
        { display: 'flex', alignItems: 'center', fontSize: 18, fontWeight: 500, letterSpacing: 6, textTransform: 'uppercase', color: palette.soft },
        h('div', { display: 'flex', fontFamily: 'Bodoni Moda', fontSize: 30, letterSpacing: 10, color: palette.ink, marginRight: 22 }, site.name.toUpperCase()),
        h('div', { display: 'flex', width: 40, height: 1, background: palette.soft, marginRight: 22 }),
        h('div', { display: 'flex' }, site.descriptor),
      ),
      h(
        'div',
        { display: 'flex', flexDirection: 'column', justifyContent: 'center', flexGrow: 1 },
        ...(kicker
          ? [h('div', { display: 'flex', fontSize: 18, fontWeight: 500, letterSpacing: 6, textTransform: 'uppercase', color: palette.accent, marginBottom: 22 }, kicker)]
          : []),
        h('div', { display: 'flex', fontFamily: 'Bodoni Moda', fontSize: titleSize, lineHeight: 1.04, letterSpacing: -1 }, title),
        ...(subtitle
          ? [h('div', { display: 'flex', marginTop: 24, fontFamily: 'Bodoni Moda', fontStyle: 'italic', fontSize: 28, lineHeight: 1.35, color: palette.muted }, subtitle)]
          : []),
      ),
      h(
        'div',
        {
          display: 'flex',
          justifyContent: 'space-between',
          paddingTop: 18,
          borderTop: `1px solid ${palette.rule}`,
          fontSize: 18,
          fontWeight: 500,
          letterSpacing: 4,
          textTransform: 'uppercase',
          color: palette.muted,
        },
        h('div', { display: 'flex' }, `${site.contact.address.locality}, ${site.contact.address.region}`),
        h('div', { display: 'flex' }, site.contact.phone),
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
  // Palette PNG keeps the satin gradients smooth (dithered) at a fraction of the size.
  const png = await sharp(Buffer.from(svg)).png({ palette: true, quality: 92, dither: 1, effort: 10, compressionLevel: 9 }).toBuffer();
  return png.buffer.slice(png.byteOffset, png.byteOffset + png.byteLength) as ArrayBuffer;
}
