/**
 * Gilded's art deco ornaments — the fans, sunbursts, columns and dividers that
 * structure every page. Each returns a viewBox and SVG markup whose shapes use
 * two classes: `o-line` (stroked) and `o-fill` (filled). The <Ornament>
 * component colours them from the theme tokens and can add a gentle shimmer.
 */
import { arc, circle, diamond, fan, poly, r2, rays, rect, sunburst } from './geometry';

export interface OrnamentArt {
  viewBox: [number, number];
  markup: string;
}

const line = (d: string) => `<path class="o-line" d="${d}"/>`;
const fill = (d: string) => `<path class="o-fill" d="${d}"/>`;
const soft = (d: string) => `<path class="o-soft" d="${d}"/>`;

/** Centred section divider: tapered rules, diamonds and a small fan. */
function divider(): OrnamentArt {
  const w = 360;
  const cy = 22;
  const taper = (x0: number, x1: number) => poly([[x0, cy], [x1, cy - 1.4], [x1, cy + 1.4]]);
  return {
    viewBox: [w, 34],
    markup:
      fill(
        taper(6, 150) +
          taper(354, 210) +
          diamond(180, cy, 13, 20) +
          diamond(160, cy, 7, 10) +
          diamond(200, cy, 7, 10) +
          rect(2, cy - 2, 4, 4) +
          rect(354, cy - 2, 4, 4),
      ) + line(arc(180, cy - 4, 14, -64, 64) + rays(180, cy - 4, 6, 14, 5, -48, 48) + `M96 ${cy - 6}H142M218 ${cy - 6}H264M96 ${cy + 6}H142M218 ${cy + 6}H264`),
  };
}

/** A pleated half-fan, like a keystone above a doorway. */
function keystone(): OrnamentArt {
  return {
    viewBox: [160, 84],
    markup:
      fill(`M50 80A30 30 0 0 1 110 80Z` + diamond(80, 6, 8, 12)) +
      line(fan(80, 80, 72, 13, -90, 90, 0.42) + arc(80, 80, 58, -90, 90)) +
      fill(rect(0, 79, 160, 2)),
  };
}

/** The hero's rising sun: alternating rays and concentric arcs from the bottom centre. */
function sunrise(): OrnamentArt {
  const cx = 700;
  const cy = 700;
  return {
    viewBox: [1400, 700],
    markup:
      soft(sunburst(cx, cy, 150, 690, 56, -90, 90, 0.34, 0.72)) +
      line(arc(cx, cy, 150, -90, 90) + arc(cx, cy, 236, -90, 90) + arc(cx, cy, 246, -90, 90)) +
      line(rays(cx, cy, 150, 236, 29, -84, 84)),
  };
}

/** A fluted column with a stepped capital and base. */
function column(): OrnamentArt {
  const w = 72;
  const h = 560;
  let flutes = '';
  for (let x = 18; x <= 54; x += 9) flutes += `M${x} 74V${h - 58}`;
  return {
    viewBox: [w, h],
    markup:
      fill(rect(0, 50, w, 6) + rect(6, 40, w - 12, 6) + rect(14, 30, w - 28, 6) + diamond(36, 12, 12, 18)) +
      line(arc(36, 30, 20, -90, 90) + rays(36, 30, 6, 20, 5, -60, 60)) +
      line(rect(12, 62, w - 24, h - 128) + flutes) +
      fill(rect(6, h - 66, w - 12, 6) + rect(0, h - 56, w, 8) + rect(4, h - 44, w - 8, 6)) +
      line(`M8 ${h - 30}H${w - 8}M0 ${h - 22}H${w}`),
  };
}

/** The header crest: a stepped octagon with a crowning fan. */
function crest(): OrnamentArt {
  const o = (inset: number) => {
    const a = 8 + inset;
    const b = 112 - inset;
    const s = 22;
    return poly([
      [a + s, a + 16],
      [60, a + 4],
      [b - s, a + 16],
      [b, a + s + 16],
      [b, b - s],
      [b - s, b],
      [a + s, b],
      [a, b - s],
      [a, a + s + 16],
    ]);
  };
  return {
    viewBox: [120, 120],
    markup:
      line(o(0) + o(5)) +
      fill(diamond(60, 112, 8, 10) + diamond(8, 74, 6, 8) + diamond(112, 74, 6, 8)) +
      line(rays(60, 22, 8, 16, 5, -60, 60)),
  };
}

/** A small sunburst medallion (used for list bullets and stat medallions). */
function medallion(): OrnamentArt {
  return {
    viewBox: [100, 100],
    markup: soft(sunburst(50, 50, 30, 50, 32, -180, 180, 0.5, 0.75)) + line(circle(50, 50, 28) + circle(50, 50, 24)),
  };
}

/** A band of chevrons (repeats horizontally). */
function chevrons(): OrnamentArt {
  let d = '';
  for (let x = 0; x < 240; x += 24) d += `M${x} 18l12-12l12 12`;
  return { viewBox: [240, 24], markup: line(d + 'M0 22H240') };
}

/** A pair of interlocking rings for the wedding event type. */
function rings(): OrnamentArt {
  return {
    viewBox: [120, 80],
    markup: line(circle(46, 44, 26) + circle(74, 44, 26) + circle(46, 44, 21) + circle(74, 44, 21)) + fill(diamond(46, 12, 10, 12)),
  };
}

/** A stepped tower for corporate events. */
function tower(): OrnamentArt {
  const d = poly([
    [34, 78],
    [34, 40],
    [42, 40],
    [42, 28],
    [50, 28],
    [50, 16],
    [70, 16],
    [70, 28],
    [78, 28],
    [78, 40],
    [86, 40],
    [86, 78],
  ]);
  return { viewBox: [120, 80], markup: line(d + 'M60 16V2M46 78V48M60 78V40M74 78V48') + fill(diamond(60, 6, 6, 10)) };
}

/** A champagne coupe with bubbles for celebrations. */
function coupe(): OrnamentArt {
  return {
    viewBox: [120, 80],
    markup:
      line('M34 26Q60 54 86 26ZM60 46V72M46 76H74') +
      fill('M40 30Q60 48 80 30Z' + circle(56, 16, 2.4) + circle(64, 8, 1.8) + circle(60, 2, 1.4)),
  };
}

export const ornaments = { divider, keystone, sunrise, column, crest, medallion, chevrons, rings, tower, coupe } as const;
export type OrnamentName = keyof typeof ornaments;

export function ornament(name: OrnamentName): OrnamentArt {
  return ornaments[name]();
}

/** Re-exported for components that draw their own frames. */
export { r2 };
