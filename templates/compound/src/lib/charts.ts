/**
 * Chart geometry, shared by the build-time charts and the calculator script.
 *
 * Line and area charts are drawn in a normalised 0–1000 × 0–1000 box and
 * stretched to their container (`preserveAspectRatio="none"` with non-scaling
 * strokes), while their labels are ordinary HTML positioned in percent. That
 * keeps every chart crisp, responsive and readable at any width, and lets the
 * colours come straight from the CSS tokens (`--chart-*`).
 */

export const BOX = 1000;

export type Point = [number, number];

/** A "nice" step for an axis: 1, 2, 2.5 or 5 × 10ⁿ. */
export function niceStep(span: number, count: number): number {
  if (span <= 0) return 1;
  const raw = span / Math.max(1, count);
  const power = Math.pow(10, Math.floor(Math.log10(raw)));
  const fraction = raw / power;
  const nice = fraction <= 1 ? 1 : fraction <= 2 ? 2 : fraction <= 2.5 ? 2.5 : fraction <= 5 ? 5 : 10;
  return nice * power;
}

/** Axis from zero to a rounded maximum, with evenly spaced ticks. */
export function niceScale(max: number, count = 4): { max: number; ticks: number[] } {
  const step = niceStep(max, count);
  const top = Math.max(step, Math.ceil(max / step) * step);
  const ticks: number[] = [];
  for (let v = 0; v <= top + step / 2; v += step) ticks.push(Number(v.toFixed(6)));
  return { max: top, ticks };
}

/** Map a series of values (equally spaced on x) into the normalised box. */
export function toPoints(values: readonly number[], yMax: number, opts: { xFrom?: number; xTo?: number; count?: number } = {}): Point[] {
  const count = opts.count ?? values.length;
  const from = opts.xFrom ?? 0;
  const to = opts.xTo ?? BOX;
  const span = Math.max(1, count - 1);
  return values.map((v, i) => [from + ((to - from) * i) / span, BOX - (Math.max(0, v) / yMax) * BOX]);
}

const r = (n: number) => Math.round(n * 10) / 10;

/** Straight segments: "M x y L x y …". */
export function linePath(points: readonly Point[]): string {
  return points.map(([x, y], i) => `${i ? 'L' : 'M'}${r(x)} ${r(y)}`).join('');
}

/**
 * Smooth curve through the points that never overshoots (monotone cubic
 * interpolation, as in d3's curveMonotoneX). Bézier curves survive the
 * non-uniform stretching applied by the SVG, so the shape stays exact.
 */
export function smoothPath(points: readonly Point[]): string {
  const n = points.length;
  if (n < 3) return linePath(points);
  const dx: number[] = [];
  const slope: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    dx.push(points[i + 1][0] - points[i][0]);
    slope.push((points[i + 1][1] - points[i][1]) / (dx[i] || 1));
  }
  const tangent: number[] = [slope[0]];
  for (let i = 1; i < n - 1; i++) {
    const a = slope[i - 1];
    const b = slope[i];
    tangent.push(a * b <= 0 ? 0 : (3 * (dx[i - 1] + dx[i])) / ((2 * dx[i] + dx[i - 1]) / a + (dx[i] + 2 * dx[i - 1]) / b));
  }
  tangent.push(slope[n - 2]);
  let d = `M${r(points[0][0])} ${r(points[0][1])}`;
  for (let i = 0; i < n - 1; i++) {
    const [x0, y0] = points[i];
    const [x1, y1] = points[i + 1];
    const h = dx[i] / 3;
    d += `C${r(x0 + h)} ${r(y0 + tangent[i] * h)} ${r(x1 - h)} ${r(y1 - tangent[i + 1] * h)} ${r(x1)} ${r(y1)}`;
  }
  return d;
}

/** Area between a top line and the baseline (or a lower line). */
export function areaPath(top: readonly Point[], bottom?: readonly Point[], smooth = true): string {
  const upper = smooth ? smoothPath(top) : linePath(top);
  if (!bottom) {
    const last = top[top.length - 1];
    const first = top[0];
    return `${upper}L${r(last[0])} ${BOX}L${r(first[0])} ${BOX}Z`;
  }
  const reversed = [...bottom].reverse();
  const lower = (smooth ? smoothPath(reversed) : linePath(reversed)).replace(/^M/, 'L');
  return `${upper}${lower}Z`;
}

/** Percentages for positioning HTML labels over a chart. */
export function pctX(x: number): string {
  return `${r((x / BOX) * 100)}%`;
}
export function pctY(y: number): string {
  return `${r((y / BOX) * 100)}%`;
}

/** Donut slice between two angles (degrees, 0 = 12 o'clock, clockwise). */
export function arcPath(cx: number, cy: number, outer: number, inner: number, start: number, end: number): string {
  const sweep = Math.min(359.999, end - start);
  const a0 = ((start - 90) * Math.PI) / 180;
  const a1 = ((start + sweep - 90) * Math.PI) / 180;
  const large = sweep > 180 ? 1 : 0;
  const p = (radius: number, a: number) => `${r(cx + radius * Math.cos(a))} ${r(cy + radius * Math.sin(a))}`;
  return `M${p(outer, a0)}A${outer} ${outer} 0 ${large} 1 ${p(outer, a1)}L${p(inner, a1)}A${inner} ${inner} 0 ${large} 0 ${p(inner, a0)}Z`;
}

/**
 * Evenly spaced tick indices for `count` points, at most `max` ticks, always
 * including the first and last point (the one before last is dropped if it
 * would sit too close to the end). With `nice`, the step is a round number
 * (1, 2, 5, 10, 20, 25, 50…) — e.g. every five years.
 */
export function tickIndices(count: number, max: number, nice = false): number[] {
  const last = count - 1;
  if (last <= 0) return [0];
  let step = Math.max(1, Math.ceil(last / Math.max(1, max - 1)));
  if (nice) {
    const steps = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000];
    step = steps.find((s) => Math.floor(last / s) + 1 <= max) ?? step;
  }
  const out: number[] = [];
  for (let i = 0; i <= last; i += step) out.push(i);
  if (out[out.length - 1] !== last) {
    if (last - out[out.length - 1] < step / 2) out.pop();
    out.push(last);
  }
  return out;
}
