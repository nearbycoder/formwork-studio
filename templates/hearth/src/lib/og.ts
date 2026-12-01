/**
 * Open Graph image renderer.
 *
 * Every page gets a 1200×630 social card generated at build time with Satori
 * (layout → SVG) and Sharp (SVG → PNG). Edit `ogCard()` below to change the
 * design; colours come from the same palette as tokens.css ("clay" preset).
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
    font('@fontsource/fraunces/files/fraunces-latin-400-normal.woff'),
    font('@fontsource/figtree/files/figtree-latin-500-normal.woff'),
    font('@fontsource/figtree/files/figtree-latin-700-normal.woff'),
  ]).then(([serif, sans, sansBold]) => [
    { name: 'Fraunces', data: serif, weight: 400 as const, style: 'normal' as const },
    { name: 'Figtree', data: sans, weight: 500 as const, style: 'normal' as const },
    { name: 'Figtree', data: sansBold, weight: 700 as const, style: 'normal' as const },
  ]);
  return fontsPromise;
}

/** Minimal hyperscript helper so we don't need React for Satori. */
type Node = { type: string; props: Record<string, unknown> };
function h(type: string, props: Record<string, unknown>, ...children: (Node | string)[]): Node {
  const style = (props.style ?? props) as Record<string, unknown>;
  const rest = props.style ? Object.fromEntries(Object.entries(props).filter(([k]) => k !== 'style')) : {};
  return { type, props: { ...rest, style, children: children.length === 1 ? children[0] : children } };
}

const palette = {
  oat: '#f7f0e5',
  cream: '#fcf8f2',
  ink: '#2b1d27',
  soft: '#4a3843',
  clay: '#9a3f22',
  claySoft: '#e9a283',
  clayTint: '#f6dccd',
  sage: '#bccaa9',
  sageDeep: '#a3b38f',
  sun: '#f2c879',
};

/** The card's illustration: a blob, then a view of hills and sun through an arched window. */
function artSvg(): string {
  const p = palette;
  const arch = 'M110 450V236c0-80 60-140 140-140s140 60 140 140v214z';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 520">
    <defs><clipPath id="view"><path d="${arch}"/></clipPath></defs>
    <path fill="${p.clayTint}" d="M262 24c84 6 170 56 198 138 27 80-6 170-62 230-58 62-146 104-232 90S8 410 4 322C0 236 40 140 110 82 150 48 206 20 262 24Z"/>
    <path fill="${p.claySoft}" opacity="0.55" d="${arch}" transform="translate(14 12)"/>
    <g clip-path="url(#view)">
      <rect x="0" y="0" width="480" height="520" fill="${p.cream}"/>
      <circle cx="304" cy="196" r="44" fill="${p.sun}"/>
      <path fill="${p.sage}" d="M90 352c40-34 84-46 132-36 42 9 74 4 108-18 26-17 54-20 80-12v170H90z"/>
      <path fill="${p.claySoft}" d="M90 408c46-22 94-26 144-12 46 13 90 9 130-8 18-8 36-10 56-6v80H90z"/>
      <g fill="none" stroke="${p.ink}" stroke-width="4" stroke-linecap="round">
        <path d="M90 346c40-34 84-46 132-36 42 9 74 4 108-18 26-17 54-20 82-12"/>
        <path d="M90 402c46-22 94-26 144-12 46 13 90 9 130-8 18-8 38-10 58-6" stroke-width="3"/>
        <path d="M282 192a24 24 0 0 1 44 0" stroke-width="3"/>
      </g>
    </g>
    <g fill="none" stroke="${p.ink}" stroke-linecap="round" stroke-linejoin="round">
      <path d="${arch}" stroke-width="4.5"/>
      <path d="M250 98v352M112 270h276" stroke-width="2.5" opacity="0.85"/>
      <path d="M84 452c90-4 240-4 332 0" stroke-width="4.5"/>
      <path d="M372 120l14-14M398 154l18-6M344 96l6-18" stroke-width="3.5"/>
    </g>
    <g fill="none" stroke="${p.ink}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M58 300c10-40 26-76 52-104"/>
      <path d="M78 240c-20-8-40-2-50 14 20 8 40 2 50-14z" fill="${p.sageDeep}"/>
      <path d="M96 210c2-20 16-34 34-38 0 20-14 34-34 38z" fill="${p.sage}"/>
    </g>
  </svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
}

/** The logo mark (arch + linden leaf) for the card header. */
function markSvg(): string {
  const p = palette;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">
    <path fill="${p.claySoft}" d="M9 37V19.5C9 12.6 14 7.5 20.5 7.5S32 12.6 32 19.5V37Z"/>
    <path fill="none" stroke="${p.ink}" stroke-width="1.8" stroke-linecap="round" d="M7 36V18.5C7 11.6 12.6 6 19.5 6S32 11.6 32 18.5V36"/>
    <path fill="${p.sageDeep}" stroke="${p.ink}" stroke-width="1.5" stroke-linejoin="round" d="M19.6 33.2c-5.4-3.4-8.3-6.8-8.3-10.3 0-2.6 1.9-4.5 4.3-4.5 1.8 0 3.1 1 4 2.6.9-1.6 2.2-2.6 4-2.6 2.4 0 4.3 1.9 4.3 4.5 0 3.5-2.9 6.9-8.3 10.3Z"/>
  </svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
}

export interface OgCardOptions {
  /** Main headline (page title). */
  title: string;
  /** Small label above the headline, e.g. "Journal" or "Our therapists". */
  kicker?: string;
  /** Optional line below the headline, e.g. a summary. */
  subtitle?: string;
}

function ogCard({ title, kicker, subtitle }: OgCardOptions): Node {
  const titleSize = title.length > 60 ? 52 : title.length > 34 ? 60 : title.length > 20 ? 70 : 80;
  const sub = subtitle && subtitle.length > 130 ? `${subtitle.slice(0, 127).trimEnd()}…` : subtitle;
  return h(
    'div',
    {
      width: 1200,
      height: 630,
      display: 'flex',
      background: palette.oat,
      color: palette.ink,
      fontFamily: 'Figtree',
      position: 'relative',
    },
    h('img', { style: { position: 'absolute', right: 10, top: 50, width: 480, height: 520 }, src: artSvg(), width: 480, height: 520 }),
    h(
      'div',
      {
        display: 'flex',
        flexDirection: 'column',
        width: 610,
        margin: '64px 0 56px 72px',
      },
      // Brand line
      h(
        'div',
        { display: 'flex', alignItems: 'center', gap: 14 },
        h('img', { style: { width: 52, height: 52 }, src: markSvg(), width: 52, height: 52 }),
        h('div', { display: 'flex', fontFamily: 'Fraunces', fontSize: 34, letterSpacing: -0.5 }, site.name),
      ),
      // Headline
      h(
        'div',
        { display: 'flex', flexDirection: 'column', justifyContent: 'center', flexGrow: 1 },
        ...(kicker
          ? [
              h(
                'div',
                { display: 'flex', fontSize: 24, fontWeight: 700, color: palette.clay, marginBottom: 18 },
                kicker,
              ),
            ]
          : []),
        h(
          'div',
          { display: 'flex', fontFamily: 'Fraunces', fontSize: titleSize, lineHeight: 1.06, letterSpacing: -1.5 },
          title,
        ),
        ...(sub
          ? [h('div', { display: 'flex', marginTop: 22, fontSize: 26, lineHeight: 1.4, color: palette.soft }, sub)]
          : []),
      ),
      // Footer line
      h(
        'div',
        { display: 'flex', alignItems: 'center', gap: 18, fontSize: 22, color: palette.soft },
        h(
          'div',
          {
            display: 'flex',
            padding: '12px 24px',
            borderRadius: 999,
            background: palette.clay,
            color: palette.cream,
            fontWeight: 700,
          },
          site.booking.shortLabel,
        ),
        h('div', { display: 'flex' }, site.contact.phone),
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
