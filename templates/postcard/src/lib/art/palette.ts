/**
 * Reads the --art-* colour tokens from src/styles/tokens.css so that images
 * rendered outside the browser (the Open Graph cards) use exactly the same
 * palette as the site — including your colour preset.
 */

export type ArtPalette = Record<string, string>;

/** Collect --art-* tokens for a preset and colour mode from the tokens.css source. */
export function artPalette(css: string, preset: string, mode: 'light' | 'dark' = 'light'): ArtPalette {
  const source = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const blocks = [...source.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((m) => ({ selector: m[1].trim().replace(/"/g, "'"), body: m[2] }));
  const palette: ArtPalette = {};
  const apply = (selector: string) => {
    for (const block of blocks) {
      if (block.selector !== selector) continue;
      for (const m of block.body.matchAll(/--art-([\w-]+):\s*([^;]+);/g)) palette[m[1]] = m[2].trim();
    }
  };
  apply(':root');
  if (mode === 'dark') apply(":root[data-theme='dark']");
  if (preset) {
    apply(`:root[data-preset='${preset}']`);
    if (mode === 'dark') apply(`:root[data-preset='${preset}'][data-theme='dark']`);
  }
  return palette;
}

/**
 * A <style> body that maps the art classes (f-*, s-*) to concrete colours.
 * Pass the drawing's markup to include only the classes it actually uses.
 */
export function artStyle(palette: ArtPalette, markup?: string): string {
  const used = markup ? new Set([...markup.matchAll(/class="([fs])-([\w-]+)"/g)].map((m) => `${m[1]}-${m[2]}`)) : undefined;
  let css = '';
  for (const [name, value] of Object.entries(palette)) {
    if (!used || used.has(`f-${name}`)) css += `.f-${name}{fill:${value}}`;
    if (!used || used.has(`s-${name}`)) css += `.s-${name}{stroke:${value};fill:none;stroke-linecap:round;stroke-linejoin:round}`;
  }
  return css;
}

/** Read one of the semantic colour tokens (e.g. "color-band") for a preset in light mode. */
export function colorToken(css: string, preset: string, name: string): string | undefined {
  const source = css.replace(/\/\*[\s\S]*?\*\//g, '');
  let value: string | undefined;
  for (const m of source.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const selector = m[1].trim().replace(/"/g, "'");
    if (selector !== ':root' && selector !== `:root[data-preset='${preset}']`) continue;
    const found = new RegExp(`--${name}:\\s*([^;]+);`).exec(m[2]);
    if (found) value = found[1].trim();
  }
  return value;
}
