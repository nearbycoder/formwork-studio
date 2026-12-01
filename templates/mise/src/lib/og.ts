/**
 * Open Graph images, printed like a two-colour riso.
 *
 * Every page gets a 1200×630 social card generated at build time. Like a real
 * risograph, each ink is drawn on its own "plate":
 *   plate A (pink): the halftone sun, the illustration's A plate and a
 *                   misregistered copy of the headline;
 *   plate B (cobalt): all the type and the illustration's B plate.
 * Satori lays out the type (text → SVG paths), the illustrations come from
 * src/lib/art.ts, and Sharp composites the plates onto paper with a multiply
 * blend, so overlapping inks print the overprint colour. Edit `layout()` below
 * to change the design; the inks follow your colour preset (see `inks`).
 */
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import { site } from '../site.config';
import { art, misregister, plateMarkup, screenDefs, type Motif } from './art';

const require = createRequire(path.join(process.cwd(), 'package.json'));
const W = 1200;
const H = 630;

/** Ink pairs for each colour preset (keep in sync with tokens.css). */
const inks = {
  'pink-cobalt': { a: '#ff48b0', b: '#1f4bc9' },
  'green-orange': { a: '#ff6b2c', b: '#0b6b45' },
  'yellow-violet': { a: '#ffd60a', b: '#5235b8' },
} as const;

/** Paper and inks used by the cards — they follow `theme.preset` in site.config.ts. */
const palette = {
  paper: '#f6f1e7',
  ...(inks[site.theme.preset] ?? inks['pink-cobalt']),
};

async function font(spec: string): Promise<ArrayBuffer> {
  const buffer = await readFile(require.resolve(spec));
  return buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength) as ArrayBuffer;
}

let fontsPromise: Promise<Parameters<typeof satori>[1]['fonts']> | undefined;
function loadFonts() {
  fontsPromise ??= Promise.all([
    font('@fontsource/bricolage-grotesque/files/bricolage-grotesque-latin-800-normal.woff'),
    font('@fontsource/courier-prime/files/courier-prime-latin-400-normal.woff'),
    font('@fontsource/courier-prime/files/courier-prime-latin-700-normal.woff'),
  ]).then(([display, mono, monoBold]) => [
    { name: 'Bricolage Grotesque', data: display, weight: 800 as const, style: 'normal' as const },
    { name: 'Courier Prime', data: mono, weight: 400 as const, style: 'normal' as const },
    { name: 'Courier Prime', data: monoBold, weight: 700 as const, style: 'normal' as const },
  ]);
  return fontsPromise;
}

/** The generated halftone disc (src/assets/halftone/disc.svg), reused as a plate-A sun. */
let discPromise: Promise<string> | undefined;
function loadDisc() {
  discPromise ??= readFile(path.join(process.cwd(), 'src/assets/halftone/disc.svg'), 'utf8').then(
    (svg) => /<path d="([^"]+)"/.exec(svg)?.[1] ?? '',
  );
  return discPromise;
}

/** Paper grain, rendered once. */
let grainPromise: Promise<Buffer> | undefined;
function loadGrain() {
  grainPromise ??= sharp(
    Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><filter id="g"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="7" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0.09 0 0 0 0 0.09 0 0 0 0 0.18 0 0 0 3.4 -2.3"/></filter><rect width="${W}" height="${H}" filter="url(#g)"/></svg>`,
    ),
  )
    .png()
    .toBuffer();
  return grainPromise;
}

/** Minimal hyperscript helper so we don't need React for Satori. */
type Node = { type: string; props: Record<string, unknown> };
function h(type: string, style: Record<string, unknown>, ...children: (Node | string)[]): Node {
  return { type, props: { style, children: children.length === 1 ? children[0] : children } };
}

export interface OgCardOptions {
  /** Main headline (page title). */
  title: string;
  /** Rubber-stamp label, e.g. "Wine list" or "Supper club". */
  kicker?: string;
  /** Optional line below the headline, e.g. a date or summary. */
  subtitle?: string;
  /** Illustration from src/lib/art.ts. */
  motif?: Motif;
}

const TEXT_WIDTH = 640;

/**
 * Card layout. `plate` decides what gets drawn: plate B carries every word;
 * plate A only the misregistered headline (everything else is transparent).
 */
function layout({ title, kicker, subtitle }: OgCardOptions, plate: 'a' | 'b'): Node {
  const ink = palette[plate];
  const hide = plate === 'a' ? { color: 'transparent', borderColor: 'transparent' } : {};
  const titleSize = title.length > 64 ? 62 : title.length > 40 ? 74 : title.length > 22 ? 90 : 112;
  return h(
    'div',
    { width: W, height: H, display: 'flex', color: ink, fontFamily: 'Courier Prime' },
    h(
      'div',
      { display: 'flex', flexDirection: 'column', flexGrow: 1, margin: '52px 64px 48px' },
      // Masthead
      h(
        'div',
        { display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: TEXT_WIDTH + 40, ...hide },
        h('div', { display: 'flex', fontFamily: 'Bricolage Grotesque', fontSize: 40, letterSpacing: -1 }, site.name),
        ...(kicker
          ? [
              h(
                'div',
                {
                  display: 'flex',
                  padding: '8px 16px 6px',
                  border: `4px solid ${ink}`,
                  borderRadius: 8,
                  fontWeight: 700,
                  fontSize: 22,
                  letterSpacing: 3,
                  textTransform: 'uppercase',
                  transform: 'rotate(-4deg)',
                  ...hide,
                },
                kicker,
              ),
            ]
          : []),
      ),
      // Headline
      h(
        'div',
        { display: 'flex', flexDirection: 'column', justifyContent: 'center', flexGrow: 1, width: TEXT_WIDTH },
        h(
          'div',
          {
            display: 'flex',
            fontFamily: 'Bricolage Grotesque',
            fontSize: titleSize,
            lineHeight: 0.98,
            letterSpacing: -2,
            // Plate A is the same headline, nudged off register.
            ...(plate === 'a' ? { transform: 'translate(5px, 4px)' } : {}),
          },
          title,
        ),
        ...(subtitle
          ? [h('div', { display: 'flex', marginTop: 22, fontSize: 25, lineHeight: 1.35, ...hide }, subtitle)]
          : []),
      ),
      // Footer
      h(
        'div',
        { display: 'flex', justifyContent: 'space-between', fontSize: 21, fontWeight: 700, letterSpacing: 1, width: TEXT_WIDTH + 40, ...hide },
        h('div', { display: 'flex' }, `${site.address.street}, ${site.address.locality}`),
        h('div', { display: 'flex' }, site.contact.phone),
      ),
    ),
  );
}

/** One plate as a full-size SVG: Satori's type plus the illustration's plate. */
async function plateSvg(options: OgCardOptions, plate: 'a' | 'b'): Promise<string> {
  const fonts = await loadFonts();
  const type = await satori(layout(options, plate) as unknown as Parameters<typeof satori>[0], { width: W, height: H, fonts });
  const ink = palette[plate];
  const motif = options.motif ?? 'wine-glass';
  const size = 430;
  const x = 735;
  const y = 105;
  const { dx, dy } = plate === 'a' ? misregister(`og-${motif}`) : { dx: 0, dy: 0 };
  let extra = `<defs>${screenDefs('o')}</defs>`;
  if (plate === 'a') {
    const disc = await loadDisc();
    // Halftone sun behind the drawing (disc.svg is drawn on a 240 × 240 canvas).
    extra += `<path d="${disc}" fill="${ink}" transform="translate(690 30) scale(2.35)"/>`;
  }
  extra += `<g transform="translate(${x + dx * 2.1} ${y + dy * 2.1}) scale(${size / 200})" fill="${ink}" color="${ink}">${plateMarkup(art[motif][plate], plate, 'o')}</g>`;
  return type.replace(/<\/svg>\s*$/, `${extra}</svg>`);
}

export async function renderOgImage(options: OgCardOptions): Promise<ArrayBuffer> {
  const [plateA, plateB, grain] = await Promise.all([
    plateSvg(options, 'a').then((svg) => sharp(Buffer.from(svg)).png().toBuffer()),
    plateSvg(options, 'b').then((svg) => sharp(Buffer.from(svg)).png().toBuffer()),
    loadGrain(),
  ]);
  const png = await sharp({ create: { width: W, height: H, channels: 4, background: palette.paper } })
    .composite([
      { input: plateA, blend: 'multiply' },
      { input: plateB, blend: 'multiply' },
      { input: grain, blend: 'over' },
    ])
    .png({ palette: true, colours: 96, dither: 0.6, compressionLevel: 9 })
    .toBuffer();
  return png.buffer.slice(png.byteOffset, png.byteOffset + png.byteLength) as ArrayBuffer;
}
