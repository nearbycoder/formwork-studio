/**
 * Open Graph image renderer.
 *
 * Every page gets a 1200×630 social card generated at build time with Satori
 * (layout → SVG) and Sharp (SVG → PNG): a near-black terminal window with a
 * grid, a neon glow in the colours of the active preset, the page title and
 * the install command. Edit `ogCard()` below to change the design.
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
    font('@fontsource/geist/files/geist-latin-400-normal.woff'),
    font('@fontsource/geist/files/geist-latin-600-normal.woff'),
    font('@fontsource/geist-mono/files/geist-mono-latin-400-normal.woff'),
    font('@fontsource/geist-mono/files/geist-mono-latin-500-normal.woff'),
  ]).then(([sans, sansBold, mono, monoMedium]) => [
    { name: 'Geist', data: sans, weight: 400 as const, style: 'normal' as const },
    { name: 'Geist', data: sansBold, weight: 600 as const, style: 'normal' as const },
    { name: 'Geist Mono', data: mono, weight: 400 as const, style: 'normal' as const },
    { name: 'Geist Mono', data: monoMedium, weight: 500 as const, style: 'normal' as const },
  ]);
  return fontsPromise;
}

/** Minimal hyperscript helper so we don't need React for Satori. */
type Node = { type: string; props: Record<string, unknown> };
function h(type: string, style: Record<string, unknown>, ...children: (Node | string)[]): Node {
  return { type, props: { style, children: children.length === 1 ? children[0] : children } };
}
function img(src: string, width: number, height: number): Node {
  return { type: 'img', props: { src, width, height, style: { width, height } } };
}

/** Accent colours per preset (keep in sync with tokens.css). */
const presets = {
  violet: { a: '#8b5cf6', b: '#22d3ee', accent: '#b9a3ff' },
  lime: { a: '#84cc16', b: '#14b8a6', accent: '#c2f261' },
  amber: { a: '#f59e0b', b: '#f43f5e', accent: '#fbbf4a' },
} as const;

const palette = {
  bg: '#08080b',
  panel: '#0f0f14',
  line: '#262631',
  text: '#f7f7fb',
  soft: '#b8b8c6',
  muted: '#8e8e9f',
  ...presets[site.theme.preset],
};

const rgba = (hex: string, alpha: number) => {
  const [r, g, b] = (hex.replace('#', '').match(/../g) ?? []).map((x) => parseInt(x, 16));
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

function logoMark(size: number): Node {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${palette.a}"/><stop offset="1" stop-color="${palette.b}"/></linearGradient></defs><path d="M16 3.2 27.1 9.6v12.8L16 28.8 4.9 22.4V9.6Z" fill="none" stroke="url(#g)" stroke-width="2.4" stroke-linejoin="round"/><path d="m16 10.4 5.5 3.2v6.3L16 23.1l-5.5-3.2v-6.3Z" fill="url(#g)"/></svg>`;
  return img(`data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`, size, size);
}

export interface OgCardOptions {
  /** Main headline (page title). */
  title: string;
  /** Small label above the headline, e.g. "Docs · Concepts" or "Changelog". */
  kicker?: string;
  /** Optional line below the headline, e.g. a summary. */
  subtitle?: string;
  /** Path shown in the window title bar, e.g. "docs/quickstart". */
  path?: string;
}

const clamp = (s: string, max: number) => (s.length > max ? `${s.slice(0, max - 1).trimEnd()}…` : s);

function ogCard({ title, kicker, subtitle, path: pagePath }: OgCardOptions): Node {
  const titleSize = title.length > 64 ? 58 : title.length > 38 ? 68 : 80;
  const domain = site.name.toLowerCase() + '.example';
  return h(
    'div',
    {
      width: 1200,
      height: 630,
      display: 'flex',
      position: 'relative',
      background: palette.bg,
      color: palette.text,
      fontFamily: 'Geist',
      overflow: 'hidden',
    },
    // Grid
    h('div', {
      position: 'absolute',
      left: 0,
      top: 0,
      width: 1200,
      height: 630,
      display: 'flex',
      backgroundImage: `linear-gradient(${rgba('#ffffff', 0.055)} 1px, transparent 1px), linear-gradient(90deg, ${rgba('#ffffff', 0.055)} 1px, transparent 1px)`,
      backgroundSize: '60px 60px',
    }),
    // Glows
    h('div', {
      position: 'absolute',
      right: -260,
      top: -300,
      width: 900,
      height: 720,
      display: 'flex',
      backgroundImage: `radial-gradient(closest-side, ${rgba(palette.a, 0.55)}, ${rgba(palette.a, 0)})`,
    }),
    h('div', {
      position: 'absolute',
      left: -200,
      bottom: -360,
      width: 760,
      height: 620,
      display: 'flex',
      backgroundImage: `radial-gradient(closest-side, ${rgba(palette.b, 0.3)}, ${rgba(palette.b, 0)})`,
    }),
    // Window
    h(
      'div',
      {
        display: 'flex',
        flexDirection: 'column',
        flexGrow: 1,
        margin: '44px 52px',
        border: `1px solid ${palette.line}`,
        borderRadius: 22,
        background: rgba(palette.panel, 0.82),
        overflow: 'hidden',
      },
      // Title bar
      h(
        'div',
        {
          display: 'flex',
          alignItems: 'center',
          height: 58,
          padding: '0 24px',
          borderBottom: `1px solid ${palette.line}`,
          fontFamily: 'Geist Mono',
          fontSize: 20,
          color: palette.muted,
        },
        h(
          'div',
          { display: 'flex', alignItems: 'center' },
          h('div', { width: 13, height: 13, borderRadius: 13, background: '#3a3a48', marginRight: 9, display: 'flex' }),
          h('div', { width: 13, height: 13, borderRadius: 13, background: '#3a3a48', marginRight: 9, display: 'flex' }),
          h('div', { width: 13, height: 13, borderRadius: 13, background: '#3a3a48', display: 'flex' }),
        ),
        h('div', { display: 'flex', marginLeft: 28 }, clamp(`${domain}/${pagePath && pagePath !== 'index' ? pagePath : ''}`, 60)),
        h('div', { display: 'flex', marginLeft: 'auto', color: palette.text }, `v${site.product.version}`),
      ),
      // Body
      h(
        'div',
        { display: 'flex', flexDirection: 'column', flexGrow: 1, padding: '40px 48px 36px' },
        h(
          'div',
          { display: 'flex', fontFamily: 'Geist Mono', fontSize: 24, fontWeight: 500, color: palette.text },
          h('div', { display: 'flex', color: palette.muted, marginRight: 14 }, '//'),
          h('div', { display: 'flex', color: palette.accent }, kicker ?? site.name),
        ),
        h(
          'div',
          { display: 'flex', flexDirection: 'column', justifyContent: 'center', flexGrow: 1 },
          h(
            'div',
            { display: 'flex', fontSize: titleSize, fontWeight: 600, lineHeight: 1.04, letterSpacing: -2.6, color: palette.text, maxWidth: 1000 },
            clamp(title, 96),
          ),
          ...(subtitle
            ? [h('div', { display: 'flex', marginTop: 22, fontSize: 27, lineHeight: 1.38, color: palette.soft, maxWidth: 940 }, clamp(subtitle, 130))]
            : []),
        ),
        h(
          'div',
          { display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
          h(
            'div',
            { display: 'flex', alignItems: 'center' },
            logoMark(42),
            h('div', { display: 'flex', marginLeft: 14, fontSize: 34, fontWeight: 600, letterSpacing: -1.2 }, site.name.toLowerCase()),
          ),
          h(
            'div',
            {
              display: 'flex',
              alignItems: 'center',
              padding: '12px 20px',
              border: `1px solid ${palette.line}`,
              borderRadius: 12,
              background: rgba('#000000', 0.35),
              fontFamily: 'Geist Mono',
              fontSize: 22,
              color: palette.soft,
            },
            h('div', { display: 'flex', color: palette.text, marginRight: 12 }, '$'),
            site.product.install,
          ),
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
