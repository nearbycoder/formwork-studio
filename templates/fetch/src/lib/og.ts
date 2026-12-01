/**
 * Open Graph image renderer.
 *
 * Every page gets a 1200×630 social card generated at build time: Satori lays
 * out the text (→ SVG), Sharp rasterises it and composites one of the template's
 * illustrated animals on a sticker tile. Edit `ogCard()` below to change the
 * design; colours come from the same palette as tokens.css.
 */
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import { site } from '../site.config';
import { tileSvg, type Bright, type PetOptions, type TileShape } from './pets';

const require = createRequire(path.join(process.cwd(), 'package.json'));

async function font(spec: string): Promise<ArrayBuffer> {
  const buffer = await readFile(require.resolve(spec));
  return buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength) as ArrayBuffer;
}

let fontsPromise: Promise<Parameters<typeof satori>[1]['fonts']> | undefined;
function loadFonts() {
  fontsPromise ??= Promise.all([
    font('@fontsource/fredoka/files/fredoka-latin-600-normal.woff'),
    font('@fontsource/nunito-sans/files/nunito-sans-latin-800-normal.woff'),
  ]).then(([display, sans]) => [
    { name: 'Fredoka', data: display, weight: 600 as const, style: 'normal' as const },
    { name: 'Nunito Sans', data: sans, weight: 800 as const, style: 'normal' as const },
  ]);
  return fontsPromise;
}

/** Minimal hyperscript helper so we don't need React for Satori. */
type Node = { type: string; props: Record<string, unknown> };
function h(type: string, style: Record<string, unknown>, ...children: (Node | string)[]): Node {
  return { type, props: { style, children: children.length === 1 ? children[0] : children } };
}

const palette = {
  cream: '#fff8ec',
  surface: '#fffdf8',
  ink: '#1c1a3a',
  muted: '#5a5775',
  tomato: '#ff5b3a',
  sky: '#3fa9f5',
  sun: '#ffc933',
  grass: '#33c06b',
  pink: '#ff9ec2',
  lilac: '#b7a6ff',
};

export interface OgCardOptions {
  /** Main headline (page title). */
  title: string;
  /** Small sticker label above the headline, e.g. "Services" or "Pet health". */
  kicker?: string;
  /** Optional line below the headline. */
  subtitle?: string;
  /** The animal drawn on the card. */
  art?: PetOptions & { tile?: Bright; shape?: TileShape };
}

const ART_BOX = { x: 790, y: 120, size: 370 };

function ogCard({ title, kicker, subtitle }: OgCardOptions): Node {
  const titleSize = title.length > 60 ? 56 : title.length > 36 ? 66 : 80;
  return h(
    'div',
    {
      width: 1200,
      height: 630,
      display: 'flex',
      background: palette.cream,
      color: palette.ink,
      fontFamily: 'Fredoka',
    },
    h(
      'div',
      {
        display: 'flex',
        flexDirection: 'column',
        flexGrow: 1,
        margin: '40px',
        padding: '44px 420px 40px 52px',
        border: `6px solid ${palette.ink}`,
        borderRadius: 48,
        background: palette.surface,
        boxShadow: `12px 12px 0 ${palette.ink}`,
      },
      // Sticker kicker
      h(
        'div',
        { display: 'flex' },
        h(
          'div',
          {
            display: 'flex',
            padding: '8px 22px',
            border: `4px solid ${palette.ink}`,
            borderRadius: 999,
            background: palette.sun,
            fontSize: 26,
            fontWeight: 600,
            transform: 'rotate(-3deg)',
          },
          kicker ?? site.name,
        ),
      ),
      // Headline
      h(
        'div',
        {
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          flexGrow: 1,
        },
        h('div', { display: 'flex', fontSize: titleSize, lineHeight: 1.02, letterSpacing: -1, fontWeight: 600 }, title),
        ...(subtitle
          ? [
              h(
                'div',
                {
                  display: 'flex',
                  marginTop: 20,
                  fontFamily: 'Nunito Sans',
                  fontWeight: 800,
                  fontSize: 26,
                  color: palette.muted,
                  lineHeight: 1.35,
                },
                subtitle.length > 120 ? `${subtitle.slice(0, 118).replace(/[\s,.;:—-]+\S*$/, '')}…` : subtitle,
              ),
            ]
          : []),
      ),
      // Footer
      h(
        'div',
        {
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          fontFamily: 'Nunito Sans',
          fontWeight: 800,
          fontSize: 24,
          color: palette.ink,
        },
        h('div', { display: 'flex', width: 26, height: 26, borderRadius: 999, background: palette.tomato, border: `4px solid ${palette.ink}` }),
        h('div', { display: 'flex', fontFamily: 'Fredoka', fontWeight: 600, fontSize: 32 }, site.name),
        h('div', { display: 'flex', color: palette.muted }, `· ${site.contact.phone}`),
      ),
    ),
  );
}

const defaultArt: OgCardOptions['art'] = { species: 'dog', breed: 'floppy', coat: 'caramel', accent: 'chocolate', mood: 'happy', collar: 'sky', tile: 'sun', shape: 'circle' };

export async function renderOgImage(options: OgCardOptions): Promise<ArrayBuffer> {
  const svg = await satori(ogCard(options) as unknown as Parameters<typeof satori>[0], {
    width: 1200,
    height: 630,
    fonts: await loadFonts(),
  });
  const { tile = 'sun', shape = 'circle', ...pet } = options.art ?? defaultArt!;
  const artSvg = tileSvg({ pet, shape, tile, mode: 'hex', uid: 'og', confetti: true }).replace(
    '<svg',
    `<svg width="${ART_BOX.size}" height="${ART_BOX.size}"`,
  );
  const art = await sharp(Buffer.from(artSvg)).png().toBuffer();
  const png = await sharp(Buffer.from(svg))
    .composite([{ input: art, left: ART_BOX.x, top: ART_BOX.y }])
    .png({ compressionLevel: 9 })
    .toBuffer();
  return png.buffer.slice(png.byteOffset, png.byteOffset + png.byteLength) as ArrayBuffer;
}
