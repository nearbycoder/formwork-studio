/**
 * Wide engraved scenes:
 *   mill  the 1887 stone mill with its waterwheel, the river and the hills (480 × 270)
 *   map   an engraved map of the valley with the mill marked (480 × 300)
 */
import type { Ctx, Pt } from './kit.ts';
import { P, hatch, smooth, poly, circle, ellipse, lerp, n, seg, g, clip, makeCtx, assemble, hash, leaf } from './kit.ts';

export const scenes = ['mill', 'map'] as const;
export type Scene = (typeof scenes)[number];

/* Helpers ---------------------------------------------------------------------- */
function treeCrown(ctx: Ctx, cx: number, cy: number, r: number, lobes = 7): string {
  const pts: Pt[] = [];
  for (let i = 0; i < lobes * 2; i++) {
    const a = (i / (lobes * 2)) * Math.PI * 2 - Math.PI / 2;
    const rr = r * (i % 2 ? 0.8 : 1) * (0.92 + ctx.rand() * 0.16);
    pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.92]);
  }
  return smooth(pts, true, 1.1);
}

function tree(ctx: Ctx, x: number, ground: number, h: number, r: number): string {
  let out = P(`M${n(x)} ${n(ground)}L${n(x - 1)} ${n(ground - h * 0.55)}M${n(x + 2.4)} ${n(ground)}L${n(x + 1.6)} ${n(ground - h * 0.5)}`, 'k', 1.2);
  const crown = treeCrown(ctx, x, ground - h * 0.62, r);
  out += P(crown, 'pf') + hatch(crown, ctx.H('h'));
  const shadow = treeCrown(ctx, x + r * 0.35, ground - h * 0.55, r * 0.7, 6);
  out += g(hatch(shadow, ctx.H('xd')), { 'clip-path': clip(ctx, `tc${ctx.defs.length}`, crown) });
  out += P(crown, 'k', 1);
  // Leafy texture: small scallops inside the crown.
  let curls = '';
  for (let i = 0; i < 7; i++) {
    const px = x + (ctx.rand() - 0.6) * r * 1.1;
    const py = ground - h * 0.62 + (ctx.rand() - 0.5) * r * 1.1;
    curls += `M${n(px)} ${n(py)}q${n(2.5)} ${n(-3)} ${n(5)} 0`;
  }
  out += g(P(curls, 'k', 0.7), { 'clip-path': clip(ctx, `tl${ctx.defs.length}`, crown) });
  return out;
}

function stones(ctx: Ctx, x0: number, y0: number, x1: number, y1: number, row = 8, skewTop = 0): string {
  let d = '';
  for (let y = y0 + row, r = 0; y < y1; y += row, r++) {
    const t = (y - y0) / (y1 - y0);
    const dy = skewTop * (1 - t);
    d += `M${n(x0)} ${n(y + dy * 0)}H${n(x1)}`;
    let x = x0 + (r % 2 ? 4 : 9) * (0.6 + ctx.rand() * 0.8);
    while (x < x1 - 4) {
      d += `M${n(x)} ${n(y - row)}V${n(y)}`;
      x += 9 + ctx.rand() * 13;
    }
  }
  return d;
}

/* The mill ------------------------------------------------------------------------ */
export function millScene(ctx: Ctx): string {
  const W = 480;
  const ground = 206;
  let out = '';

  // Sky: a sunburst of rays behind the mill, like the top of an old label.
  const sun: Pt = [236, 150];
  let rays = '';
  for (let i = 0; i < 30; i++) {
    const a0 = Math.PI + (i / 30) * Math.PI;
    const a1 = a0 + Math.PI / 60;
    if (i % 2) continue;
    rays += poly([sun, [sun[0] + Math.cos(a0) * 420, sun[1] + Math.sin(a0) * 420], [sun[0] + Math.cos(a1) * 420, sun[1] + Math.sin(a1) * 420]], true);
  }
  const skyClip = clip(ctx, 'sky', `M0 0H${W}V170H0Z`);
  out += g(P(rays, 'tf') + hatch(rays, ctx.H('h'), { opacity: 0.35 }), { 'clip-path': skyClip });
  out += P(circle(sun[0], sun[1], 54), 'pf k', 0.8) + P(circle(sun[0], sun[1], 49), 'k', 0.5);
  // A few birds.
  out += P(`M88 46q4-4 8 0q4-4 8 0M112 34q3-3 6 0q3-3 6 0M392 52q4-4 8 0q4-4 8 0`, 'k', 1);

  // Distant hills.
  const far = smooth([[0, 138], [40, 118], [92, 126], [150, 104], [210, 120], [270, 112], [330, 96], [390, 112], [440, 104], [480, 116], [480, 210], [0, 210]], false);
  out += P(`${far}Z`, 'pf');
  let farLines = '';
  for (let y = 100; y < 210; y += 3.4) farLines += `M0 ${n(y)}H${W}`;
  out += g(P(farLines, 'k', 0.5), { 'clip-path': clip(ctx, 'far', `${far}Z`) });
  out += P(far, 'k', 1);
  const near = smooth([[0, 168], [60, 150], [120, 160], [200, 148], [280, 160], [360, 146], [420, 156], [480, 148], [480, 212], [0, 212]], false);
  out += P(`${near}Z`, 'pf') + hatch(`${near}Z`, ctx.H('h'));
  out += P(near, 'k', 1);

  // Trees behind the mill.
  out += tree(ctx, 128, 196, 70, 24) + tree(ctx, 104, 200, 54, 19) + tree(ctx, 394, 190, 76, 26) + tree(ctx, 428, 198, 56, 20) + tree(ctx, 30, 202, 64, 22) + tree(ctx, 462, 202, 50, 18);

  // Chimney of the still house, with smoke.
  const chimney = `M300 44H314V112H300Z`;
  out += P(chimney, 'pf') + hatch(`M308 44H314V112H308Z`, ctx.H('xd')) + P(stones(ctx, 300, 44, 314, 112, 6), 'k', 0.5) + P(chimney, 'k', 1.1);
  out += P(`M298 44H316V40H298Z`, 'pf k', 1);
  out += P(smooth([[307, 38], [302, 28], [312, 20], [306, 10], [318, 2]]), 'k', 1) + P(smooth([[311, 37], [318, 26], [314, 16], [326, 8]]), 'k', 0.7);

  // Side wall (receding) and its roof plane.
  const side = `M262 112L336 120L336 204L262 206Z`;
  out += P(side, 'pf') + P(stones(ctx, 262, 112, 336, 206, 8), 'k', 0.55) + hatch(side, ctx.H('h'));
  const sideWins: [number, number][] = [
    [276, 132],
    [306, 135],
    [276, 166],
    [306, 168],
  ];
  for (const [x, y] of sideWins) {
    const win = poly([[x, y], [x + 12, y + 1.4], [x + 12, y + 21.4], [x, y + 20]], true);
    out += P(win, 'kf') + P(`M${x + 6} ${y + 0.7}V${y + 20.7}M${x} ${y + 10}L${x + 12} ${y + 11.4}`, 'ps', 1) + P(win, 'k', 0.9);
  }
  out += P(side, 'k', 1.2);
  const roofSide = `M212 62L262 112L336 120L290 70Z`;
  out += P(roofSide, 'pf') + hatch(roofSide, ctx.H('xd'));
  let shingles = '';
  for (let i = 1; i < 9; i++) {
    const t = i / 9;
    shingles += seg([lerp(212, 262, t), lerp(62, 112, t)], [lerp(290, 336, t), lerp(70, 120, t)]);
  }
  out += P(shingles, 'k', 0.7) + P(roofSide, 'k', 1.2);

  // Gable facade.
  const facade = `M162 112L212 62L262 112V206H162Z`;
  out += P(facade, 'pf') + P(facade, 'tf', undefined, { opacity: 0.35 });
  out += g(P(stones(ctx, 162, 62, 262, 206, 8), 'k', 0.55), { 'clip-path': clip(ctx, 'facade', facade) });
  // Quoins at the corners.
  let quoins = '';
  for (let y = 116, i = 0; y < 204; y += 9, i++) {
    const w = i % 2 ? 7 : 11;
    quoins += `M162 ${y}h${w}v8h-${w}ZM262 ${y}h-${w}v8h${w}Z`;
  }
  out += P(quoins, 'pf k', 0.6);
  // Windows (three floors) and the oculus.
  const wins: [number, number][] = [
    [178, 124],
    [233, 124],
    [178, 156],
    [233, 156],
  ];
  for (const [x, y] of wins) {
    out += P(`M${x - 2} ${y - 3}h17v3h-17Z`, 'pf k', 0.7);
    out += P(`M${x} ${y}h13v22h-13Z`, 'kf') + P(`M${x + 6.5} ${y}v22M${x} ${y + 11}h13`, 'ps', 1.1) + P(`M${x} ${y}h13v22h-13Z`, 'k', 0.9);
  }
  out += P(circle(212, 92, 8), 'kf') + P(`M212 84v16M204 92h16`, 'ps', 1) + P(circle(212, 92, 8), 'k', 1) + P(circle(212, 92, 10.5), 'k', 0.7);
  // The lucam (sack-hoist housing) and its rope.
  out += P(`M204 66h16v10h-16Z`, 'pf k', 0.9) + hatch(`M204 72h16v4h-16Z`, ctx.H('x'));
  out += P(`M212 76V104`, 'k', 0.6);
  // Great door.
  const door = `M196 206V178Q212 164 228 178V206Z`;
  out += P(door, 'kf') + P(`M212 170V206M200 188h24`, 'ps', 1.1) + P(door, 'k', 1.1) + P(`M192 206V176Q212 158 232 176V206`, 'k', 0.9);
  out += P(facade, 'k', 1.4);
  // Painted sign board across the facade.
  out += P(`M180 108h64v9h-64Z`, 'af') + P(`M180 108h64v9h-64Z`, 'k', 0.9);

  // The waterwheel against the end of the side wall, half in the race.
  const C: Pt = [358, 186];
  const R = 40;
  const r1 = 33;
  const ring = `${circle(C[0], C[1], R)}${circle(C[0], C[1], r1)}`;
  out += P(ring, 'pf', undefined, { 'fill-rule': 'evenodd' });
  let buckets = '';
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    buckets += poly([
      [C[0] + Math.cos(a) * r1, C[1] + Math.sin(a) * r1],
      [C[0] + Math.cos(a + 0.2) * R, C[1] + Math.sin(a + 0.2) * R],
    ]);
  }
  out += hatch(`${circle(C[0], C[1], R)}${circle(C[0] - 5, C[1] - 4, R - 2)}`, ctx.H('x'), { 'fill-rule': 'evenodd' });
  out += P(buckets, 'k', 0.9) + P(ring, 'k', 1.3, { 'fill-rule': 'evenodd' });
  let spokes = '';
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.2;
    spokes += seg([C[0] + Math.cos(a) * 6, C[1] + Math.sin(a) * 6], [C[0] + Math.cos(a) * r1, C[1] + Math.sin(a) * r1]);
  }
  out += P(spokes, 'k', 2.2) + P(circle(C[0], C[1], 7), 'kf');
  // Flume on trestles, bringing water from the right.
  out += P(`M478 132L366 140`, 'k', 7) + P(`M478 132L366 140`, 'ps', 4.6);
  out += P(`M470 136V206M444 138V206M418 140V206M396 141V172`, 'k', 1.4);
  out += P(`M462 172L476 140M436 172L450 140`, 'k', 0.8);
  let fall = '';
  for (let i = 0; i < 4; i++) fall += smooth([[366 - i * 1.6, 141], [362 - i * 2, 148], [360 - i * 2.4, 156]]);
  out += P(fall, 'k', 0.8);

  // Ground line and the race / river in front.
  out += P(`M0 ${ground}H${W}`, 'k', 1.2);
  const water = `M0 ${ground}H${W}V270H0Z`;
  out += P(water, 'pf');
  let waves = '';
  for (let y = ground + 5, i = 0; y < 270; y += 4.2, i++) {
    const off = (i % 3) * 14;
    for (let x = -off; x < W; x += 46 + (i % 4) * 6) waves += `M${n(x)} ${n(y)}q8 -1.4 16 0t16 0`;
  }
  out += P(waves, 'k', 0.6);
  // Reflections of the mill.
  let refl = '';
  for (let x = 166; x < 334; x += 3.2) {
    const len = 10 + ((x * 7) % 17);
    refl += `M${n(x)} ${n(ground + 3)}V${n(ground + 3 + len)}`;
  }
  out += g(P(refl, 'k', 0.8), { opacity: 0.85 });
  // Reeds in the foreground.
  let reeds = '';
  for (let i = 0; i < 14; i++) {
    const x = 8 + i * 5 + ctx.rand() * 3;
    const h = 22 + ctx.rand() * 22;
    reeds += smooth([[x, 270], [x + 1, 270 - h * 0.6], [x + 4 + ctx.rand() * 3, 270 - h]]);
  }
  out += P(reeds, 'k', 1);
  out += P(leaf([46, 262], [70, 228], 3, 0.4), 'pf') + P(leaf([46, 262], [70, 228], 3, 0.4), 'k', 0.8);
  out += P(`${ellipse(30, 230, 2.4, 7)}${ellipse(52, 236, 2.4, 7)}`, 'kf');
  return out;
}

/* The valley map ----------------------------------------------------------------- */
export function mapScene(ctx: Ctx): string {
  const W = 480;
  const H = 300;
  let out = P(`M0 0H${W}V${H}H0Z`, 'pf');
  // Contour lines on the hills.
  for (const [cx, cy, rx, ry, rings] of [
    [96, 74, 80, 44, 6],
    [390, 230, 90, 52, 6],
    [400, 52, 70, 34, 4],
  ] as const) {
    let d = '';
    for (let i = 1; i <= rings; i++) d += ellipse(cx + i * 2, cy + i, rx * (i / rings), ry * (i / rings));
    out += P(d, 'k', 0.6);
  }
  // Fields: hatched patches.
  for (const [x, y, w, h, kind] of [
    [210, 30, 90, 40, 'v'],
    [300, 110, 70, 46, 'h'],
    [40, 196, 110, 52, 'r'],
    [180, 228, 80, 50, 'v'],
  ] as const) {
    const field = poly([[x, y], [x + w, y + 4], [x + w - 6, y + h], [x - 4, y + h - 3]], true);
    out += hatch(field, ctx.H(kind)) + P(field, 'k', 0.7);
  }
  // Orchard rows (dots).
  let orchard = '';
  for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) orchard += circle(300 + c * 9 + (r % 2) * 4, 178 + r * 9, 2.2);
  out += P(orchard, 'af k', 0.6);
  // The river with its banks.
  const river: Pt[] = [[-10, 120], [60, 138], [120, 128], [176, 150], [222, 164], [262, 158], [312, 182], [360, 196], [420, 186], [490, 204]];
  const riverPath = smooth(river);
  out += P(riverPath, 'k', 14) + P(riverPath, 'ps', 11) + P(riverPath, 'k', 0.6, { 'stroke-dasharray': '6 5' });
  // Roads.
  const road = smooth([[0, 268], [80, 250], [150, 214], [214, 186], [236, 150], [262, 96], [300, 60], [360, 36], [480, 22]]);
  out += P(road, 'k', 5) + P(road, 'ps', 3.2);
  const lane = smooth([[236, 150], [250, 158], [262, 162]]);
  out += P(lane, 'k', 3.4) + P(lane, 'ps', 1.8);
  // Covered bridge.
  out += P(`M226 152l14 -10 6 6 -14 10z`, 'af') + P(`M226 152l14 -10 6 6 -14 10z`, 'k', 1);
  // Trees scattered.
  for (const [x, y] of [
    [40, 110],
    [56, 120],
    [150, 104],
    [180, 96],
    [340, 236],
    [356, 244],
    [440, 120],
    [120, 270],
  ] as const) {
    out += P(circle(x, y, 6), 'pf') + hatch(circle(x + 1.5, y + 1.5, 5), ctx.H('h')) + P(circle(x, y, 6), 'k', 0.8);
  }
  // Town blocks (Alder Ford village).
  for (const [x, y] of [
    [150, 196],
    [162, 204],
    [140, 208],
    [172, 192],
    [128, 218],
  ] as const) {
    out += P(`M${x} ${y}h8v6h-8Z`, 'kf');
  }
  // The mill: a marked roundel.
  out += P(circle(268, 166, 15), 'af k', 1.4) + P(circle(268, 166, 19), 'k', 0.8, { 'stroke-dasharray': '2 3' });
  let spokes = '';
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    spokes += seg([268, 166], [268 + Math.cos(a) * 10, 166 + Math.sin(a) * 10]);
  }
  out += P(spokes, 'k', 1.2) + P(circle(268, 166, 10), 'k', 1);
  // Compass rose.
  const cr: Pt = [436, 270];
  out += P(`M${cr[0]} ${cr[1] - 22}l5 17 -5 5 -5 -5z`, 'kf') + P(`M${cr[0]} ${cr[1] + 22}l5 -17 -5 -5 -5 5z`, 'pf k', 0.8);
  out += P(`M${cr[0] - 22} ${cr[1]}l17 -5 5 5 -5 5z`, 'pf k', 0.8) + P(`M${cr[0] + 22} ${cr[1]}l-17 -5 -5 5 5 5z`, 'pf k', 0.8);
  out += P(circle(cr[0], cr[1], 13), 'k', 0.7);
  // Frame.
  out += P(`M4 4H${W - 4}V${H - 4}H4Z`, 'k', 2) + P(`M10 10H${W - 10}V${H - 10}H10Z`, 'k', 0.7);
  return out;
}

const sceneDrawers: Record<Scene, { draw: (ctx: Ctx) => string; viewBox: string }> = {
  mill: { draw: millScene, viewBox: '0 0 480 270' },
  map: { draw: mapScene, viewBox: '0 0 480 300' },
};

let counter = 0;

export function drawScene(scene: Scene, opts: { id?: string; weight?: number } = {}): { markup: string; viewBox: string } {
  const prefix = opts.id ?? `sc${(++counter).toString(36)}`;
  const ctx = makeCtx(prefix, hash(scene));
  const s = sceneDrawers[scene];
  return { markup: assemble(ctx, s.draw(ctx), opts.weight ?? 1), viewBox: s.viewBox };
}
