/**
 * Floor-plan generator.
 *
 * Draws an original, to-scale floor plan for each space from the `plan` block
 * in its Markdown frontmatter: room size in feet, the room's character
 * (hall, garden, glasshouse, open court), a seating layout (banquet rounds,
 * ceremony rows, cocktail high-tops or a boardroom table) and features such as
 * a stage, bar, dance floor, fireplace, fountain, doors and windows.
 *
 * The output is SVG markup using `fp-*` classes that src/components/FloorPlan.astro
 * colours from the theme tokens. North is up; sides are named top/right/bottom/left.
 */
import { arc, circle, diamond, poly, r2, rect, sunburst } from './geometry';

export const sides = ['top', 'right', 'bottom', 'left'] as const;
export type Side = (typeof sides)[number];
export const planShapes = ['hall', 'garden', 'glasshouse', 'court'] as const;
export const planLayouts = ['banquet', 'ceremony', 'cocktail', 'boardroom'] as const;

export interface PlanSpec {
  /** Room width (west–east) in feet. */
  width: number;
  /** Room depth (north–south) in feet. */
  depth: number;
  shape: (typeof planShapes)[number];
  layout: (typeof planLayouts)[number];
  /** Round or high-top tables to draw (banquet and cocktail layouts). */
  tables: number;
  seatsPerTable: number;
  /** Chairs to draw for ceremony and boardroom layouts. */
  seats: number;
  stage?: Side;
  /** For ceremonies: where the arch or altar stands. */
  altar?: Side;
  bar?: Side;
  fireplace?: Side;
  danceFloor: boolean;
  fountain: boolean;
  piano: boolean;
  columns: boolean;
  entrances: Side[];
  windows: Side[];
}

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

const compass: Record<Side, string> = { top: 'north', right: 'east', bottom: 'south', left: 'west' };

const CANVAS_W = 1000;
const MARGIN_X = 70;
const MARGIN_TOP = 70;
const MARGIN_BOTTOM = 132;
const MAX_DRAW_H = 560;

export interface PlanDrawing {
  viewBox: [number, number];
  markup: string;
  /** Plain-language list of what the plan shows (rendered as the legend). */
  legend: string[];
}

export function drawPlan(spec: PlanSpec, id: string): PlanDrawing {
  const { width: W, depth: D } = spec;
  const s = Math.min((CANVAS_W - MARGIN_X * 2) / W, MAX_DRAW_H / D);
  const rw = W * s;
  const rd = D * s;
  const ox = (CANVAS_W - rw) / 2;
  const oy = MARGIN_TOP;
  const canvasH = r2(rd + MARGIN_TOP + MARGIN_BOTTOM);
  const X = (fx: number) => r2(ox + fx * s);
  const Y = (fy: number) => r2(oy + fy * s);
  const L = (f: number) => r2(f * s);
  const R = (b: Box) => rect(X(b.x), Y(b.y), L(b.w), L(b.h));

  const legend: string[] = [];
  const zones: Box[] = [];
  const out = {
    floor: '',
    wall: '',
    gap: '',
    glass: '',
    hair: '',
    line: '',
    gold: '',
    goldLine: '',
    zone: '',
    seat: '',
    table: '',
    parquet: '',
    hedge: '',
    walk: '',
    labels: [] as string[],
  };
  const label = (text: string, fx: number, fy: number, rotate = 0, cls = 'fp-label', dx = 0, dy = 0) => {
    const x = r2(X(fx) + dx);
    const y = r2(Y(fy) + dy);
    out.labels.push(
      `<text class="${cls}" x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central"${rotate ? ` transform="rotate(${rotate} ${x} ${y})"` : ''}>${text}</text>`,
    );
  };

  // Helpers to place a box against a wall, centred along it.
  const along = (side: Side) => (side === 'top' || side === 'bottom' ? W : D);
  const against = (side: Side, length: number, thick: number, offset = 0): Box => {
    switch (side) {
      case 'top':
        return { x: (W - length) / 2, y: offset, w: length, h: thick };
      case 'bottom':
        return { x: (W - length) / 2, y: D - offset - thick, w: length, h: thick };
      case 'left':
        return { x: offset, y: (D - length) / 2, w: thick, h: length };
      case 'right':
        return { x: W - offset - thick, y: (D - length) / 2, w: thick, h: length };
    }
  };
  const grow = (b: Box, by: number): Box => ({ x: b.x - by, y: b.y - by, w: b.w + by * 2, h: b.h + by * 2 });
  const centreOf = (b: Box): [number, number] => [b.x + b.w / 2, b.y + b.h / 2];
  const rot = (side: Side) => (side === 'left' ? -90 : side === 'right' ? 90 : 0);

  // ---- Shell ---------------------------------------------------------------
  const t = spec.shape === 'garden' ? 1.8 : spec.shape === 'glasshouse' ? 0.7 : spec.shape === 'court' ? 0 : 1.1;
  out.floor += rect(X(0), Y(0), L(W), L(D));
  if (spec.shape === 'court') {
    // Open terrace: a balustrade of small balusters on a dashed rail.
    let balusters = '';
    for (let fx = 2; fx < W - 1; fx += 3) balusters += circle(X(fx), Y(0), L(0.42)) + circle(X(fx), Y(D), L(0.42));
    for (let fy = 2; fy < D - 1; fy += 3) balusters += circle(X(0), Y(fy), L(0.42)) + circle(X(W), Y(fy), L(0.42));
    out.gold += balusters;
    out.line += rect(X(0), Y(0), L(W), L(D));
  } else {
    out.wall += rect(X(-t), Y(-t), L(W + t * 2), L(D + t * 2)) + rect(X(0), Y(0), L(W), L(D));
  }
  if (spec.shape === 'glasshouse') {
    // Glazing bars across the thin glass walls.
    for (let fx = 3; fx < W; fx += 3) out.hair += `M${X(fx)} ${Y(-t)}V${Y(0)}M${X(fx)} ${Y(D)}V${Y(D + t)}`;
    for (let fy = 3; fy < D; fy += 3) out.hair += `M${X(-t)} ${Y(fy)}H${X(0)}M${X(W)} ${Y(fy)}H${X(W + t)}`;
  }

  // Windows: glazed openings along a wall, evenly spaced.
  for (const side of spec.windows) {
    if (spec.shape === 'court' || spec.shape === 'glasshouse') continue;
    const len = along(side);
    const count = Math.max(2, Math.floor(len / 14));
    const pitch = len / count;
    for (let i = 0; i < count; i++) {
      const c = pitch * (i + 0.5);
      const ww = Math.min(6, pitch * 0.5);
      const b: Box =
        side === 'top'
          ? { x: c - ww / 2, y: -t, w: ww, h: t }
          : side === 'bottom'
            ? { x: c - ww / 2, y: D, w: ww, h: t }
            : side === 'left'
              ? { x: -t, y: c - ww / 2, w: t, h: ww }
              : { x: W, y: c - ww / 2, w: t, h: ww };
      out.glass += R(b);
      out.hair +=
        side === 'top' || side === 'bottom'
          ? `M${X(b.x)} ${Y(b.y + b.h / 2)}H${X(b.x + b.w)}`
          : `M${X(b.x + b.w / 2)} ${Y(b.y)}V${Y(b.y + b.h)}`;
    }
  }
  if (spec.windows.length) {
    legend.push(
      `${spec.shape === 'hall' ? 'Tall windows' : 'Glazing'} on the ${spec.windows.map((w) => compass[w]).join(' and ')} side${spec.windows.length > 1 ? 's' : ''}`,
    );
  }

  // Entrances: double doors with swing arcs, plus a clear zone in front.
  spec.entrances.forEach((side, i) => {
    const dw = 8;
    const len = along(side);
    const c = len / 2;
    const b: Box =
      side === 'top'
        ? { x: c - dw / 2, y: -t - 0.2, w: dw, h: t + 0.4 }
        : side === 'bottom'
          ? { x: c - dw / 2, y: D - 0.2, w: dw, h: t + 0.4 }
          : side === 'left'
            ? { x: -t - 0.2, y: c - dw / 2, w: t + 0.4, h: dw }
            : { x: W - 0.2, y: c - dw / 2, w: t + 0.4, h: dw };
    if (spec.shape !== 'court') out.gap += R(b);
    const hinge = dw / 2;
    if (side === 'bottom') {
      out.hair += `M${X(c - hinge)} ${Y(D)}V${Y(D - hinge)}M${X(c + hinge)} ${Y(D)}V${Y(D - hinge)}`;
      out.hair += arc(X(c - hinge), Y(D), L(hinge), 0, 90) + arc(X(c + hinge), Y(D), L(hinge), -90, 0);
      label(i === 0 ? 'ENTRANCE' : 'DOORS', c, D + t, 0, 'fp-label fp-label-out', 0, 20);
    } else if (side === 'top') {
      out.hair += `M${X(c - hinge)} ${Y(0)}V${Y(hinge)}M${X(c + hinge)} ${Y(0)}V${Y(hinge)}`;
      out.hair += arc(X(c - hinge), Y(0), L(hinge), 90, 180) + arc(X(c + hinge), Y(0), L(hinge), 180, 270);
      label(i === 0 ? 'ENTRANCE' : 'DOORS', c, -t, 0, 'fp-label fp-label-out', 0, -20);
    } else if (side === 'left') {
      out.hair += `M${X(0)} ${Y(c - hinge)}H${X(hinge)}M${X(0)} ${Y(c + hinge)}H${X(hinge)}`;
      out.hair += arc(X(0), Y(c - hinge), L(hinge), 90, 180) + arc(X(0), Y(c + hinge), L(hinge), 0, 90);
      label(i === 0 ? 'ENTRANCE' : 'DOORS', -t, c, -90, 'fp-label fp-label-out', -20, 0);
    } else {
      out.hair += `M${X(W)} ${Y(c - hinge)}H${X(W - hinge)}M${X(W)} ${Y(c + hinge)}H${X(W - hinge)}`;
      out.hair += arc(X(W), Y(c - hinge), L(hinge), 180, 270) + arc(X(W), Y(c + hinge), L(hinge), 270, 360);
      label(i === 0 ? 'ENTRANCE' : 'DOORS', W + t, c, 90, 'fp-label fp-label-out', 20, 0);
    }
    zones.push(grow(against(side, dw + 4, 8), 0));
  });
  legend.push(
    `${spec.entrances.length > 1 ? 'Entrances' : 'Main entrance'} on the ${spec.entrances.map((e) => compass[e]).join(' and ')} side${spec.entrances.length > 1 ? 's' : ''}`,
  );

  // Pilasters along the long walls.
  if (spec.columns && spec.shape === 'hall') {
    const horizontal = W >= D;
    const len = horizontal ? W : D;
    const count = Math.max(3, Math.floor(len / 16));
    const pitch = len / count;
    for (let i = 1; i < count; i++) {
      const c = pitch * i;
      const p = 1.6;
      if (horizontal) out.gold += rect(X(c - p / 2), Y(0), L(p), L(p * 0.8)) + rect(X(c - p / 2), Y(D - p * 0.8), L(p), L(p * 0.8));
      else out.gold += rect(X(0), Y(c - p / 2), L(p * 0.8), L(p)) + rect(X(W - p * 0.8), Y(c - p / 2), L(p * 0.8), L(p));
    }
    legend.push('Gilded pilasters along the long walls');
  }

  // Garden borders: clipped hedges inside the walls, trees in the corners.
  if (spec.shape === 'garden') {
    const inset = 2.2;
    const step = 2.4;
    let d = `M${X(inset)} ${Y(inset)}`;
    const scallopRun = (fx0: number, fy0: number, fx1: number, fy1: number) => {
      const len = Math.hypot(fx1 - fx0, fy1 - fy0);
      const n = Math.max(1, Math.round(len / step));
      const sx = (fx1 - fx0) / n;
      const sy = (fy1 - fy0) / n;
      let seg = `M${X(fx0)} ${Y(fy0)}`;
      for (let i = 0; i < n; i++) seg += `a${L(step / 2)} ${L(step / 2)} 0 0 1 ${L(sx)} ${L(sy)}`;
      return seg;
    };
    d = scallopRun(inset, inset, W - inset, inset) + scallopRun(W - inset, inset, W - inset, D - inset) + scallopRun(W - inset, D - inset, inset, D - inset) + scallopRun(inset, D - inset, inset, inset);
    out.hedge += d;
    for (const [cx, cy] of [
      [6, 6],
      [W - 6, 6],
      [6, D - 6],
      [W - 6, D - 6],
    ]) {
      out.zone += circle(X(cx), Y(cy), L(3.2));
      out.hair += circle(X(cx), Y(cy), L(3.2)) + circle(X(cx), Y(cy), L(1.4));
      zones.push({ x: cx - 4, y: cy - 4, w: 8, h: 8 });
    }
    // Rose beds along the east and west walls.
    for (const fx of [4, W - 8]) {
      const bed: Box = { x: fx, y: D * 0.28, w: 4, h: D * 0.44 };
      out.zone += R(bed);
      out.hair += R(bed);
      for (let fy = bed.y + 2; fy < bed.y + bed.h - 1; fy += 4) out.hair += diamond(X(fx + 2), Y(fy + 1), L(3), L(3));
      zones.push(grow(bed, 1.5));
    }
    legend.push('Clipped box hedges, rose beds and four corner trees');
  }
  if (spec.shape === 'glasshouse') {
    for (const [cx, cy] of [
      [3.5, 3.5],
      [W - 3.5, 3.5],
      [3.5, D - 3.5],
      [W - 3.5, D - 3.5],
    ]) {
      out.zone += rect(X(cx - 1.8), Y(cy - 1.8), L(3.6), L(3.6));
      out.hair += rect(X(cx - 1.8), Y(cy - 1.8), L(3.6), L(3.6)) + circle(X(cx), Y(cy), L(2.8));
      out.gold += circle(X(cx + 0.9), Y(cy - 0.6), L(0.45)) + circle(X(cx - 0.8), Y(cy + 0.7), L(0.45));
      zones.push({ x: cx - 3, y: cy - 3, w: 6, h: 6 });
    }
    legend.push('Citrus trees in Versailles planters');
  }
  if (spec.shape === 'court') {
    for (const [cx, cy] of [
      [3.5, 3.5],
      [W - 3.5, 3.5],
      [3.5, D - 3.5],
      [W - 3.5, D - 3.5],
    ]) {
      out.zone += rect(X(cx - 2), Y(cy - 2), L(4), L(4));
      out.hair += rect(X(cx - 2), Y(cy - 2), L(4), L(4)) + circle(X(cx), Y(cy), L(1.4));
      zones.push({ x: cx - 4, y: cy - 4, w: 8, h: 8 });
    }
    legend.push('Stone balustrade with urns at each corner');
  }

  // ---- Features ----------------------------------------------------------------
  if (spec.stage) {
    const side = spec.stage;
    const len = Math.min(along(side) * 0.42, 40);
    const deep = Math.min(12, (side === 'top' || side === 'bottom' ? D : W) * 0.16);
    const b = against(side, len, deep);
    out.zone += R(b);
    out.line += R(b);
    // Stepped front edge — two shallow steps.
    const st = grow(b, -1.4);
    out.hair += R(st);
    const [cx, cy] = centreOf(b);
    label('STAGE', cx, cy, rot(side));
    zones.push(grow(b, 3));
    legend.push(`Raised stage on the ${compass[side]} wall`);
  }
  if (spec.altar) {
    const side = spec.altar;
    const b = against(side, 14, 5, 1.5);
    const [cx, cy] = centreOf(b);
    // The ceremony arch, seen from above: an arbor curving towards the wall.
    const r = 6.5;
    const sweep: [number, number] = side === 'top' ? [-90, 90] : side === 'bottom' ? [90, 270] : side === 'left' ? [180, 360] : [0, 180];
    out.goldLine += arc(X(cx), Y(cy), L(r), sweep[0], sweep[1]);
    out.gold += sunburst(X(cx), Y(cy), L(1), L(3.6), 12, sweep[0], sweep[1], 0.5);
    out.gold += diamond(X(cx), Y(cy), L(1.6), L(1.6));
    label('CEREMONY ARCH', cx + (side === 'left' ? 9 : side === 'right' ? -9 : 0), cy + (side === 'top' ? 9 : side === 'bottom' ? -9 : 0), rot(side));
    zones.push(grow(b, 4));
    legend.push(`Ceremony arch on the ${compass[side]} side`);
  }
  if (spec.bar) {
    const side = spec.bar;
    const len = Math.min(along(side) * 0.38, 26);
    const b = against(side, len, 3.2, 3.4);
    const back = against(side, len + 2, 1.6, 0.2);
    out.zone += R(b) + R(back);
    out.line += R(b);
    out.hair += R(back);
    const [cx, cy] = centreOf(b);
    const inward = side === 'left' ? 4.8 : side === 'right' ? -4.8 : 0;
    const inwardY = side === 'top' ? 4.8 : side === 'bottom' ? -4.8 : 0;
    label('BAR', cx + inward, cy + inwardY, rot(side));
    zones.push(grow(b, 3));
    legend.push(`Bar on the ${compass[side]} wall`);
  }
  if (spec.fireplace) {
    const side = spec.fireplace;
    const b = against(side, 9, 2.6);
    out.zone += R(b);
    out.line += R(b);
    const firebox = against(side, 4.4, 1.3);
    out.gold += R(firebox);
    const [cx, cy] = centreOf(b);
    label('FIREPLACE', cx + (side === 'left' ? 6 : side === 'right' ? -6 : 0), cy + (side === 'top' ? 4.4 : side === 'bottom' ? -4.4 : 0), rot(side));
    zones.push(grow(b, 4));
    legend.push(`Marble fireplace on the ${compass[side]} wall`);
  }

  let danceBox: Box | undefined;
  if (spec.danceFloor) {
    const fw = Math.max(14, Math.min(28, W * 0.26));
    const fd = Math.max(12, Math.min(22, D * 0.32));
    let fy = (D - fd) / 2;
    if (spec.stage === 'top') fy = Math.min(fy, Math.min(12, D * 0.16) + 4);
    if (spec.stage === 'bottom') fy = Math.max(fy, D - Math.min(12, D * 0.16) - 4 - fd);
    danceBox = { x: (W - fw) / 2, y: fy, w: fw, h: fd };
    out.parquet += R(danceBox);
    out.line += R(danceBox);
    const [cx, cy] = centreOf(danceBox);
    label('DANCE FLOOR', cx, cy, 0, 'fp-label fp-label-strong');
    zones.push(grow(danceBox, 2.6));
    legend.push(`Sprung parquet dance floor, ${Math.round(fw)} × ${Math.round(fd)} ft`);
  }

  if (spec.fountain) {
    const fr = Math.min(7, Math.min(W, D) * 0.09);
    const cx = W / 2;
    const cy = spec.layout === 'ceremony' ? D - fr - 12 : D / 2;
    out.zone += circle(X(cx), Y(cy), L(fr));
    out.line += circle(X(cx), Y(cy), L(fr));
    out.hair += circle(X(cx), Y(cy), L(fr * 0.78)) + circle(X(cx), Y(cy), L(fr * 0.3));
    out.gold += sunburst(X(cx), Y(cy), L(fr * 0.32), L(fr * 0.74), 16, -180, 180, 0.4);
    label('FOUNTAIN', cx, cy + fr + 2.6, 0);
    zones.push({ x: cx - fr - 4, y: cy - fr - 4, w: fr * 2 + 8, h: fr * 2 + 8 });
    legend.push('Tiered stone fountain');
  }

  if (spec.piano) {
    const px = spec.bar === 'right' ? 8 : W - 14;
    const py = spec.stage === 'top' ? Math.min(12, D * 0.16) + 3 : 5;
    const d = `M${X(px)} ${Y(py)}h${L(5)}v${L(4)}c0 ${L(2.4)} ${L(-1.4)} ${L(3)} ${L(-2.6)} ${L(3.2)}c${L(-1.2)} 0 ${L(-1.4)} ${L(1)} ${L(-2.4)} ${L(1)}Z`;
    out.zone += d;
    out.line += d;
    out.hair += rect(X(px), Y(py), L(5), L(1));
    label('PIANO', px + 2.5, py + 10.4, 0);
    zones.push({ x: px - 3, y: py - 3, w: 11, h: 15 });
    legend.push('Baby grand piano');
  }

  // ---- Seating -----------------------------------------------------------------
  const hits = (cx: number, cy: number, radius: number) =>
    zones.some((z) => cx + radius > z.x && cx - radius < z.x + z.w && cy + radius > z.y && cy - radius < z.y + z.h);

  const pickSymmetric = (points: [number, number][], want: number, centre: [number, number]): [number, number][] => {
    const list = [...points];
    const key = (p: [number, number]) => Math.hypot(p[0] - centre[0], (p[1] - centre[1]) * 1.15);
    const onAxis = (p: [number, number]) => Math.abs(p[0] - W / 2) < 0.01;
    const mirrorOf = (p: [number, number]) =>
      list.findIndex((q) => q !== p && Math.abs(q[0] - (W - p[0])) < 0.01 && Math.abs(q[1] - p[1]) < 0.01);
    const farthestFirst = (a: [number, number], b: [number, number]) => key(b) - key(a) || b[1] - a[1];
    while (list.length > want) {
      // 1. Tables without a mirror image go first, so the layout stays symmetrical.
      const unpaired = list.filter((p) => !onAxis(p) && mirrorOf(p) < 0).sort(farthestFirst);
      if (unpaired.length) {
        list.splice(list.indexOf(unpaired[0]), 1);
        continue;
      }
      // 2. Then mirrored pairs, farthest from the focus first; an odd surplus removes a table on the axis.
      const surplus = list.length - want;
      if (surplus % 2 === 1) {
        const axis = list.filter(onAxis).sort(farthestFirst);
        if (axis.length) {
          list.splice(list.indexOf(axis[0]), 1);
          continue;
        }
      }
      const far = [...list].sort(farthestFirst)[0];
      const m = mirrorOf(far);
      list.splice(list.indexOf(far), 1);
      if (m >= 0 && list.length > want) list.splice(mirrorOf(far) >= 0 ? mirrorOf(far) : m, 1);
    }
    return list;
  };

  const grid = (pitchX: number, pitchY: number, edge: number, radius: number): [number, number][] => {
    const spanX = W - edge * 2;
    const spanY = D - edge * 2;
    const nx = Math.max(1, Math.floor(spanX / pitchX) + 1);
    const ny = Math.max(1, Math.floor(spanY / pitchY) + 1);
    const x0 = edge + (spanX - (nx - 1) * pitchX) / 2;
    const y0 = edge + (spanY - (ny - 1) * pitchY) / 2;
    const pts: [number, number][] = [];
    for (let j = 0; j < ny; j++) {
      for (let i = 0; i < nx; i++) {
        const px = x0 + i * pitchX;
        const py = y0 + j * pitchY;
        if (!hits(px, py, radius)) pts.push([px, py]);
      }
    }
    return pts;
  };

  /** The most generous spacing that still fits the requested number of tables. */
  const fit = (pitches: number[], edge: number, radius: number, want: number) => {
    let best: [number, number][] = [];
    for (const pitch of pitches) {
      best = grid(pitch, pitch * 0.95, edge, radius);
      if (best.length >= want) break;
    }
    return best;
  };

  if (spec.layout === 'banquet' && spec.tables > 0) {
    const tableR = 2.75;
    const chairR = 0.7;
    const ring = 3.9;
    const pts = pickSymmetric(fit([14, 13, 12, 11.5, 11, 10.5, 10], 6.5, 4.5, spec.tables), spec.tables, danceBox ? centreOf(danceBox) : [W / 2, D / 2]);
    for (const [cx, cy] of pts) {
      out.table += circle(X(cx), Y(cy), L(tableR));
      for (let k = 0; k < spec.seatsPerTable; k++) {
        const a = (k / spec.seatsPerTable) * Math.PI * 2;
        out.seat += circle(X(cx + Math.cos(a) * ring), Y(cy + Math.sin(a) * ring), L(chairR));
      }
    }
    legend.unshift(`${pts.length} round tables of ${spec.seatsPerTable} — ${pts.length * spec.seatsPerTable} seated guests`);
  }

  if (spec.layout === 'cocktail' && spec.tables > 0) {
    const pts = pickSymmetric(fit([10, 9, 8.5, 8, 7.5, 7, 6.5], 4.5, 2.4, spec.tables), spec.tables, [W / 2, D / 2]);
    for (const [cx, cy] of pts) {
      out.table += circle(X(cx), Y(cy), L(1.3));
      out.hair += circle(X(cx), Y(cy), L(2.1));
    }
    legend.unshift(`${pts.length} cocktail high-tops for a standing reception`);
  }

  if (spec.layout === 'ceremony' && spec.seats > 0) {
    const side = spec.altar ?? spec.stage ?? 'top';
    const horizontalRows = side === 'top' || side === 'bottom';
    const across = horizontalRows ? W : D;
    const deep = horizontalRows ? D : W;
    const aisle = 6;
    const seatW = 2;
    const rowPitch = 3.2;
    const sectionW = Math.min((across - aisle) / 2 - 6, 26);
    const perRow = Math.max(2, Math.floor(sectionW / seatW));
    const start = 19;
    const maxRows = Math.floor((deep - start - 10) / rowPitch);
    const rows = Math.min(maxRows, Math.ceil(spec.seats / (perRow * 2)));
    let placed = 0;
    for (let r = 0; r < rows; r++) {
      for (const dir of [-1, 1]) {
        for (let k = 0; k < perRow; k++) {
          if (placed >= spec.seats) break;
          const offset = aisle / 2 + seatW * (k + 0.5);
          const u = across / 2 + dir * offset;
          const v = start + r * rowPitch;
          const [cx, cy] =
            side === 'top' ? [u, v] : side === 'bottom' ? [u, D - v] : side === 'left' ? [v, u] : [W - v, u];
          if (hits(cx, cy, 0.6)) continue;
          out.seat += rect(X(cx - 0.75), Y(cy - 0.75), L(1.5), L(1.5));
          placed++;
        }
      }
    }
    // The aisle runner.
    const a0 = start - 3;
    const a1 = start + rows * rowPitch;
    const runner =
      side === 'top'
        ? rect(X(W / 2 - 1.4), Y(a0), L(2.8), L(a1 - a0))
        : side === 'bottom'
          ? rect(X(W / 2 - 1.4), Y(D - a1), L(2.8), L(a1 - a0))
          : side === 'left'
            ? rect(X(a0), Y(D / 2 - 1.4), L(a1 - a0), L(2.8))
            : rect(X(W - a1), Y(D / 2 - 1.4), L(a1 - a0), L(2.8));
    out.zone += runner;
    out.hair += runner;
    // A gravel walk from the last row to an entrance on the opposite side.
    const opposite: Record<Side, Side> = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' };
    if (spec.entrances.includes(opposite[side])) {
      const walk =
        side === 'top'
          ? rect(X(W / 2 - 3), Y(a1 + 1), L(6), L(D - a1 - 1))
          : side === 'bottom'
            ? rect(X(W / 2 - 3), Y(0), L(6), L(D - a1 - 1))
            : side === 'left'
              ? rect(X(a1 + 1), Y(D / 2 - 3), L(W - a1 - 1), L(6))
              : rect(X(0), Y(D / 2 - 3), L(W - a1 - 1), L(6));
      out.walk += walk;
    }
    legend.unshift(`Ceremony seating for ${placed} in ${rows} rows, with a centre aisle`);
  }

  if (spec.layout === 'boardroom' && spec.seats > 0) {
    const perSide = Math.ceil((spec.seats - 2) / 2);
    const pitch = 2.6;
    const len = perSide * pitch + 2;
    const tb: Box = { x: (W - len) / 2, y: D / 2 - 2.4, w: len, h: 4.8 };
    out.table += R(tb);
    out.line += R(tb);
    let count = 0;
    for (let k = 0; k < perSide; k++) {
      const cx = tb.x + 1 + pitch * (k + 0.5);
      out.seat += rect(X(cx - 0.8), Y(tb.y - 2), L(1.6), L(1.4)) + rect(X(cx - 0.8), Y(tb.y + tb.h + 0.6), L(1.6), L(1.4));
      count += 2;
    }
    out.seat += rect(X(tb.x - 2), Y(D / 2 - 0.8), L(1.4), L(1.6)) + rect(X(tb.x + tb.w + 0.6), Y(D / 2 - 0.8), L(1.4), L(1.6));
    count += 2;
    legend.unshift(`One long table seating ${count}`);
  }

  // ---- Furniture: compass rose, scale bar, frame ---------------------------------
  const baseY = canvasH - 50;
  // Scale bar: alternating blocks of 10 ft (20 ft for very large rooms).
  const blocks = 3;
  const unit = [5, 10, 20, 25, 50].find((u) => blocks * u * s >= 150) ?? 50;
  const sx0 = 40;
  let filled = '';
  let empty = '';
  for (let i = 0; i < blocks; i++) {
    const b = rect(sx0 + i * L(unit), baseY, L(unit), 8);
    if (i % 2 === 0) filled += b;
    else empty += b;
  }
  const scaleLabels = Array.from({ length: blocks + 1 }, (_, i) => {
    const x = r2(sx0 + i * L(unit));
    return `<text class="fp-label fp-label-out" x="${x}" y="${baseY + 28}" text-anchor="middle">${i * unit}${i === blocks ? ' FT' : ''}</text>`;
  }).join('');
  // Compass: eight-point deco star with N.
  const nx = CANVAS_W - 64;
  const ny = baseY + 2;
  const star =
    poly([
      [nx, ny - 26],
      [nx + 5, ny - 5],
      [nx + 26, ny],
      [nx + 5, ny + 5],
      [nx, ny + 26],
      [nx - 5, ny + 5],
      [nx - 26, ny],
      [nx - 5, ny - 5],
    ]) + diamond(nx, ny, 22, 22);

  // Outer drawing frame with notched corners.
  const f = 10;
  const n = 18;
  const fw = CANVAS_W - f * 2;
  const fh = canvasH - f * 2;
  const frameD = poly([
    [f + n, f],
    [f + fw - n, f],
    [f + fw - n, f + n],
    [f + fw, f + n],
    [f + fw, f + fh - n],
    [f + fw - n, f + fh - n],
    [f + fw - n, f + fh],
    [f + n, f + fh],
    [f + n, f + fh - n],
    [f, f + fh - n],
    [f, f + n],
    [f + n, f + n],
  ]);

  const parquetId = `${id}-parquet`;
  const defs = `<defs><pattern id="${parquetId}" width="${L(2.4)}" height="${L(2.4)}" patternUnits="userSpaceOnUse"><rect class="fp-parquet-bg" width="${L(2.4)}" height="${L(2.4)}"/><path class="fp-parquet-line" d="M0 ${L(1.2)}L${L(1.2)} 0L${L(2.4)} ${L(1.2)}L${L(1.2)} ${L(2.4)}Z"/></pattern></defs>`;

  const markup = [
    defs,
    `<rect class="fp-paper" width="${CANVAS_W}" height="${canvasH}"/>`,
    `<path class="fp-frame" d="${frameD}"/>`,
    `<path class="fp-floor" d="${out.floor}"/>`,
    out.walk && `<path class="fp-walk" d="${out.walk}"/>`,
    out.hedge && `<path class="fp-hedge" d="${out.hedge}"/>`,
    out.zone && `<path class="fp-zone" d="${out.zone}"/>`,
    out.parquet && `<path fill="url(#${parquetId})" d="${out.parquet}"/>`,
    out.wall && `<path class="fp-wall" fill-rule="evenodd" d="${out.wall}"/>`,
    out.gap && `<path class="fp-floor" d="${out.gap}"/>`,
    out.glass && `<path class="fp-glass" d="${out.glass}"/>`,
    out.table && `<path class="fp-table" d="${out.table}"/>`,
    out.seat && `<path class="fp-seat" d="${out.seat}"/>`,
    out.hair && `<path class="fp-hair" d="${out.hair}"/>`,
    out.line && `<path class="fp-line" d="${out.line}"/>`,
    out.goldLine && `<path class="fp-gold-line" d="${out.goldLine}"/>`,
    out.gold && `<path class="fp-gold" d="${out.gold}"/>`,
    `<path class="fp-gold" d="${filled}"/><path class="fp-line" d="${filled}${empty}"/>`,
    scaleLabels,
    `<path class="fp-gold" d="${star}"/><text class="fp-label fp-label-strong" x="${nx}" y="${ny - 40}" text-anchor="middle">N</text>`,
    out.labels.join(''),
  ]
    .filter(Boolean)
    .join('');

  return { viewBox: [CANVAS_W, canvasH], markup, legend };
}
