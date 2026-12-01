/**
 * Open Graph image renderer.
 *
 * Every page gets a 1200×630 social card generated at build time with Satori
 * (layout → SVG) and Sharp (SVG → PNG). Cards are drawn as a sheet from a
 * drawing set: a title block along the bottom and, for projects and journal
 * posts, the page's own drawing on the right. Edit `ogCard()` to change the
 * design; colours follow the "concrete" palette in tokens.css.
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
    font('@fontsource/inter-tight/files/inter-tight-latin-600-normal.woff'),
    font('@fontsource/inter-tight/files/inter-tight-latin-400-normal.woff'),
    font('@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff'),
  ]).then(([display, text, mono]) => [
    { name: 'Inter Tight', data: display, weight: 600 as const, style: 'normal' as const },
    { name: 'Inter Tight', data: text, weight: 400 as const, style: 'normal' as const },
    { name: 'IBM Plex Mono', data: mono, weight: 400 as const, style: 'normal' as const },
  ]);
  return fontsPromise;
}

/** Minimal hyperscript helper so we don't need React for Satori. */
type Node = { type: string; props: Record<string, unknown> };
function h(type: string, style: Record<string, unknown>, ...children: (Node | string)[]): Node {
  return { type, props: { style, children: children.length === 1 ? children[0] : children } };
}

const palette = {
  board: '#e9e7e2',
  paper: '#f1f0eb',
  ink: '#1c1b19',
  soft: '#3b3935',
  muted: '#5f5c56',
  hair: '#c8c4bb',
  accent: '#ad3300',
  signal: '#ff4f00',
};

export interface OgCardOptions {
  /** Main headline (page title). */
  title: string;
  /** Small label above the headline, e.g. "Journal" or "Project · HI-027". */
  kicker?: string;
  /** Optional line below the headline. */
  subtitle?: string;
  /** Raw SVG markup of a drawing to show on the right (optional). */
  drawing?: string;
  /** Sheet number shown in the title block, e.g. "A-101". */
  sheet?: string;
}

async function rasterise(svg: string): Promise<string> {
  const png = await sharp(Buffer.from(svg)).resize({ width: 1040 }).png({ compressionLevel: 9 }).toBuffer();
  return `data:image/png;base64,${png.toString('base64')}`;
}

function cell(label: string, value: string, grow = 1): Node {
  return h(
    'div',
    { display: 'flex', flexDirection: 'column', justifyContent: 'center', flexGrow: grow, flexBasis: 0, padding: '0 18px', borderLeft: `1px solid ${palette.ink}` },
    h('div', { display: 'flex', fontSize: 12, letterSpacing: 1.5, color: palette.muted }, label.toUpperCase()),
    h('div', { display: 'flex', fontSize: 17, marginTop: 4, color: palette.ink }, value.toUpperCase()),
  );
}

async function ogCard({ title, kicker, subtitle, drawing, sheet }: OgCardOptions): Promise<Node> {
  const image = drawing ? await rasterise(drawing) : null;
  const titleSize = image ? (title.length > 34 ? 54 : title.length > 20 ? 64 : 76) : title.length > 48 ? 66 : title.length > 26 ? 80 : 96;
  const host = new URL(import.meta.env.SITE ?? 'https://example.com').host;
  return h(
    'div',
    { width: 1200, height: 630, display: 'flex', background: palette.board, fontFamily: 'IBM Plex Mono', color: palette.ink },
    h(
      'div',
      { display: 'flex', flexDirection: 'column', flexGrow: 1, margin: '26px 30px', background: palette.paper, border: `1px solid ${palette.ink}` },
      // zone strip
      h(
        'div',
        { display: 'flex', height: 30, borderBottom: `1px solid ${palette.hair}`, fontSize: 12, color: palette.muted, letterSpacing: 2 },
        ...['A', 'B', 'C', 'D', 'E', 'F'].map((z, i) =>
          h('div', { display: 'flex', flexGrow: 1, flexBasis: 0, alignItems: 'center', justifyContent: 'center', borderLeft: i ? `1px solid ${palette.hair}` : 'none' }, z),
        ),
      ),
      // body
      h(
        'div',
        { display: 'flex', flexGrow: 1, padding: '34px 40px 30px 44px' },
        h(
          'div',
          { display: 'flex', flexDirection: 'column', justifyContent: 'center', width: image ? 560 : 1000, paddingRight: image ? 28 : 0 },
          h(
            'div',
            { display: 'flex', alignItems: 'center', fontSize: 16, letterSpacing: 2, color: palette.accent },
            h('div', { display: 'flex', width: 12, height: 12, background: palette.signal, marginRight: 14 }),
            (kicker ?? 'Architecture + Interiors').toUpperCase(),
          ),
          h('div', { display: 'flex', fontFamily: 'Inter Tight', fontWeight: 600, fontSize: titleSize, lineHeight: 0.98, letterSpacing: -titleSize * 0.04, marginTop: 22 }, title),
          ...(subtitle
            ? [h('div', { display: 'flex', fontFamily: 'Inter Tight', fontWeight: 400, fontSize: 25, lineHeight: 1.3, color: palette.soft, marginTop: 22, maxWidth: 520 }, subtitle)]
            : []),
        ),
        ...(image
          ? [
              h(
                'div',
                { display: 'flex', width: 520, height: 390, border: `1px solid ${palette.hair}`, alignSelf: 'center' },
                { type: 'img', props: { src: image, width: 518, height: 388, style: { width: 518, height: 388, objectFit: 'cover' } } },
              ),
            ]
          : []),
      ),
      // title block
      h(
        'div',
        { display: 'flex', height: 70, borderTop: `1px solid ${palette.ink}` },
        h(
          'div',
          { display: 'flex', flexDirection: 'column', justifyContent: 'center', flexGrow: 2.2, flexBasis: 0, padding: '0 22px 0 44px' },
          h('div', { display: 'flex', fontFamily: 'Inter Tight', fontWeight: 600, fontSize: 26, letterSpacing: -0.8 }, site.name),
          h('div', { display: 'flex', fontSize: 12, letterSpacing: 1.5, color: palette.muted, marginTop: 2 }, `${site.address.locality}, ${site.address.region} — Est. ${site.founded}`.toUpperCase()),
        ),
        cell('Sheet', sheet ?? '—'),
        cell('Scale', '1:1'),
        cell('Online', host, 1.6),
      ),
    ),
  );
}

export async function renderOgImage(options: OgCardOptions): Promise<ArrayBuffer> {
  const svg = await satori((await ogCard(options)) as unknown as Parameters<typeof satori>[0], {
    width: 1200,
    height: 630,
    fonts: await loadFonts(),
  });
  const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
  return png.buffer.slice(png.byteOffset, png.byteOffset + png.byteLength) as ArrayBuffer;
}
