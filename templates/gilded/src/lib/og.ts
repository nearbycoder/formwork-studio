/**
 * Open Graph image renderer.
 *
 * Every page gets a 1200×630 social card generated at build time with Satori
 * (layout → SVG) and Sharp (SVG → PNG): the page title set in Limelight inside
 * a double gold frame with a rising sunburst. Edit `ogCard()` below to change
 * the design; colours match the default "emerald" preset in tokens.css.
 */
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import { site } from '../site.config';
import { arc, diamond, poly, rays, sunburst } from './geometry';

const require = createRequire(path.join(process.cwd(), 'package.json'));

async function font(spec: string): Promise<ArrayBuffer> {
  const buffer = await readFile(require.resolve(spec));
  return buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength) as ArrayBuffer;
}

let fontsPromise: Promise<Parameters<typeof satori>[1]['fonts']> | undefined;
function loadFonts() {
  fontsPromise ??= Promise.all([
    font('@fontsource/limelight/files/limelight-latin-400-normal.woff'),
    font('@fontsource/josefin-sans/files/josefin-sans-latin-400-normal.woff'),
    font('@fontsource/josefin-sans/files/josefin-sans-latin-600-normal.woff'),
  ]).then(([display, sans, sansBold]) => [
    { name: 'Limelight', data: display, weight: 400 as const, style: 'normal' as const },
    { name: 'Josefin Sans', data: sans, weight: 400 as const, style: 'normal' as const },
    { name: 'Josefin Sans', data: sansBold, weight: 600 as const, style: 'normal' as const },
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
  onyx: '#0b0a08',
  emerald: '#0d4a3a',
  emeraldDeep: '#06201a',
  gold: '#d6b46b',
  goldSoft: '#c09a52',
  champagne: '#f2e8d3',
  champagneSoft: '#d5c8ab',
};

/** Background art: glow, sunburst, double frame with notched corners, fans. */
function backdropSvg(): string {
  const p = palette;
  const notched = (i: number, n: number) =>
    poly([
      [i + n, i],
      [1200 - i - n, i],
      [1200 - i - n, i + n],
      [1200 - i, i + n],
      [1200 - i, 630 - i - n],
      [1200 - i - n, 630 - i - n],
      [1200 - i - n, 630 - i],
      [i + n, 630 - i],
      [i + n, 630 - i - n],
      [i, 630 - i - n],
      [i, i + n],
      [i + n, i + n],
    ]);
  const corners = [
    [34, 34],
    [1166, 34],
    [34, 596],
    [1166, 596],
  ]
    .map(([x, y]) => diamond(x, y, 12, 12))
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <defs><radialGradient id="g" cx="0.5" cy="1" r="0.75"><stop offset="0" stop-color="${p.emerald}"/><stop offset="1" stop-color="${p.onyx}"/></radialGradient></defs>
    <rect width="1200" height="630" fill="url(#g)"/>
    <path fill="${p.gold}" fill-opacity="0.1" d="${sunburst(600, 630, 120, 700, 48, -90, 90, 0.36, 0.72)}"/>
    <path fill="none" stroke="${p.goldSoft}" stroke-opacity="0.55" stroke-width="1.5" d="${arc(600, 630, 120, -90, 90)}${arc(600, 630, 196, -90, 90)}${rays(600, 630, 120, 196, 25, -84, 84)}"/>
    <path fill="none" stroke="${p.gold}" stroke-width="2" d="${notched(22, 24)}"/>
    <path fill="none" stroke="${p.gold}" stroke-width="1" d="${notched(34, 30)}"/>
    <path fill="${p.gold}" d="${corners}"/>
  </svg>`;
}

export interface OgCardOptions {
  /** Main headline (page title). */
  title: string;
  /** Small capitals above the headline, e.g. "The Spaces". */
  kicker?: string;
  /** Optional line below the headline. */
  subtitle?: string;
}

function ogCard({ title, kicker, subtitle }: OgCardOptions): Node {
  const p = palette;
  const titleSize = title.length > 60 ? 58 : title.length > 34 ? 70 : 88;
  const backdrop = `data:image/svg+xml;base64,${Buffer.from(backdropSvg()).toString('base64')}`;
  const divider = `data:image/svg+xml;base64,${Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="24" viewBox="0 0 300 24"><path fill="${p.gold}" d="${poly([[10, 12], [130, 11], [130, 13]])}${poly([[290, 12], [170, 11], [170, 13]])}${diamond(150, 12, 12, 18)}${diamond(136, 12, 6, 8)}${diamond(164, 12, 6, 8)}"/></svg>`,
  ).toString('base64')}`;

  return h(
    'div',
    { width: 1200, height: 630, display: 'flex', position: 'relative', background: p.onyx, color: p.champagne, fontFamily: 'Josefin Sans' },
    h('img', { style: { position: 'absolute', left: 0, top: 0, width: 1200, height: 630 }, src: backdrop, width: 1200, height: 630 }),
    h(
      'div',
      {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        flexGrow: 1,
        margin: '64px 120px 52px',
        textAlign: 'center',
        // Positioned, so it paints above the absolutely positioned backdrop.
        position: 'relative',
      },
      h(
        'div',
        { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexGrow: 1 },
        h(
          'div',
          { display: 'flex', fontSize: 22, fontWeight: 600, letterSpacing: 7, textTransform: 'uppercase', color: p.gold },
          kicker ?? `${site.descriptor} · Est. ${site.founded}`,
        ),
        h(
          'div',
          {
            display: 'flex',
            justifyContent: 'center',
            marginTop: 24,
            fontFamily: 'Limelight',
            fontSize: titleSize,
            lineHeight: 1.08,
            color: p.champagne,
            textAlign: 'center',
          },
          title,
        ),
        h('img', { style: { marginTop: 28 }, src: divider, width: 300, height: 24 }),
        ...(subtitle
          ? [
              h(
                'div',
                { display: 'flex', justifyContent: 'center', marginTop: 20, fontSize: 28, lineHeight: 1.35, color: p.champagneSoft, maxWidth: 860, textAlign: 'center' },
                subtitle,
              ),
            ]
          : []),
      ),
      h(
        'div',
        {
          display: 'flex',
          padding: '12px 30px 9px',
          background: p.onyx,
          border: `1px solid ${p.goldSoft}`,
          fontSize: 19,
          fontWeight: 600,
          letterSpacing: 6,
          textTransform: 'uppercase',
          color: p.gold,
        },
        `${site.name} · ${site.address.area}`,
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
