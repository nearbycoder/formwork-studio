/**
 * Datum drawing kit — site plans and location maps.
 *
 * Context (roads, neighbouring buildings, water, contours, trees) is generated
 * from a seed so every project gets its own setting, then the project's roof
 * plan is drawn on top from the same massing model used for the axonometric.
 */
import { poly, line, circle, rectPts, hatchPolygon, rng, northArrow, scaleBar, sheetLabel, registration, clipToRect, rectAnd } from './svg.mjs';
import { roofPlan } from './axo.mjs';

function inside(p, r) {
  return p[0] > r[0] && p[0] < r[2] && p[1] > r[1] && p[1] < r[3];
}
function overlaps(a, b, gap = 0) {
  return !(a[2] + gap <= b[0] || b[2] + gap <= a[0] || a[3] + gap <= b[1] || b[3] + gap <= a[1]);
}

/**
 * ctx: {
 *   view: [x0, y0, x1, y1]          area shown (metres)
 *   site: [[x, y], ...]             boundary polygon
 *   roads: [{ rect: [x0,y0,x1,y1], name?, centre?: true }]
 *   blocks: [[x0,y0,x1,y1]]         urban blocks to fill with buildings
 *   buildings: [[x0,y0,x1,y1]]      explicit neighbours
 *   water: [[x, y], ...]            polygon
 *   contours: { step, amp, freq, angle }
 *   trees: number | [[x, y, r]]
 *   labels: [{ x, y, text, rotate?, size? }]
 *   keepClear: [[x0,y0,x1,y1]]      areas where nothing is generated
 * }
 */
export function renderSite(dwg, solids, ctx, { frame, code, title, scale, seed = 'site', north = -Math.PI / 2, sheet = true }) {
  const rand = rng(seed);
  const [vx0, vy0, vx1, vy1] = ctx.view;
  const [fx0, fy0, fx1, fy1] = frame;
  const px = Math.min((fx1 - fx0) / (vx1 - vx0), (fy1 - fy0) / (vy1 - vy0));
  const ox = fx0 + ((fx1 - fx0) - (vx1 - vx0) * px) / 2 - vx0 * px;
  const oy = fy0 + ((fy1 - fy0) - (vy1 - vy0) * px) / 2 - vy0 * px;
  const M = ([x, y]) => [ox + x * px, oy + y * px];
  const sw = Math.max(0.5, Math.min(1.1, px / 6));
  const viewPoly = rectPts(vx0, vy0, vx1 - vx0, vy1 - vy0);

  const clear = [...(ctx.keepClear ?? [])];
  const siteBox = ctx.site ? [Math.min(...ctx.site.map((p) => p[0])), Math.min(...ctx.site.map((p) => p[1])), Math.max(...ctx.site.map((p) => p[0])), Math.max(...ctx.site.map((p) => p[1]))] : null;
  if (siteBox) clear.push(siteBox);
  for (const r of ctx.roads ?? []) clear.push(r.rect);

  // 1. contours
  if (ctx.contours) {
    const { step = 8, amp = 6, freq = 0.03, angle = 0 } = ctx.contours;
    const ph = rand() * Math.PI * 2;
    const lines = [];
    const ca = Math.cos(angle);
    const sa = Math.sin(angle);
    const cx = (vx0 + vx1) / 2;
    const cy = (vy0 + vy1) / 2;
    const span = Math.hypot(vx1 - vx0, vy1 - vy0);
    for (let off = -span / 2; off <= span / 2; off += step) {
      const pts = [];
      for (let t = -span / 2; t <= span / 2; t += 2) {
        const wob = amp * Math.sin(t * freq + ph + off * 0.05) + amp * 0.4 * Math.sin(t * freq * 2.3 + off * 0.11);
        const lx = t;
        const ly = off + wob;
        pts.push([cx + lx * ca - ly * sa, cy + lx * sa + ly * ca]);
      }
      // split the line wherever it leaves the map
      let run = [];
      const flush = () => {
        if (run.length > 2) lines.push(poly(run.map(M)));
        run = [];
      };
      for (const p of pts) {
        if (p[0] >= vx0 && p[0] <= vx1 && p[1] >= vy0 && p[1] <= vy1) run.push(p);
        else flush();
      }
      flush();
    }
    dwg.add('contours', lines.join(''), { stroke: 'd-k3', sw: sw * 0.5 });
  }

  // 2. water
  const VIEW = [vx0, vy0, vx1, vy1];
  if (ctx.water) {
    const wp = clipToRect(ctx.water, VIEW).map(M);
    dwg.add('water', poly(wp, true), { fill: 'd-w' });
    dwg.add('waves', hatchPolygon(wp, 0, 3.2 * px), { stroke: 'd-k3', sw: sw * 0.45, dash: '5 6' });
    const shore = (ctx.shore ?? ctx.water).filter((p) => p[0] >= vx0 - 40 && p[0] <= vx1 + 40);
    const clippedShore = [];
    for (let i = 0; i < shore.length; i++) {
      const p = shore[i];
      clippedShore.push([Math.min(vx1, Math.max(vx0, p[0])), Math.min(vy1, Math.max(vy0, p[1]))]);
    }
    dwg.add('shore', poly(clippedShore.map(M), !ctx.shore), { stroke: 'd-k2', sw: sw * 0.9 });
  }

  // 3. roads (knock out contours, then edges)
  for (const road of ctx.roads ?? []) {
    const clipped = rectAnd(road.rect, VIEW);
    if (!clipped) continue;
    const r = { ...road, rect: clipped };
    const [x0, y0, x1, y1] = r.rect;
    const pts = rectPts(x0, y0, x1 - x0, y1 - y0).map(M);
    dwg.add('roadfill', poly(pts, true), { fill: 'd-pa' });
    const horizontal = x1 - x0 >= y1 - y0;
    const edges = horizontal ? line(...M([x0, y0]), ...M([x1, y0])) + line(...M([x0, y1]), ...M([x1, y1])) : line(...M([x0, y0]), ...M([x0, y1])) + line(...M([x1, y0]), ...M([x1, y1]));
    dwg.add('roadedge', edges, { stroke: 'd-k2', sw: sw * 0.8 });
    if (r.centre !== false) {
      const c = horizontal ? line(...M([x0, (y0 + y1) / 2]), ...M([x1, (y0 + y1) / 2])) : line(...M([(x0 + x1) / 2, y0]), ...M([(x0 + x1) / 2, y1]));
      dwg.add('roadcentre', c, { stroke: 'd-k3', sw: sw * 0.5, dash: '10 8' });
    }
    if (r.name) {
      const mid = horizontal ? [r.labelAt ?? (x0 + x1) / 2, (y0 + y1) / 2] : [(x0 + x1) / 2, r.labelAt ?? (y0 + y1) / 2];
      const p = M(mid);
      dwg.label(r.name, p[0] + (horizontal ? 0 : 3), p[1] + (horizontal ? 3 : 0), 7, { anchor: 'middle', rotate: horizontal ? 0 : -Math.PI / 2, stroke: 'd-k2' });
    }
  }

  // 4. neighbouring buildings
  const neighbours = [...(ctx.buildings ?? [])];
  for (const blk of ctx.blocks ?? []) {
    const [bx0, by0, bx1, by1] = blk;
    const horizontal = bx1 - bx0 >= by1 - by0;
    const len = horizontal ? bx1 - bx0 : by1 - by0;
    const depth = horizontal ? by1 - by0 : bx1 - bx0;
    let t = 0;
    while (t < len - 4) {
      const w = Math.min(len - t, rand.range(7, 16));
      const gap = rand() < 0.25 ? rand.range(2, 5) : 0;
      for (const half of [0, 1]) {
        const d = rand.range(0.35, 0.48) * depth;
        const r = horizontal
          ? [bx0 + t, half ? by1 - d : by0, bx0 + t + w - gap, half ? by1 : by0 + d]
          : [half ? bx1 - d : bx0, by0 + t, half ? bx1 : bx0 + d, by0 + t + w - gap];
        if (!clear.some((c) => overlaps(c, r, 1))) neighbours.push(r);
      }
      t += w;
    }
  }
  const nb = neighbours
    .map((r) => rectAnd(r, VIEW))
    .filter(Boolean)
    .map((r) => rectPts(r[0], r[1], r[2] - r[0], r[3] - r[1]).map(M));
  if (nb.length) {
    dwg.add('nbfill', nb.map((p) => poly(p, true)).join(''), { fill: 'd-f1' });
    dwg.add('nbhatch', nb.map((p) => hatchPolygon(p, 45, 3.5)).join(''), { stroke: 'd-k3', sw: sw * 0.4 });
    dwg.add('nbline', nb.map((p) => poly(p, true)).join(''), { stroke: 'd-k2', sw: sw * 0.7 });
  }

  // 5. trees
  let trees = ctx.trees ?? 0;
  if (typeof trees === 'number') {
    const list = [];
    let guard = 0;
    while (list.length < trees && guard++ < trees * 40) {
      const p = [rand.range(vx0 + 2, vx1 - 2), rand.range(vy0 + 2, vy1 - 2)];
      const r = rand.range(2.2, 4.4);
      const box = [p[0] - r, p[1] - r, p[0] + r, p[1] + r];
      if (clear.some((c) => overlaps(c, box))) continue;
      if (neighbours.some((c) => overlaps(c, box))) continue;
      if (ctx.water && pointInPoly(p, ctx.water)) continue;
      if (list.some((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < q[2] + r)) continue;
      list.push([p[0], p[1], r]);
    }
    trees = list;
  }
  for (const [x, y, r] of trees) {
    const c = M([x, y]);
    const R = r * px;
    dwg.add('treefill', circle(c[0], c[1], R), { fill: 'd-f0', fillOpacity: 0.75 });
    dwg.add('tree', circle(c[0], c[1], R), { stroke: 'd-k2', sw: sw * 0.6 });
    const spokes = [];
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2 + x;
      spokes.push(line(c[0] + Math.cos(a) * R * 0.2, c[1] + Math.sin(a) * R * 0.2, c[0] + Math.cos(a) * R * 0.75, c[1] + Math.sin(a) * R * 0.75));
    }
    dwg.add('treespokes', spokes.join(''), { stroke: 'd-k3', sw: sw * 0.4 });
  }

  // 6. site boundary
  if (ctx.site) dwg.add('boundary', poly(ctx.site.map(M), true), { stroke: 'd-s', sw: sw * 1.4, dash: '14 5 3 5' });

  // 7. the project
  roofPlan(dwg, solids, (p) => M(p), sw);

  for (const l of ctx.labels ?? []) {
    const p = M([l.x, l.y]);
    dwg.label(l.text, p[0], p[1], l.size ?? 7, { anchor: 'middle', rotate: l.rotate ?? 0, stroke: l.signal ? 'd-s' : 'd-k2' });
  }
  ctx.extras?.({ dwg, M, px, sw });

  // frame the map area with a hairline
  dwg.add('mapframe', poly(viewPoly.map(M), true), { stroke: 'd-k3', sw: 0.6 });

  if (sheet) {
    registration(dwg, dwg.w, dwg.h);
    northArrow(dwg, dwg.w - 64, 78, 13, north);
    const step = px * 10 > 30 ? [0, 5, 10, 20] : [0, 10, 20, 50];
    scaleBar(dwg, dwg.w - 64 - step[step.length - 1] * px - 14, dwg.h - 46, px, step);
    sheetLabel(dwg, { code, title, scale }, dwg.w, dwg.h);
  }
  return { M, px };
}

export function pointInPoly(p, pts) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i];
    const [xj, yj] = pts[j];
    if (yi > p[1] !== yj > p[1] && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
export { inside };
