/** Social images for the gallery (Satori → SVG → Sharp → PNG). */
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import satori from 'satori';
import sharp from 'sharp';

const require = createRequire(path.join(process.cwd(), 'package.json'));
const load = async (spec: string) => {
  const b = await readFile(require.resolve(spec));
  return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer;
};
let fonts: Promise<Parameters<typeof satori>[1]['fonts']> | undefined;
const getFonts = () =>
  (fonts ??= Promise.all([
    load('@fontsource/archivo/files/archivo-latin-900-normal.woff'),
    load('@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff'),
    load('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff'),
  ]).then(([archivo, serif, mono]) => [
    { name: 'Archivo', data: archivo, weight: 900 as const, style: 'normal' as const },
    { name: 'Instrument Serif', data: serif, weight: 400 as const, style: 'italic' as const },
    { name: 'JetBrains Mono', data: mono, weight: 500 as const, style: 'normal' as const },
  ]));

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, ...children: (Node | string)[]): Node => ({
  type,
  props: { style, children: children.length === 1 ? children[0] : children },
});

export interface OgCard {
  title: string;
  kicker: string;
  subtitle?: string;
  accent?: string;
}

export async function renderOg({ title, kicker, subtitle, accent = '#ffd100' }: OgCard): Promise<ArrayBuffer> {
  const size = title.length > 24 ? 84 : title.length > 14 ? 112 : 150;
  const tree = h(
    'div',
    { width: 1200, height: 630, display: 'flex', background: '#0e0e0e', color: '#ece9e2' },
    h(
      'div',
      { display: 'flex', flexDirection: 'column', flexGrow: 1, margin: '48px 64px' },
      h(
        'div',
        { display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: 'JetBrains Mono', fontSize: 22, letterSpacing: 2, textTransform: 'uppercase', paddingBottom: 16, borderBottom: '3px solid #ece9e2' },
        h(
          'div',
          { display: 'flex', alignItems: 'center' },
          h('div', { display: 'flex', width: 30, height: 30, border: '4px solid #ece9e2', marginRight: 14, alignItems: 'center', justifyContent: 'center' }, h('div', { display: 'flex', width: 13, height: 13, background: '#ffd100' })),
          'Formwork',
        ),
        h('div', { display: 'flex', color: accent }, kicker),
      ),
      h(
        'div',
        { display: 'flex', flexDirection: 'column', justifyContent: 'center', flexGrow: 1 },
        h('div', { display: 'flex', fontFamily: 'Archivo', fontSize: size, lineHeight: 0.92, letterSpacing: -3, textTransform: 'uppercase' }, title),
        ...(subtitle ? [h('div', { display: 'flex', marginTop: 22, fontFamily: 'Instrument Serif', fontStyle: 'italic', fontSize: 48, color: '#ffd100' }, subtitle)] : []),
      ),
      h(
        'div',
        { display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#ffd100', color: '#0e0e0e', padding: '14px 20px', fontFamily: 'JetBrains Mono', fontSize: 22, textTransform: 'uppercase', letterSpacing: 1 },
        h('div', { display: 'flex' }, 'Free & open source · MIT License'),
        h('div', { display: 'flex' }, 'Astro 7 · Lighthouse 99–100'),
      ),
    ),
  );
  const svg = await satori(tree as unknown as Parameters<typeof satori>[0], { width: 1200, height: 630, fonts: await getFonts() });
  const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
  return png.buffer.slice(png.byteOffset, png.byteOffset + png.byteLength) as ArrayBuffer;
}
