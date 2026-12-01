/**
 * Open Graph image renderer.
 *
 * Every page gets a 1200×630 social card generated at build time with Satori
 * (layout → SVG) and Sharp (SVG → PNG). Each card is set like a printed label:
 * a double-ruled frame, the brand line, a ribbon and an engraved medallion.
 * Drink pages use that drink's own label stock and ribbon colours.
 */
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import { site } from '../site.config';
import { drawMotif, labelColours, standaloneSvg, type Motif, type LabelStock, type LabelAccent } from './art';
import { fitSize } from './art/metrics';

const require = createRequire(path.join(process.cwd(), 'package.json'));

async function font(spec: string): Promise<ArrayBuffer> {
  const buffer = await readFile(require.resolve(spec));
  return buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength) as ArrayBuffer;
}

let fontsPromise: Promise<Parameters<typeof satori>[1]['fonts']> | undefined;
function loadFonts() {
  fontsPromise ??= Promise.all([
    font('@fontsource/alfa-slab-one/files/alfa-slab-one-latin-400-normal.woff'),
    font('@fontsource/crimson-pro/files/crimson-pro-latin-500-normal.woff'),
    font('@fontsource/crimson-pro/files/crimson-pro-latin-700-normal.woff'),
    font('@fontsource/crimson-pro/files/crimson-pro-latin-500-italic.woff'),
  ]).then(([alfa, text, bold, italic]) => [
    { name: 'Alfa Slab One', data: alfa, weight: 400 as const, style: 'normal' as const },
    { name: 'Crimson Pro', data: text, weight: 500 as const, style: 'normal' as const },
    { name: 'Crimson Pro', data: bold, weight: 700 as const, style: 'normal' as const },
    { name: 'Crimson Pro', data: italic, weight: 500 as const, style: 'italic' as const },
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
const svgUri = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;

export interface OgCardOptions {
  /** Main headline (page title or drink name). */
  title: string;
  /** Small label in the ribbon, e.g. "Journal" or "Our drinks". */
  kicker?: string;
  /** Optional line below the headline. */
  subtitle?: string;
  /** Engraving in the medallion. */
  motif?: Motif;
  /** Drink cards: set the title on the ribbon, in the drink's label colours. */
  drink?: { stock: LabelStock; accent: LabelAccent; stats: string[]; maker: string };
}

async function motifPng(motif: Motif, ink: string, paper: string, accent: string, tint: string): Promise<string> {
  const svg = standaloneSvg(drawMotif(motif, { id: `og-${motif}`, weight: 1.25 }), '0 0 200 200', { ink, paper, accent, tint, foil: accent }, 520, 520);
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return `data:image/png;base64,${png.toString('base64')}`;
}

function star(colour: string, size: number): Node {
  let d = '';
  for (let k = 0; k < 10; k++) {
    const a = ((-90 + k * 36) * Math.PI) / 180;
    const r = k % 2 ? 4.2 : 10;
    d += `${k ? 'L' : 'M'}${(12 + Math.cos(a) * r).toFixed(1)} ${(12 + Math.sin(a) * r).toFixed(1)}`;
  }
  return img(svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="${d}Z" fill="${colour}"/></svg>`), size, size);
}

function tail(fill: string, fold: string, ink: string, flip: boolean): string {
  const t = flip ? ' transform="matrix(-1 0 0 1 60 0)"' : '';
  return svgUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 90" preserveAspectRatio="none"><g${t}><path d="M60 0H0l18 45L0 90h60z" fill="${fill}" stroke="${ink}" stroke-width="3"/><path d="M42 72h18v18z" fill="${fold}" stroke="${ink}" stroke-width="2"/></g></svg>`,
  );
}

function darken(hex: string, amount: number): string {
  const v = parseInt(hex.slice(1), 16);
  const ch = (shift: number) => Math.round(((v >> shift) & 255) * (1 - amount));
  return `#${[16, 8, 0].map((s) => ch(s).toString(16).padStart(2, '0')).join('')}`;
}

async function ogCard(opts: OgCardOptions): Promise<Node> {
  const colours = labelColours(opts.drink ?? { stock: 'cream', accent: 'green' });
  const { paper, ink, tint, ribbon, ribbonText } = colours;
  // Page cards print their engraving in burnished gold; drink cards use the label's own spot colour.
  const spot = opts.drink ? colours.spot : '#d6b064';
  const motif = opts.motif ?? 'waterwheel';
  const art = await motifPng(motif, ink, paper, spot, tint);
  const outer = darken(paper, 0.18);

  const brand = site.name.toUpperCase();
  const maker = (opts.drink?.maker ?? `${site.descriptor} · Est. ${site.founded}`).toUpperCase();

  // Ribbon: drink cards carry the name; page cards carry the kicker.
  const ribbonText_ = (opts.drink ? opts.title : (opts.kicker ?? site.name)).toUpperCase();
  const ribbonSize = opts.drink ? fitSize(ribbonText_, 'alfa', 420, 64, 0.05) : fitSize(ribbonText_, 'alfa', 420, 30, 0.14);
  const ribbonH = opts.drink ? Math.round(ribbonSize * 1.55 + 26) : 62;

  const titleSize = opts.drink ? 0 : opts.title.length > 60 ? 50 : opts.title.length > 34 ? 60 : 72;
  const subtitle = opts.subtitle;

  const ribbonNode = h(
    'div',
    { display: 'flex', position: 'relative', alignItems: 'center', alignSelf: opts.drink ? 'stretch' : 'flex-start', marginLeft: opts.drink ? 30 : 34, marginRight: opts.drink ? 30 : 0, height: ribbonH },
    img(tail(darken(ribbon, 0.22), darken(ribbon, 0.45), ink, false), 48, ribbonH, { position: 'absolute', left: -34, top: 14 }),
    img(tail(darken(ribbon, 0.22), darken(ribbon, 0.45), ink, true), 48, ribbonH, { position: 'absolute', right: -34, top: 14 }),
    h(
      'div',
      {
        display: 'flex',
        flexGrow: 1,
        height: ribbonH,
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 34px',
        background: ribbon,
        color: ribbonText,
        border: `3px solid ${ink}`,
        fontFamily: 'Alfa Slab One',
        fontSize: ribbonSize,
        letterSpacing: ribbonSize * (opts.drink ? 0.05 : 0.14),
        whiteSpace: 'nowrap',
      },
      ribbonText_,
    ),
  );

  const right = h(
    'div',
    { display: 'flex', flexDirection: 'column', flexGrow: 1, justifyContent: 'center', paddingLeft: 48, width: 640 },
    h(
      'div',
      { display: 'flex', alignItems: 'center', gap: 18, color: ink, fontFamily: 'Alfa Slab One', fontSize: 40, letterSpacing: 7 },
      star(ribbon, 26),
      brand,
      star(ribbon, 26),
    ),
    h('div', { display: 'flex', marginTop: 8, marginBottom: 30, color: ink, fontFamily: 'Crimson Pro', fontWeight: 700, fontSize: 20, letterSpacing: 5 }, maker),
    ribbonNode,
    ...(opts.drink
      ? []
      : [h('div', { display: 'flex', marginTop: 30, color: ink, fontFamily: 'Alfa Slab One', fontSize: titleSize, lineHeight: 1.06 }, opts.title)]),
    ...(subtitle
      ? [h('div', { display: 'flex', marginTop: opts.drink ? 30 : 18, color: ink, fontFamily: 'Crimson Pro', fontStyle: 'italic', fontSize: opts.drink ? 40 : 30, lineHeight: 1.25, justifyContent: opts.drink ? 'center' : 'flex-start' }, subtitle)]
      : []),
    ...(opts.drink
      ? [h('div', { display: 'flex', marginTop: 14, justifyContent: 'center', color: ink, fontFamily: 'Crimson Pro', fontWeight: 700, fontSize: 24, letterSpacing: 4 }, opts.drink.stats.join('   ·   ').toUpperCase())]
      : []),
  );

  const medallion = h(
    'div',
    {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 360,
      height: 360,
      borderRadius: 180,
      background: tint,
      border: `4px solid ${ink}`,
      flexShrink: 0,
    },
    h(
      'div',
      { display: 'flex', alignItems: 'center', justifyContent: 'center', width: 326, height: 326, borderRadius: 163, background: paper, border: `2px solid ${ink}`, overflow: 'hidden' },
      img(art, 300, 300),
    ),
  );

  return h(
    'div',
    { width: 1200, height: 630, display: 'flex', background: outer, fontFamily: 'Crimson Pro' },
    h(
      'div',
      { display: 'flex', flexGrow: 1, margin: 26, background: paper, border: `5px solid ${ink}` },
      h(
        'div',
        { display: 'flex', flexGrow: 1, margin: 9, border: `2px solid ${ink}`, alignItems: 'center', padding: '24px 56px 24px 48px' },
        medallion,
        right,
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
