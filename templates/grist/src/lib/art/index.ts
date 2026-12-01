/**
 * Public entry point for the generated artwork.
 *
 *   drawMotif('hops')            → inner SVG markup for a 200 × 200 engraving
 *   renderLabel({...})           → a complete drink label (see label.ts)
 *   standaloneSvg(markup, ...)   → a self-contained SVG file with fixed colours
 *                                  (used for Open Graph images)
 */
import { makeCtx, assemble, hash, VAR_STYLE, withPatterns } from './kit.ts';
import { drawers, motifs, type Motif } from './registry.ts';
import { renderLabel, type LabelSpec } from './label.ts';
import { drawScene, type Scene } from './scenes.ts';

export { motifs, type Motif } from './registry.ts';
export { renderLabel, labelColours, labelShapes, labelStocks, labelAccents, type LabelSpec, type LabelShape, type LabelStock, type LabelAccent } from './label.ts';
export { scenes, drawScene, type Scene } from './scenes.ts';

let counter = 0;

/**
 * Inner markup of an engraving drawn in a 200 × 200 box, for fixed-colour
 * rendering (Open Graph images): pair it with `standaloneSvg()`.
 */
export function drawMotif(motif: Motif, opts: { id?: string; weight?: number } = {}): string {
  const prefix = opts.id ?? `en${(++counter).toString(36)}`;
  return withPatterns(() => {
    const ctx = makeCtx(prefix, hash(motif));
    return assemble(ctx, drawers[motif](ctx), opts.weight ?? 1);
  });
}

export function isMotif(name: string): name is Motif {
  return (motifs as string[]).includes(name);
}

export interface ArtPalette {
  ink: string;
  paper: string;
  accent: string;
  tint: string;
  foil: string;
}

/** The class → colour map used when art is rendered outside the browser. */
export function paletteStyle(p: ArtPalette): string {
  return `.k{stroke:${p.ink}}.kf{fill:${p.ink}}.pf{fill:${p.paper}}.ps{stroke:${p.paper};fill:none}.af{fill:${p.accent}}.a{stroke:${p.accent};fill:none}.tf{fill:${p.tint}}.ff{fill:${p.foil}}.f{stroke:${p.foil};fill:none}`;
}

const SVG = 'xmlns="http://www.w3.org/2000/svg"';

/**
 * The SVG file for one engraving, referenced by pages as
 * <use href="/art/<motif>.svg#art">. Colours come from the page's theme.
 */
export function motifFile(motif: Motif): string {
  const ctx = makeCtx('a', hash(motif));
  return `<svg ${SVG} viewBox="0 0 200 200"><style>${VAR_STYLE}</style>${assemble(ctx, drawers[motif](ctx), 1, 'art')}</svg>`;
}

/** The SVG file for a wide scene, with optional lettering (set in the page's fonts). */
export function sceneFile(scene: Scene, lettering = ''): string {
  const { markup, viewBox } = drawScene(scene, { id: 's' });
  const letterStyle =
    '.sc-sign{fill:var(--art-ink,#241c14);font-family:var(--font-display,Georgia,serif)}.sc-caps{fill:var(--art-ink,#241c14);font-family:var(--font-text,Georgia,serif);font-weight:700}.sc-strong{font-family:var(--font-display,Georgia,serif);font-weight:400}.sc-italic{fill:var(--art-ink,#241c14);font-family:var(--font-text,Georgia,serif);font-style:italic;font-weight:600}';
  return `<svg ${SVG} viewBox="${viewBox}"><style>${VAR_STYLE}${letterStyle}</style>${markup.replace('<g fill="none"', '<g id="art" fill="none"').replace(/<\/g>$/, `${lettering}</g>`)}</svg>`;
}

/**
 * The SVG file for a drink's label. Its colours are printed into the file;
 * only the lettering uses the page's fonts (via --font-display / --font-text).
 */
export function labelFile(spec: LabelSpec): string {
  const r = renderLabel(spec, { id: 'l', fonts: { display: 'var(--font-display, Georgia, serif)', text: 'var(--font-text, Georgia, serif)' } });
  return `<svg ${SVG} viewBox="${r.viewBox}"><style>${VAR_STYLE}</style><g id="label">${r.markup}</g></svg>`;
}

/** Wrap markup in a self-contained SVG document with fixed colours. */
export function standaloneSvg(markup: string, viewBox: string, palette: ArtPalette, width?: number, height?: number): string {
  const size = width && height ? ` width="${width}" height="${height}"` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}"${size}><style>${paletteStyle(palette)}</style>${markup}</svg>`;
}
