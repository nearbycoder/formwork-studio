/**
 * Open Graph image renderer.
 *
 * Every page gets a 1200×630 social card generated at build time with Satori
 * (layout → SVG) and Sharp (SVG → PNG). Edit `ogCard()` below to change the
 * design; colours come from the same palette as tokens.css.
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
    font('@fontsource/newsreader/files/newsreader-latin-500-normal.woff'),
    font('@fontsource/newsreader/files/newsreader-latin-500-italic.woff'),
    font('@fontsource/schibsted-grotesk/files/schibsted-grotesk-latin-600-normal.woff'),
  ]).then(([serif, serifItalic, sans]) => [
    { name: 'Newsreader', data: serif, weight: 500 as const, style: 'normal' as const },
    { name: 'Newsreader', data: serifItalic, weight: 500 as const, style: 'italic' as const },
    { name: 'Schibsted Grotesk', data: sans, weight: 600 as const, style: 'normal' as const },
  ]);
  return fontsPromise;
}

/** Minimal hyperscript helper so we don't need React for Satori. */
type Node = { type: string; props: Record<string, unknown> };
function h(type: string, style: Record<string, unknown>, ...children: (Node | string)[]): Node {
  return { type, props: { style, children: children.length === 1 ? children[0] : children } };
}

const palette = {
  paper: '#f4efe6',
  ink: '#191512',
  muted: '#61574b',
  accent: '#7b1e22',
  rule: '#191512',
};

export interface OgCardOptions {
  /** Main headline (page title). */
  title: string;
  /** Small label above the headline, e.g. "Insights" or "Practice". */
  kicker?: string;
  /** Optional line below the headline, e.g. author or summary. */
  subtitle?: string;
}

function ogCard({ title, kicker, subtitle }: OgCardOptions): Node {
  const titleSize = title.length > 70 ? 60 : title.length > 40 ? 72 : 88;
  return h(
    'div',
    {
      width: 1200,
      height: 630,
      display: 'flex',
      background: palette.paper,
      color: palette.ink,
      fontFamily: 'Newsreader',
    },
    h(
    'div',
    {
      display: 'flex',
      flexDirection: 'column',
      flexGrow: 1,
      margin: '56px 72px',
    },
    // Masthead line
    h(
      'div',
      {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontFamily: 'Schibsted Grotesk',
        fontSize: 20,
        letterSpacing: 3,
        textTransform: 'uppercase',
        color: palette.muted,
        paddingBottom: 14,
        borderBottom: `1px solid ${palette.rule}`,
      },
      h('div', { display: 'flex' }, site.legalName),
      h('div', { display: 'flex', color: palette.accent }, kicker ? `§ ${kicker}` : `Est. ${site.founded}`),
    ),
    h('div', { display: 'flex', height: 5, borderBottom: `1px solid ${palette.rule}` }),
    // Headline
    h(
      'div',
      {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        flexGrow: 1,
        paddingTop: 24,
      },
      h(
        'div',
        { display: 'flex', fontSize: titleSize, lineHeight: 1.04, letterSpacing: -1.5, fontWeight: 500 },
        title,
      ),
      ...(subtitle
        ? [
            h(
              'div',
              {
                display: 'flex',
                marginTop: 24,
                fontSize: 30,
                fontStyle: 'italic',
                color: palette.muted,
                lineHeight: 1.3,
              },
              subtitle,
            ),
          ]
        : []),
    ),
    // Footer
    h(
      'div',
      {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTop: `3px solid ${palette.rule}`,
        paddingTop: 16,
        fontFamily: 'Schibsted Grotesk',
        fontSize: 20,
        color: palette.muted,
      },
      h('div', { display: 'flex', fontFamily: 'Newsreader', fontStyle: 'italic', fontSize: 30, color: palette.ink }, site.name),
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
