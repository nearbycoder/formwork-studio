/**
 * Interior pieces for the room vignettes: the room shell, an arched window that
 * frames a little poster of the bay, beds, lamps, plants and tiled floors.
 * Drawn for the standard 600×400 vignette canvas.
 */
import { L, M, Q, archPath, circle, ellipse, line, n, path, poly, rect, shape, type Rng } from './kit.ts';
import { cottage, cypress, glint, lighthouse, rays, sailboat, sea, sky, stars, sun, waves } from './parts.ts';

export const VW = 600;
export const VH = 400;

/** Wall, skirting and floorboards. */
export function roomShell(floorY = 318, boards = true): string {
  let out = rect(0, 0, VW, floorY, 'f-room') + rect(0, floorY, VW, VH - floorY, 'f-floor') + rect(0, floorY - 9, VW, 9, 'f-room-shade');
  if (boards) {
    let d = '';
    for (let i = 1; i < 5; i++) {
      const y = floorY + ((VH - floorY) * i) / 5;
      d += `${M(0, y)}${L(VW, y)}`;
    }
    out += path(d, 's-floor2', 1.6);
  }
  return out;
}

export interface ViewOptions {
  sun?: boolean;
  lighthouse?: 'left' | 'right' | false;
  boat?: boolean;
  headland?: 'left' | 'right' | false;
}

/** A little landscape (sky, sun, sea, headland) filling a box — seen through windows and in frames. */
export function miniView(r: Rng, x: number, y: number, w: number, h: number, opts: ViewOptions = {}): string {
  const hz = y + h * 0.6;
  const { sun: showSun = true, lighthouse: lh = false, boat = true, headland = 'left' } = opts;
  let out = sky(w, hz, y, x) + stars(r, x, y + 4, x + w, hz - 20, Math.round(w / 14));
  if (showSun) out += rays(x + w * 0.62, hz, w * 1.2, 18) + sun(x + w * 0.62, hz, w * 0.16);
  out += sea(w, hz, y + h + 2, x);
  if (showSun) out += glint(r, x + w * 0.62, hz, y + h, w * 0.26);
  out += waves(r, x, x + w, hz + h * 0.06, y + h - 6, 6, Math.max(0.35, w / 520));
  if (headland) {
    const left = headland === 'left';
    const hx = left ? x - 4 : x + w + 4;
    const dir = left ? 1 : -1;
    out += path(shape([hx, y + h + 4, hx, hz - h * 0.08, hx + dir * w * 0.16, hz - h * 0.1, hx + dir * w * 0.3, hz - h * 0.02, hx + dir * w * 0.42, hz + h * 0.12, hx + dir * w * 0.36, y + h + 4]), 'f-cliff2');
    out += path(shape([hx, hz - h * 0.08, hx + dir * w * 0.16, hz - h * 0.1, hx + dir * w * 0.3, hz - h * 0.02, hx + dir * w * 0.2, hz + h * 0.04, hx, hz + h * 0.02]), 'f-cliff1');
    if (lh) out += lighthouse(hx + dir * w * 0.17, hz - h * 0.09, h * 0.36, true);
    else out += cypress(hx + dir * w * 0.14, hz - h * 0.09, h * 0.16, h * 0.035) + cottage(hx + dir * w * 0.2 - (left ? 0 : w * 0.08), hz - h * 0.06, w * 0.08, h * 0.06);
  }
  if (boat) out += sailboat(x + w * (headland === 'left' ? 0.82 : 0.3), hz + h * 0.14, Math.max(4, w * 0.035));
  return out;
}

/**
 * An arched window with a deep reveal, glazing bars and a sill, framing a mini
 * landscape. Needs a unique id for its clip path.
 */
export function archWindow(r: Rng, uid: string, x: number, y: number, w: number, h: number, opts: ViewOptions & { shutters?: boolean } = {}): string {
  const clip = `${uid}-win`;
  const t = Math.max(6, w * 0.045);
  let out = path(archPath(x - t * 2.2, y - t * 2.2, w + t * 4.4, h + t * 2.2), 'f-room-shade');
  out += `<clipPath id="${clip}"><path d="${archPath(x, y, w, h)}"/></clipPath>`;
  out += `<g clip-path="url(#${clip})">${miniView(r, x, y, w, h, opts)}</g>`;
  out += path(archPath(x, y, w, h), 's-wall', t);
  out += path(`${M(x + w / 2, y)}${L(x + w / 2, y + h)}${M(x, y + w / 2)}${L(x + w, y + w / 2)}`, 's-wall', t * 0.55);
  out += rect(x - t * 2.6, y + h, w + t * 5.2, t * 1.6, 'f-wall');
  out += rect(x - t * 2.6, y + h + t * 1.6, w + t * 5.2, t * 0.7, 'f-wall-shade');
  if (opts.shutters) {
    const sw = w * 0.32;
    for (const side of [-1, 1]) {
      const sx = side === -1 ? x - t * 2.4 - sw : x + w + t * 2.4;
      out += rect(sx, y + w * 0.3, sw, h - w * 0.3, 'f-fabric3', 2);
      let slats = '';
      for (let k = 1; k < 9; k++) {
        const sy = y + w * 0.3 + ((h - w * 0.3) * k) / 9;
        slats += `${M(sx + sw * 0.15, sy)}${L(sx + sw * 0.85, sy)}`;
      }
      out += path(slats, 's-ink', 1.2);
    }
  }
  return out;
}

/** A small framed poster: sun over the sea. */
export function framedPoster(r: Rng, uid: string, x: number, y: number, w: number, h: number): string {
  const clip = `${uid}-frame`;
  return (
    rect(x - 7, y - 7, w + 14, h + 14, 'f-wood', 2) +
    rect(x - 3, y - 3, w + 6, h + 6, 'f-linen') +
    `<clipPath id="${clip}"><rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"/></clipPath>` +
    `<g clip-path="url(#${clip})">${miniView(r, x, y, w, h, { boat: false, headland: 'right' })}</g>`
  );
}

/** Bed seen from the foot: arched upholstered headboard, pillows, striped blanket. */
export function bed(cx: number, floorY: number, w = 300, headboard = 'f-fabric3', blanket = 'f-fabric1'): string {
  const hw = w / 2;
  let out = path(archPath(cx - hw * 0.84, floorY - w * 0.66, hw * 1.68, w * 0.5), headboard);
  out += path(archPath(cx - hw * 0.7, floorY - w * 0.6, hw * 1.4, w * 0.42), 's-ink', 1.4);
  out += rect(cx - hw, floorY - w * 0.32, w, w * 0.14, 'f-linen', 6);
  out += rect(cx - hw * 0.8, floorY - w * 0.4, hw * 0.72, w * 0.12, 'f-linen', w * 0.04);
  out += rect(cx + hw * 0.08, floorY - w * 0.4, hw * 0.72, w * 0.12, 'f-linen', w * 0.04);
  out += path(`${M(cx - hw * 0.78, floorY - w * 0.3)}${L(cx - hw * 0.1, floorY - w * 0.3)}${M(cx + hw * 0.1, floorY - w * 0.3)}${L(cx + hw * 0.78, floorY - w * 0.3)}`, 's-room-shade', 2.5);
  out += rect(cx - hw * 1.03, floorY - w * 0.22, w * 1.03, w * 0.2, blanket, 6);
  out += rect(cx - hw * 1.03, floorY - w * 0.22, w * 1.03, w * 0.035, 'f-linen', 3);
  let stripes = '';
  for (let i = 0; i < 3; i++) stripes += rect(cx - hw * 1.03, floorY - w * 0.15 + i * w * 0.045, w * 1.03, w * 0.014, 'f-stripe2');
  out += stripes;
  out += rect(cx - hw * 1.03, floorY - w * 0.03, w * 1.03, w * 0.04, 'f-wood', 2);
  out += rect(cx - hw * 0.98, floorY - w * 0.01, w * 0.03, w * 0.02, 'f-ink') + rect(cx + hw * 0.92, floorY - w * 0.01, w * 0.03, w * 0.02, 'f-ink');
  return out;
}

/** Bedside table with a lamp (the lamp glows at night). */
export function bedside(x: number, floorY: number, s = 1, shade = 'f-fabric2'): string {
  const tw = 54 * s;
  const th = 56 * s;
  return (
    circle(x + tw / 2, floorY - th - 46 * s, 46 * s, 'f-glow') +
    rect(x, floorY - th, tw, th, 'f-wood', 3) +
    rect(x + 6 * s, floorY - th + 10 * s, tw - 12 * s, 3 * s, 'f-ink') +
    rect(x + tw / 2 - 4 * s, floorY - th - 30 * s, 8 * s, 30 * s, 'f-ink') +
    poly([x + tw / 2 - 22 * s, floorY - th - 30 * s, x + tw / 2 + 22 * s, floorY - th - 30 * s, x + tw / 2 + 14 * s, floorY - th - 62 * s, x + tw / 2 - 14 * s, floorY - th - 62 * s], shade)
  );
}

/** Potted plant: a terracotta pot with broad, lens-shaped leaves. */
export function plant(x: number, floorY: number, h = 120, pot = 'f-cliff1'): string {
  const pw = h * 0.42;
  let leaves = '';
  const angles = [-150, -128, -104, -82, -60, -36];
  angles.forEach((a, i) => {
    const rad = (a * Math.PI) / 180;
    const len = h * (0.55 + (i % 2) * 0.18);
    const bx = x;
    const by = floorY - pw * 0.9;
    const tx = bx + Math.cos(rad) * len;
    const ty = by + Math.sin(rad) * len;
    const mx = (bx + tx) / 2;
    const my = (by + ty) / 2;
    const ox = -Math.sin(rad) * len * 0.22;
    const oy = Math.cos(rad) * len * 0.22;
    leaves += path(`${M(bx, by)}${Q(mx + ox, my + oy, tx, ty)}${Q(mx - ox, my - oy, bx, by)}Z`, i % 2 ? 'f-leaf2' : 'f-leaf1');
  });
  return leaves + poly([x - pw / 2, floorY - pw * 0.95, x + pw / 2, floorY - pw * 0.95, x + pw * 0.36, floorY, x - pw * 0.36, floorY], pot) + rect(x - pw * 0.56, floorY - pw * 0.98, pw * 1.12, pw * 0.18, 'f-cliff2', 2);
}

/** Striped rug seen in perspective. */
export function rug(cx: number, y: number, w: number, h: number): string {
  let out = ellipse(cx, y, w / 2, h / 2, 'f-fabric2');
  out += ellipse(cx, y, w * 0.38, h * 0.36, 'f-stripe2');
  out += ellipse(cx, y, w * 0.24, h * 0.22, 'f-fabric1');
  return out;
}

/** Checkerboard tile pattern definition (call once per SVG, then fill="url(#id)"). */
export function checkerDef(id: string, size = 24, a = 'f-tile1', b = 'f-tile2'): string {
  const s = size / 2;
  return `<pattern id="${id}" width="${size}" height="${size}" patternUnits="userSpaceOnUse"><rect width="${size}" height="${size}" class="${a}"/><rect width="${s}" height="${s}" class="${b}"/><rect x="${s}" y="${s}" width="${s}" height="${s}" class="${b}"/></pattern>`;
}

export const patternRect = (id: string, x: number, y: number, w: number, h: number): string =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="url(#${id})"/>`;

/** Wine glass / coupe on a stem. */
export function glass(x: number, y: number, s = 1, drink = 'f-fabric1'): string {
  return (
    path(`${M(x - 11 * s, y - 34 * s)}${Q(x, y - 16 * s, x + 11 * s, y - 34 * s)}Z`, drink) +
    path(`${M(x - 11 * s, y - 34 * s)}${Q(x, y - 12 * s, x + 11 * s, y - 34 * s)}${M(x, y - 23 * s)}${L(x, y)}${M(x - 7 * s, y)}${L(x + 7 * s, y)}`, 's-ink', 1.6 * s)
  );
}

/** A bottle silhouette. */
export function bottle(x: number, y: number, h: number, cls: string, kind: 'wine' | 'round' | 'tall' = 'wine'): string {
  const w = kind === 'round' ? h * 0.42 : kind === 'tall' ? h * 0.22 : h * 0.28;
  const neck = h * (kind === 'round' ? 0.3 : 0.38);
  const body =
    kind === 'round'
      ? `${M(x - w * 0.18, y - h)}${L(x + w * 0.18, y - h)}${L(x + w * 0.18, y - h + neck)}${Q(x + w / 2, y - h + neck, x + w / 2, y - h * 0.3)}${L(x + w / 2, y)}${L(x - w / 2, y)}${L(x - w / 2, y - h * 0.3)}${Q(x - w / 2, y - h + neck, x - w * 0.18, y - h + neck)}Z`
      : `${M(x - w * 0.16, y - h)}${L(x + w * 0.16, y - h)}${L(x + w * 0.16, y - h + neck)}${Q(x + w / 2, y - h + neck * 1.15, x + w / 2, y - h + neck * 1.5)}${L(x + w / 2, y)}${L(x - w / 2, y)}${L(x - w / 2, y - h + neck * 1.5)}${Q(x - w / 2, y - h + neck * 1.15, x - w * 0.16, y - h + neck)}Z`;
  return path(body, cls) + rect(x - w / 2, y - h * 0.42, w, h * 0.2, 'f-linen');
}

/** Hanging string of festoon lights between two points. */
export function festoon(x1: number, y1: number, x2: number, y2: number, sag: number, bulbs = 9): string {
  const cx = (x1 + x2) / 2;
  const cy = Math.max(y1, y2) + sag;
  let out = path(`${M(x1, y1)}${Q(cx, cy, x2, y2)}`, 's-ink', 1.6);
  for (let i = 1; i < bulbs; i++) {
    const t = i / bulbs;
    const bx = (1 - t) ** 2 * x1 + 2 * (1 - t) * t * cx + t ** 2 * x2;
    const by = (1 - t) ** 2 * y1 + 2 * (1 - t) * t * cy + t ** 2 * y2;
    out += circle(bx, by + 6, 10, 'f-glow') + ellipse(bx, by + 6, 3.6, 5, 'f-lamp') + line(bx, by, bx, by + 2, 's-ink', 1.4);
  }
  return out;
}

export { n };
