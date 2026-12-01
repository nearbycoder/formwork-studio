/**
 * Engraved motifs, part C — the brewhouse and cellar: kettle, mash tun,
 * fermenter, glassware, bottles and the cider press. Each draws into a
 * 200 × 200 box. See kit.ts for the conventions.
 */
import type { Ctx, Pt } from './kit.ts';
import { P, hatch, smooth, poly, leaf, circle, ellipse, arcPts, contour, clip, lerp, deg, n, seg, g, stipple } from './kit.ts';

const floor = (ctx: Ctx, y = 186) => hatch(`M6 ${y}H194V${y + 8}H6Z`, ctx.H('h')) + P(`M6 ${y}H194`, 'k', 1);

function rivetRow(cx: number, y: number, hw: number, ry: number, count: number, r = 0.9): string {
  let d = '';
  for (let i = 0; i <= count; i++) {
    const u = lerp(-0.94, 0.94, i / count);
    d += circle(cx + u * hw, y + ry * Math.sqrt(1 - u * u), r);
  }
  return P(d, 'kf');
}

/* Brew kettle with a copper dome ---------------------------------------------- */
export function kettle(ctx: Ctx): string {
  let out = floor(ctx);
  const cx = 94;
  const hw = 56;
  // Legs.
  out += P(`M52 170L46 186M136 170L142 186M94 178V186`, 'k', 3.2);
  // Cylinder body.
  const top = 98;
  const bot = 172;
  const body = `M${cx - hw} ${top}L${cx - hw} ${bot}${poly(arcPts(cx, bot, hw, 10, Math.PI, 0, 20)).replace('M', 'L')}L${cx + hw} ${top}Z`;
  out += P(body, 'pf');
  out += contour(ctx, 'body', body, cx - hw, cx + hw, top, bot + 10, { light: 0.3, lines: 30, sw: 0.7 });
  let seams = '';
  for (const u of [-0.7, -0.25, 0.2, 0.62]) seams += `M${n(cx + u * hw)} ${top + 2}V${n(bot + 10 * Math.sqrt(1 - u * u))}`;
  out += P(seams, 'k', 1);
  out += P(body, 'k', 1.5);
  // Copper dome.
  const dome = `M${cx - hw} ${top}C${cx - hw} 66 ${cx - 26} 52 ${cx} 52C${cx + 26} 52 ${cx + hw} 66 ${cx + hw} ${top}${poly(arcPts(cx, top, hw, 10, 0, Math.PI, 20)).replace('M', 'L')}Z`;
  out += P(dome, 'af');
  out += contour(ctx, 'dome', dome, cx - hw, cx + hw, 50, top + 10, { light: 0.3, lines: 30, sw: 0.65, bow: 10 });
  out += P(dome, 'k', 1.5);
  out += rivetRow(cx, top - 1, hw, 10, 18);
  // Manway door.
  out += P(ellipse(76, 78, 14, 9), 'pf') + hatch(ellipse(78, 79.5, 12, 7.5), ctx.H('h')) + P(ellipse(76, 78, 14, 9), 'k', 1.2) + P(`M68 78h-6M86 78h4`, 'k', 1.6);
  // Vapour stack.
  const stack = `M${cx - 8} 54L${cx - 7} 18H${cx + 7}L${cx + 8} 54Z`;
  out += P(stack, 'af') + hatch(`M${cx + 1} 54L${cx + 1} 18H${cx + 7}L${cx + 8} 54Z`, ctx.H('xd')) + P(stack, 'k', 1.3);
  out += P(`M${cx - 12} 18H${cx + 12}L${cx + 9} 12H${cx - 9}Z`, 'pf k', 1.2);
  // Steam.
  out += P(`M${cx - 4} 8c-4-3 1-6-2-9M${cx + 5} 8c3-3-1-6 2-8`, 'k', 0.8);
  // Outlet pipe and wheel valve.
  out += P(`M150 156H188`, 'k', 6) + P(`M150 156H188`, 'pf', undefined) + P(`M150 156H188`, 'ps', 3.6);
  out += P(circle(172, 146, 9), 'k', 1.4) + P(`M163 146h18M172 137v18M166 140l12 12M178 140l-12 12`, 'k', 0.8) + P(`M172 146V156`, 'k', 2);
  return out;
}

/* Wooden mash tun with a paddle -------------------------------------------------- */
export function mashtun(ctx: Ctx): string {
  let out = floor(ctx);
  const cx = 98;
  const topY = 76;
  const botY = 172;
  const rTop = 68;
  const rBot = 56;
  const ry = 14;
  const hwAt = (y: number) => lerp(rTop, rBot, (y - topY) / (botY - topY));
  const front = (u: number, y: number): Pt => [cx + u * hwAt(y), y + ry * Math.sqrt(Math.max(0, 1 - u * u)) * lerp(1, 0.8, (y - topY) / (botY - topY))];
  // Stand.
  out += P(`M44 176H152V186H44Z`, 'pf k', 1.2) + hatch(`M44 176H152V186H44Z`, ctx.H('x'));
  // Tub body.
  const bottomArc: Pt[] = [];
  for (let i = 0; i <= 20; i++) bottomArc.push(front(lerp(-1, 1, i / 20), botY));
  const body = `M${cx - rTop} ${topY}L${n(bottomArc[0][0])} ${n(bottomArc[0][1])}${poly(bottomArc).replace('M', 'L')}L${cx + rTop} ${topY}Z`;
  out += P(body, 'pf') + P(body, 'tf', undefined, { opacity: 0.5 });
  out += contour(ctx, 'tub', body, cx - rTop, cx + rTop, topY, botY + ry, { light: 0.32, lines: 30, sw: 0.7 });
  let staves = '';
  for (const u of [-0.82, -0.56, -0.3, -0.04, 0.22, 0.48, 0.74]) staves += seg(front(u, topY + 2), front(u, botY));
  out += P(staves, 'k', 0.85);
  const hoop = (y0: number, y1: number) => {
    const a: Pt[] = [];
    const b: Pt[] = [];
    for (let i = 0; i <= 20; i++) {
      const u = lerp(-1, 1, i / 20);
      a.push(front(u, y0));
      b.push(front(u, y1));
    }
    const band = `${smooth(a)}L${smooth([...b].reverse()).slice(1)}Z`;
    return P(band, 'pf k', 1) + hatch(band, ctx.H('xd'));
  };
  out += hoop(96, 103) + hoop(132, 139) + hoop(160, 166);
  out += P(body, 'k', 1.5);
  // Rim and the mash inside.
  out += P(ellipse(cx, topY, rTop, ry), 'pf k', 1.5);
  const mash = ellipse(cx, topY + 2.5, rTop - 7, ry - 3.4);
  out += P(mash, 'af') + hatch(mash, ctx.H('h'), { opacity: 0.7 });
  out += stipple(ctx, cx - rTop, topY - ry, cx + rTop, topY + ry, 60, 0.8, mash);
  out += P(mash, 'k', 1);
  // Paddle (oar) resting in the mash.
  const handle = `M118 74L172 10L177 14L123 78Z`;
  out += P(handle, 'pf') + hatch(`M120.5 76L174.5 12L177 14L123 78Z`, ctx.H('xd')) + P(handle, 'k', 1.2);
  out += P(`M168 18l6 5`, 'k', 1.4);
  // Steam.
  out += P(`M70 64c-5-5 3-9-2-14s3-10-1-14M96 60c-4-4 3-8-1-12s2-8-1-11M84 52c-3-3 2-6-1-9`, 'k', 0.85);
  // Tap at the front.
  out += P(`M100 150h12v6h-6v8`, 'k', 2.4);
  return out;
}

/* Cylindroconical fermenter -------------------------------------------------------- */
export function fermenter(ctx: Ctx): string {
  let out = floor(ctx, 188);
  const cx = 92;
  const hw = 44;
  const top = 44;
  const shoulder = 126;
  const apex = 168;
  // Legs and braces (behind the tank).
  out += P(`M54 120L44 188M130 120L140 188M92 150V188`, 'k', 3);
  out += P(`M48 160L92 168L136 160`, 'k', 1.4);
  const tank = `M${cx - hw} ${top}L${cx - hw} ${shoulder}L${cx - 6} ${apex}H${cx + 6}L${cx + hw} ${shoulder}L${cx + hw} ${top}C${cx + hw} 30 ${cx - hw} 30 ${cx - hw} ${top}Z`;
  out += P(tank, 'pf');
  out += contour(ctx, 'tank', tank, cx - hw, cx + hw, 30, apex, { light: 0.28, lines: 26, sw: 0.7 });
  // Cooling jackets with dimples.
  for (const [y0, y1] of [
    [58, 74],
    [96, 112],
  ]) {
    const jacket = `M${cx - hw} ${y0}H${cx + hw}V${y1}H${cx - hw}Z`;
    out += P(jacket, 'pf') + hatch(jacket, ctx.H('h'));
    let dimples = '';
    for (let row = 0; row < 3; row++) {
      for (let i = 0; i < 9; i++) {
        const u = lerp(-0.88, 0.88, (i + (row % 2) * 0.5) / 9);
        dimples += circle(cx + u * hw, y0 + 3.5 + row * 4.5, 1.1);
      }
    }
    out += P(dimples, 'pf k', 0.5) + P(jacket, 'k', 1);
  }
  out += P(tank, 'k', 1.5);
  out += P(`M${cx - hw} ${shoulder}H${cx + hw}`, 'k', 1);
  // Fittings: manway, sample valve, racking arm and the outlet.
  out += P(ellipse(cx + 18, 138, 7, 5), 'pf k', 1.1);
  out += P(`M${cx - hw} 86h-10v6`, 'k', 2.2) + P(circle(cx - hw - 10, 94, 2.2), 'kf');
  out += P(`M${cx} ${apex}V178M${cx - 8} 178h16`, 'k', 2.4);
  // Blow-off hose into a bucket with bubbles.
  out += P(smooth([[cx + 10, 30], [cx + 20, 14], [150, 12], [170, 40], [172, 150], [168, 168]]), 'k', 2.6) + P(smooth([[cx + 10, 30], [cx + 20, 14], [150, 12], [170, 40], [172, 150], [168, 168]]), 'ps', 1);
  const bucket = `M150 160H190L186 188H154Z`;
  out += P(bucket, 'pf') + hatch(`M174 160H190L186 188H170Z`, ctx.H('h')) + P(bucket, 'k', 1.2) + P(ellipse(170, 160, 20, 4), 'k', 1);
  let bubbles = '';
  for (const [x, y, r] of [
    [164, 150, 3],
    [170, 142, 2.2],
    [160, 140, 1.6],
    [176, 134, 2.6],
    [166, 128, 1.8],
  ] as const)
    bubbles += circle(x, y, r);
  out += P(bubbles, 'k', 0.8);
  out += P(`M${cx - 6} 30v-6h12v6`, 'k', 1.4);
  return out;
}

/* Glassware: a nonic pint and a tulip of spirit ------------------------------------ */
export function glass(ctx: Ctx): string {
  let out = hatch(ellipse(110, 188, 86, 8), ctx.H('h'));
  // Pint.
  const pint = `M70 186L62 66Q58 58 62 50L64 40H134L136 50Q140 58 136 66L128 186Z`;
  const beer = `M71 182L64 70Q61 62 64 56H134Q137 62 134 70L127 182Z`;
  out += P(pint, 'pf');
  out += P(beer, 'af');
  out += contour(ctx, 'beer', beer, 60, 138, 56, 186, { light: 0.25, lines: 22, sw: 0.65 });
  let bubbles = '';
  for (let i = 0; i < 18; i++) bubbles += circle(lerp(74, 118, ctx.rand()), lerp(80, 176, ctx.rand()), 0.7 + ctx.rand() * 0.9);
  out += P(bubbles, 'ps', 0.8);
  // Foam head, domed and running over the rim.
  const foam = smooth([[63, 58], [62, 44], [72, 34], [88, 30], [104, 32], [120, 29], [134, 36], [138, 48], [136, 58], [138, 72], [133, 76], [129, 64], [116, 60], [100, 61], [82, 59], [66, 60]], true);
  out += P(foam, 'pf k', 1.2);
  let froth = '';
  for (let i = 0; i < 22; i++) froth += circle(lerp(68, 134, ctx.rand()), lerp(36, 58, ctx.rand()), 1 + ctx.rand() * 2.2);
  out += g(P(froth, 'k', 0.6), { 'clip-path': clip(ctx, 'foam', foam) });
  out += P(pint, 'k', 1.5);
  out += P(`M70 70L76 180M78 72L82 178`, 'ps', 2);
  // Tulip glass of spirit.
  const tulip = `M150 150C140 140 140 116 146 100H182C188 116 188 140 178 150C172 155 168 156 166 158V180H178V186H150V180H162V158C160 156 156 155 150 150Z`;
  const dram = `M146 128C146 138 148 146 152 149C158 154 170 154 176 149C180 146 182 138 182 128Z`;
  out += P(tulip, 'pf') + P(dram, 'af') + hatch(dram, ctx.H('h'));
  out += P(tulip, 'k', 1.3) + P(ellipse(164, 100, 18, 3), 'k', 0.9) + P(ellipse(164, 128, 18, 2.8), 'k', 0.8);
  out += P(`M150 108C148 118 148 128 150 138`, 'ps', 1.8);
  return out;
}

/* Bottles: a beer bottle and a squat spirits bottle ---------------------------------- */
export function bottle(ctx: Ctx): string {
  let out = hatch(ellipse(108, 188, 86, 8), ctx.H('h'));
  // Beer bottle.
  const beerB = `M44 186V104C44 92 50 86 58 80C64 74 64 66 64 56V30H80V56C80 66 80 74 86 80C94 86 100 92 100 104V186Z`;
  out += P(beerB, 'af');
  out += contour(ctx, 'bb', beerB, 44, 100, 28, 186, { light: 0.28, lines: 22, sw: 0.65 });
  out += P(beerB, 'k', 1.5);
  out += P(`M62 30H82V22H62Z`, 'pf k', 1.2) + hatch(`M62 30H82V22H62Z`, ctx.H('v'));
  // Its label and neck band.
  const lbl = `M48 120H96V164H48Z`;
  out += P(lbl, 'pf k', 1.1) + P(`M51 123H93V161H51Z`, 'k', 0.6);
  out += P(ellipse(72, 136, 11, 7), 'k', 0.8) + P(`M56 152H88M60 157H84`, 'k', 1.2);
  out += P(`M64 50H80V60H64Z`, 'pf k', 1);
  out += P(`M50 172V180M50 108V116`, 'ps', 2);
  // Spirits bottle.
  const sp = `M118 186V124C118 112 124 106 134 102H138V82H156V102H160C170 106 176 112 176 124V186Z`;
  out += P(sp, 'pf');
  const liquor = `M119 186V132H175V186Z`;
  out += P(liquor, 'af') + contour(ctx, 'sp', liquor, 118, 176, 132, 186, { light: 0.3, lines: 16, sw: 0.65 });
  out += P(sp, 'k', 1.5);
  // Cork stopper.
  out += P(`M134 82H160V72H134Z`, 'pf k', 1.2) + hatch(`M134 82H160V72H134Z`, ctx.H('x'));
  out += P(`M139 72V64H155V72`, 'pf') + P(`M139 72V64H155V72Z`, 'k', 1.1);
  // Arched label.
  const al = `M124 176V146C124 132 136 126 147 126C158 126 170 132 170 146V176Z`;
  out += P(al, 'pf k', 1.1) + P(`M128 172V147C128 136 138 130 147 130C156 130 166 136 166 147V172Z`, 'k', 0.6);
  out += P(`M134 150H160M138 156H156M136 164H158`, 'k', 1.2);
  out += P(`M122 128V180`, 'ps', 2);
  return out;
}

/* Cider press ------------------------------------------------------------------------- */
export function press(ctx: Ctx): string {
  let out = floor(ctx, 188);
  // Posts and top beam.
  const postL = `M36 30H50V172H36Z`;
  const postR = `M150 30H164V172H150Z`;
  const beam = `M26 22H174V42H26Z`;
  for (const part of [postL, postR]) out += P(part, 'pf') + P(part, 'tf', undefined, { opacity: 0.6 });
  out += hatch(`M44 30H50V172H44Z`, ctx.H('xd')) + hatch(`M158 30H164V172H158Z`, ctx.H('xd'));
  out += P(postL, 'k', 1.3) + P(postR, 'k', 1.3);
  out += P(beam, 'pf') + P(beam, 'tf', undefined, { opacity: 0.6 }) + hatch(`M26 34H174V42H26Z`, ctx.H('h')) + P(beam, 'k', 1.3);
  out += P(`M40 26l4 4M156 26l4 4M40 38l4-4M156 38l4-4`, 'k', 1);
  // Screw with its thread.
  const screw = `M94 4H106V92H94Z`;
  out += P(screw, 'pf') + hatch(`M101 4H106V92H101Z`, ctx.H('xd'));
  let thread = '';
  for (let y = 8; y < 90; y += 5) thread += `M94 ${y}L106 ${y + 3}`;
  out += P(thread, 'k', 0.9) + P(screw, 'k', 1.2);
  // Capstan bar.
  out += P(`M58 52H142V58H58Z`, 'pf k', 1.2) + hatch(`M58 55H142V58H58Z`, ctx.H('xd'));
  out += P(circle(56, 55, 4.5), 'pf k', 1.2) + P(circle(144, 55, 4.5), 'pf k', 1.2);
  // Pressing board.
  out += P(`M58 92H142V102H58Z`, 'pf k', 1.2) + hatch(`M58 98H142V102H58Z`, ctx.H('xd'));
  // The "cheese": layers of pomace wrapped in cloth, separated by racks.
  for (let i = 0; i < 4; i++) {
    const y = 102 + i * 12;
    const layer = smooth([[60, y + 1], [62, y + 6], [58, y + 11], [100, y + 12.5], [142, y + 11], [138, y + 6], [140, y + 1], [100, y]], true);
    out += P(layer, 'af') + hatch(layer, ctx.H('r'), { opacity: 0.7 }) + P(layer, 'k', 1);
    out += P(`M64 ${y + 11.6}H136`, 'k', 1.6);
  }
  // Tray, spout and juice.
  const tray = `M28 150H172V166H28Z`;
  out += P(tray, 'pf') + hatch(`M28 158H172V166H28Z`, ctx.H('x')) + P(tray, 'k', 1.3);
  out += P(`M172 156H186L190 160`, 'k', 3.4);
  out += P(`M189 162C189 168 190 172 190 176`, 'a', 2) + P(`M186 172L188 176`, 'a', 1);
  const pail = `M176 176H200L198 194H178Z`;
  out += P(pail, 'pf') + P(`M178 180H198L197 194H179Z`, 'af') + P(pail, 'k', 1.2);
  // Apples waiting their turn.
  for (const [x, y, r] of [
    [16, 180, 8],
    [30, 182, 7],
  ] as const) {
    out += P(circle(x, y, r), 'af') + hatch(`${circle(x, y, r)}${circle(x - 2, y - 2, r * 0.8)}`, ctx.H('hd'), { 'fill-rule': 'evenodd' }) + P(circle(x, y, r), 'k', 1.1);
    out += P(`M${x} ${y - r}l1 -4`, 'k', 1.2);
  }
  return out;
}

/* Wheat ear used as a tiny list bullet elsewhere, and a sheaf of rye for spirits. */
export function rye(ctx: Ctx): string {
  let out = '';
  const ears: [number, number][] = [
    [-30, 60],
    [-14, 66],
    [0, 72],
    [14, 66],
    [30, 60],
  ];
  for (const [a, len] of ears) {
    const ang = deg(a);
    const bottom: Pt = [100 + Math.sin(ang) * 40, 150 - Math.cos(ang) * 40];
    out += P(seg([100, 196], bottom), 'k', 1.2);
    const dir: Pt = [Math.sin(ang), -Math.cos(ang)];
    const perp: Pt = [Math.cos(ang), Math.sin(ang)];
    let awns = '';
    let kernels = '';
    for (let k = 0; k < 12; k++) {
      const t = 0.04 + (k / 11) * 0.88;
      const side = k % 2 ? 1 : -1;
      const base: Pt = [bottom[0] + dir[0] * len * t, bottom[1] + dir[1] * len * t];
      const size = 9 * (1 - t * 0.25);
      const tip: Pt = [base[0] + dir[0] * size + perp[0] * side * 3, base[1] + dir[1] * size + perp[1] * side * 3];
      const sh = leaf(base, tip, 2.2, 0.5);
      kernels += P(sh, 'pf') + (side > 0 ? hatch(sh, ctx.H('h')) : '') + P(sh, 'k', 0.8);
      awns += seg(tip, [tip[0] + dir[0] * 26 + perp[0] * side * 4, tip[1] + dir[1] * 26 + perp[1] * side * 4]);
    }
    out += P(awns, 'k', 0.5) + kernels;
  }
  const tie = `M86 172C94 168 106 168 114 172L113 180C105 176 95 176 87 180Z`;
  out += P(tie, 'af k', 1);
  return out;
}
