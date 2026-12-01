/**
 * Open Graph image renderer.
 *
 * Every page gets a 1200×630 social card generated at build time with Satori
 * (layout → SVG) and Sharp (SVG → PNG): the page title set large on ivory, with
 * a compound-growth curve drawn from the same chart code as the site. Colours
 * follow the preset chosen in site.config.ts. Edit `ogCard()` to change the design.
 */
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import { site } from '../site.config';
import { compound } from './finance';
import { smoothPath, toPoints, BOX } from './charts';

const require = createRequire(path.join(process.cwd(), 'package.json'));

async function font(spec: string): Promise<ArrayBuffer> {
  const buffer = await readFile(require.resolve(spec));
  return buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength) as ArrayBuffer;
}

let fontsPromise: Promise<Parameters<typeof satori>[1]['fonts']> | undefined;
function loadFonts() {
  fontsPromise ??= Promise.all([
    font('@fontsource/hanken-grotesk/files/hanken-grotesk-latin-300-normal.woff'),
    font('@fontsource/hanken-grotesk/files/hanken-grotesk-latin-500-normal.woff'),
    font('@fontsource/dm-mono/files/dm-mono-latin-400-normal.woff'),
  ]).then(([light, medium, mono]) => [
    { name: 'Hanken Grotesk', data: light, weight: 300 as const, style: 'normal' as const },
    { name: 'Hanken Grotesk', data: medium, weight: 500 as const, style: 'normal' as const },
    { name: 'DM Mono', data: mono, weight: 400 as const, style: 'normal' as const },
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
  forest: { brand: '#12382a', chart: '#24604a', ink: '#0f1d17', muted: '#4f5e55' },
  navy: { brand: '#13294f', chart: '#2a4c84', ink: '#0e1626', muted: '#4b5566' },
  graphite: { brand: '#23272b', chart: '#4a5157', ink: '#151719', muted: '#55595c' },
} as const;
const shared = { paper: '#f6f2e8', rule: '#ddd5c2', brass: '#94712f', brassLight: '#d9bd80', brassText: '#7a5a1f' };

export interface OgCardOptions {
  /** Main headline (page title). */
  title: string;
  /** Small label above the headline, e.g. "Insights" or "Fees". */
  kicker?: string;
  /** Optional line below the headline. */
  subtitle?: string;
}

/** The curve in the corner: a hypothetical $1 at 4%, 6% and 8% for 30 years. */
const CURVE = { w: 340, h: 230 };

function curveSvg(p: (typeof palettes)[keyof typeof palettes]): string {
  const { w, h } = CURVE;
  const max = compound(1, 8, 30).at(-1)! * 1.08;
  const toPath = (rate: number) =>
    smoothPath(toPoints(compound(1, rate, 30), max).map(([x, y]) => [(x / BOX) * w, (y / BOX) * h] as [number, number]));
  const grid = [0.25, 0.5, 0.75, 1].map((t) => `<line x1="0" x2="${w}" y1="${h * t}" y2="${h * t}" stroke="${shared.rule}" stroke-width="1.5"/>`).join('');
  const area = `${toPath(6)}L${w} ${h}L0 ${h}Z`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${grid}<path d="${area}" fill="${p.chart}" fill-opacity="0.12"/><path d="${toPath(4)}" fill="none" stroke="${p.chart}" stroke-width="2" stroke-dasharray="6 6"/><path d="${toPath(8)}" fill="none" stroke="${p.chart}" stroke-width="2" stroke-dasharray="6 6"/><path d="${toPath(6)}" fill="none" stroke="${shared.brass}" stroke-width="5" stroke-linecap="round"/><circle cx="${w - 4}" cy="${(1 - compound(1, 6, 30).at(-1)! / max) * h}" r="8" fill="${shared.brass}"/></svg>`;
}

function markSvg(p: (typeof palettes)[keyof typeof palettes]): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 32 32"><rect width="32" height="32" fill="${p.brand}"/><path d="M0 16H32M16 0V32" stroke="#f6f2e8" stroke-opacity="0.22" stroke-width="0.75"/><path d="M5 26.5C12 26 18.5 22.5 27 5.5" fill="none" stroke="${shared.brassLight}" stroke-width="2" stroke-linecap="round"/><circle cx="27" cy="5.5" r="2.1" fill="${shared.brassLight}"/></svg>`;
}

const dataUri = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;

/** Keep subtitles to three lines or so. */
function clip(text: string, max = 130): string {
  if (text.length <= max) return text;
  return `${text.slice(0, text.lastIndexOf(' ', max)).replace(/[,;:—–-]\s*$/, '')}…`;
}

function ogCard({ title, kicker, subtitle }: OgCardOptions): Node {
  const p = palettes[site.theme.preset] ?? palettes.forest;
  const titleSize = title.length > 60 ? 54 : title.length > 34 ? 64 : 78;
  const domain = new URL(import.meta.env.SITE ?? 'https://example.com').hostname.replace(/^www\./, '');
  return h(
    'div',
    { width: 1200, height: 630, display: 'flex', background: shared.paper, color: p.ink, fontFamily: 'Hanken Grotesk', position: 'relative' },
    img(dataUri(curveSvg(p)), CURVE.w, CURVE.h, { position: 'absolute', right: 72, bottom: 120 }),
    h(
      'div',
      { display: 'flex', flexDirection: 'column', flexGrow: 1, margin: '56px 72px 52px' },
      // Masthead
      h(
        'div',
        { display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 22, borderBottom: `1.5px solid ${p.ink}` },
        h(
          'div',
          { display: 'flex', alignItems: 'center' },
          img(dataUri(markSvg(p)), 44, 44, { marginRight: 18 }),
          h('div', { display: 'flex', fontSize: 30, fontWeight: 500, letterSpacing: -0.5 }, site.name),
        ),
        h(
          'div',
          { display: 'flex', fontFamily: 'DM Mono', fontSize: 19, letterSpacing: 2, textTransform: 'uppercase', color: shared.brassText },
          kicker ?? 'Wealth management',
        ),
      ),
      // Headline
      h(
        'div',
        { display: 'flex', flexDirection: 'column', flexGrow: 1, paddingTop: 44, maxWidth: 660 },
        h('div', { display: 'flex', fontSize: titleSize, fontWeight: 300, lineHeight: 1.02, letterSpacing: -2.4 }, title),
        ...(subtitle
          ? [h('div', { display: 'flex', marginTop: 24, fontSize: 26, fontWeight: 300, lineHeight: 1.35, color: p.muted, maxWidth: 600 }, clip(subtitle))]
          : []),
      ),
      // Footer
      h(
        'div',
        {
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingTop: 18,
          borderTop: `1.5px solid ${shared.rule}`,
          fontFamily: 'DM Mono',
          fontSize: 18,
          color: p.muted,
        },
        h('div', { display: 'flex' }, site.headerNote),
        h('div', { display: 'flex', color: p.ink }, domain),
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
