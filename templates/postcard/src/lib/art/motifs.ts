/**
 * Travel ephemera: perforated stamps, postmarks, vintage hotel luggage labels
 * and the logo emblem. Like the scenes, they are coloured through art.css.
 */
import { A, L, M, Q, circle, n, path, rect, rng, archPath } from './kit.ts';
import { miniView } from './interior.ts';
import { rays, sun } from './parts.ts';

/** Outline of a rectangle with semicircular perforations along every edge. */
export function perforatedRect(x: number, y: number, w: number, h: number, r = 5, pitch = 14): string {
  const nx = Math.max(2, Math.round(w / pitch));
  const ny = Math.max(2, Math.round(h / pitch));
  const px = w / nx;
  const py = h / ny;
  let d = M(x, y);
  for (let i = 0; i < nx; i++) {
    const cx = x + (i + 0.5) * px;
    d += `${L(cx - r, y)}${A(r, r, cx + r, y, 0)}`;
  }
  d += L(x + w, y);
  for (let j = 0; j < ny; j++) {
    const cy = y + (j + 0.5) * py;
    d += `${L(x + w, cy - r)}${A(r, r, x + w, cy + r, 0)}`;
  }
  d += L(x + w, y + h);
  for (let i = nx - 1; i >= 0; i--) {
    const cx = x + (i + 0.5) * px;
    d += `${L(cx + r, y + h)}${A(r, r, cx - r, y + h, 0)}`;
  }
  d += L(x, y + h);
  for (let j = ny - 1; j >= 0; j--) {
    const cy = y + (j + 0.5) * py;
    d += `${L(x, cy + r)}${A(r, r, x, cy - r, 0)}`;
  }
  return `${d}Z`;
}

/** A postage stamp (132×160) with a tiny poster of the bay. */
export function stampArt(uid = 'stamp', seed = 'stamp'): string {
  const w = 132;
  const h = 160;
  const clip = `${uid}-clip`;
  const ix = 13;
  const iy = 13;
  const iw = w - 26;
  const ih = h - 46;
  return (
    path(perforatedRect(2, 2, w - 4, h - 4, 4.5, 13), 'f-stripe2') +
    `<clipPath id="${clip}"><rect x="${ix}" y="${iy}" width="${iw}" height="${ih}"/></clipPath>` +
    `<g clip-path="url(#${clip})">${miniView(rng(seed), ix, iy, iw, ih, { lighthouse: 'left', headland: 'left', boat: true })}</g>` +
    rect(ix, iy + ih + 8, iw, 4, 'f-stripe') +
    rect(ix, iy + ih + 16, iw * 0.6, 4, 'f-fabric3')
  );
}

/** Postmark (150×120): two rings and wavy cancellation lines. Uses class "pm" for strokes. */
export function postmarkArt(): string {
  let waves = '';
  for (let i = 0; i < 4; i++) {
    const y = 34 + i * 17;
    let d = M(84, y);
    for (let x = 84; x < 148; x += 16) d += Q(x + 4, y - 6, x + 8, y) + Q(x + 12, y + 6, x + 16, y);
    waves += d;
  }
  return `<circle cx="56" cy="60" r="44" class="pm"/><circle cx="56" cy="60" r="34" class="pm"/><path d="${waves}" class="pm"/>`;
}

export type LabelShape = 'oval' | 'round' | 'shield' | 'diamond';

/** Box size of each luggage-label shape. */
export const LABEL_BOX: Record<LabelShape, [number, number]> = {
  oval: [260, 180],
  round: [220, 220],
  shield: [200, 230],
  diamond: [240, 240],
};

/** Outer outline of a label shape inside its box, inset by `i`. */
function labelOutline(shape: LabelShape, i = 0): string {
  const [w, h] = LABEL_BOX[shape];
  if (shape === 'oval') return `${M(w / 2, i)}${A(w / 2 - i, h / 2 - i, w / 2, h - i, 1)}${A(w / 2 - i, h / 2 - i, w / 2, i, 1)}Z`;
  if (shape === 'round') return `${M(w / 2, i)}${A(w / 2 - i, h / 2 - i, w / 2, h - i, 1)}${A(w / 2 - i, h / 2 - i, w / 2, i, 1)}Z`;
  if (shape === 'diamond') {
    const k = i * 1.42;
    return `${M(w / 2, k)}${L(w - k, h / 2)}${L(w / 2, h - k)}${L(k, h / 2)}Z`;
  }
  // shield: flat top with notched corners, pointed bottom
  return `${M(i + 18, i)}${L(w - i - 18, i)}${L(w - i, i + 18)}${L(w - i, h * 0.56)}${Q(w - i, h * 0.84, w / 2, h - i)}${Q(i, h * 0.84, i, h * 0.56)}${L(i, i + 18)}Z`;
}

/**
 * A vintage hotel luggage label. The centre is a pale panel where the page
 * places the offer's headline as real text. `uid` keeps the text-path ids unique.
 */
export function luggageLabel(shape: LabelShape, tone: 'coral' | 'teal' | 'sun', uid: string, topText: string, bottomText: string): string {
  const [w, h] = LABEL_BOX[shape];
  const fill = tone === 'coral' ? 'f-stripe' : tone === 'teal' ? 'f-fabric3' : 'f-fabric2';
  const cx = w / 2;
  const cy = h / 2;
  let out = path(labelOutline(shape), fill);
  out += path(labelOutline(shape, 7), 's-stripe2', 2.5);
  // sunburst behind the centre panel
  out += `<g opacity="0.35">${rays(cx, cy, Math.max(w, h), 28, 0, 360, 'f-stripe2')}</g>`;
  // centre panel
  const pw = w * (shape === 'oval' ? 0.62 : 0.6);
  const ph = h * (shape === 'oval' ? 0.42 : shape === 'diamond' ? 0.3 : 0.36);
  const x0 = cx - pw / 2 + 4;
  const y0 = cy - ph / 2 + 4;
  out += rect(cx - pw / 2, cy - ph / 2, pw, ph, 'f-stripe2', 6) + path(`${M(x0, y0)}${L(x0 + pw - 8, y0)}${L(x0 + pw - 8, y0 + ph - 8)}${L(x0, y0 + ph - 8)}Z`, 's-ink', 1.2);
  // curved text above and below the panel
  const rx = w / 2 - 22;
  const ry = h / 2 - 22;
  const top = `${uid}-t`;
  const bottom = `${uid}-b`;
  out += `<path id="${top}" d="${M(cx - rx, cy)}${A(rx, ry, cx + rx, cy, 1)}" fill="none"/>`;
  out += `<path id="${bottom}" d="${M(cx - rx + 8, cy + 6)}${A(rx - 8, ry - 8, cx + rx - 8, cy + 6, 0)}" fill="none"/>`;
  out += `<text class="label-text"><textPath href="#${top}" startOffset="50%" text-anchor="middle">${escapeXml(topText)}</textPath></text>`;
  out += `<text class="label-text label-text-bottom"><textPath href="#${bottom}" startOffset="50%" text-anchor="middle" dominant-baseline="hanging">${escapeXml(bottomText)}</textPath></text>`;
  // little stars either side
  out += circle(cx - rx + 6, cy, 3.5, 'f-stripe2') + circle(cx + rx - 6, cy, 3.5, 'f-stripe2');
  return out;
}

const escapeXml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** The logo emblem (64×64): the sun rising over the waves inside a ring. */
export function emblem(uid = 'emblem'): string {
  const clip = `${uid}-clip`;
  let waves = '';
  for (let i = 0; i < 3; i++) {
    const y = 40 + i * 7;
    let d = M(6, y);
    for (let x = 6; x < 60; x += 10) d += Q(x + 2.5, y - 3, x + 5, y) + Q(x + 7.5, y + 3, x + 10, y);
    waves += d;
  }
  return (
    circle(32, 32, 31, 'f-stripe') +
    `<clipPath id="${clip}"><circle cx="32" cy="32" r="25"/></clipPath>` +
    `<g clip-path="url(#${clip})">${rect(0, 0, 64, 64, 'f-stripe2')}${rays(32, 40, 60, 16, 180, 360, 'f-fabric2')}${sun(32, 40, 13)}${rect(0, 40, 64, 30, 'f-fabric3')}<path d="${waves}" class="s-stripe2" stroke-width="2"/></g>`
  );
}

/** A small arched window (for decorative frames). */
export const arch = (x: number, y: number, w: number, h: number, cls: string): string => path(archPath(x, y, w, h), cls);

export { n };
