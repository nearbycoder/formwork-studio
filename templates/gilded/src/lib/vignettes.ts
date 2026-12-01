/**
 * Gilded's illustrated art deco vignettes.
 *
 * Each vignette is an original, code-drawn scene on a 400×500 canvas. Shapes
 * carry class names (v-gold, v-line, v-mid…) that src/components/Vignette.astro
 * colours from the theme tokens, so every picture follows the colour preset
 * and light/dark mode. Content files pick a vignette by name, e.g.
 * `vignette: chandelier`.
 */
import {
  arc,
  archway,
  circle,
  diamond,
  ellipse,
  fan,
  hash,
  poly,
  r2,
  rays,
  rect,
  rng,
  scallops,
  sparkle,
  steppedArch,
  sunburst,
  wedges,
  zigzag,
} from './geometry';

export const vignetteNames = [
  'chandelier',
  'fountain',
  'gate',
  'glasshouse',
  'library',
  'champagne',
  'cocktail',
  'cake',
  'rings',
  'skyline',
  'fireworks',
  'facade',
  'bouquet',
  'gramophone',
] as const;
export type VignetteName = (typeof vignetteNames)[number];

export const W = 400;
export const H = 500;

const p = (cls: string, d: string, extra = '') => `<path class="${cls}" d="${d}"${extra}/>`;

/** Twinkling stars at stable positions derived from a seed. */
function stars(seed: string, count: number, area: [number, number, number, number], size = [3, 7]): string {
  const rand = rng(hash(seed));
  const [x0, y0, x1, y1] = area;
  let d = '';
  for (let i = 0; i < count; i++) {
    const x = x0 + rand() * (x1 - x0);
    const y = y0 + rand() * (y1 - y0);
    d += sparkle(r2(x), r2(y), size[0] + rand() * (size[1] - size[0]));
  }
  return p('v-ivory', d);
}

/** A crescent moon. */
function crescent(cx: number, cy: number, radius: number): string {
  const r = radius;
  return `M${cx} ${cy - r}A${r} ${r} 0 1 0 ${cx} ${cy + r}A${r * 0.78} ${r * 0.78} 0 1 1 ${cx} ${cy - r}Z`;
}

/** Fluting: evenly spaced vertical lines inside a box. */
function flutes(x: number, y: number, w: number, h: number, count: number): string {
  let d = '';
  for (let i = 1; i < count; i++) {
    const fx = r2(x + (w / count) * i);
    d += `M${fx} ${y}V${y + h}`;
  }
  return d;
}

/** A stepped plinth: stacked rectangles, widest at the bottom. */
function plinth(cx: number, bottom: number, widths: number[], stepH: number): string {
  return widths.map((w, i) => rect(cx - w / 2, bottom - stepH * (i + 1), w, stepH)).join('');
}

/** A conical topiary on a stepped planter. */
function topiary(cx: number, bottom: number, scale = 1): string {
  const s = scale;
  const tiers = [
    [cx - 26 * s, bottom - 40 * s, cx + 26 * s],
    [cx - 20 * s, bottom - 74 * s, cx + 20 * s],
    [cx - 13 * s, bottom - 104 * s, cx + 13 * s],
  ];
  const foliage = tiers
    .map(([l, y, rr], i) => poly([[l, y], [cx, y - (34 - i * 4) * s], [rr, y]]))
    .join('');
  return (
    p('v-mid', foliage) +
    p('v-hair', foliage) +
    p('v-gold', plinth(cx, bottom, [34 * s, 26 * s], 10 * s) + rect(cx - 2 * s, bottom - 42 * s, 4 * s, 4 * s))
  );
}

function glow(id: string, cx: number, cy: number, radius = 0.62): string {
  return `<defs><radialGradient id="${id}" cx="${cx / W}" cy="${cy / H}" r="${radius}"><stop offset="0" class="v-glow-a"/><stop offset="1" class="v-glow-b"/></radialGradient></defs><rect width="${W}" height="${H}" class="v-ground"/><rect width="${W}" height="${H}" fill="url(#${id})"/>`;
}

/** Thin inner frame with square notched corners — every vignette gets one. */
function frame(): string {
  const i = 14;
  const n = 12;
  const w = W - i * 2;
  const h = H - i * 2;
  const outline = poly([
    [i + n, i],
    [i + w - n, i],
    [i + w - n, i + n],
    [i + w, i + n],
    [i + w, i + h - n],
    [i + w - n, i + h - n],
    [i + w - n, i + h],
    [i + n, i + h],
    [i + n, i + h - n],
    [i, i + h - n],
    [i, i + n],
    [i + n, i + n],
  ]);
  const corners = [
    diamond(i + n / 2, i + n / 2, 6, 6),
    diamond(i + w - n / 2, i + n / 2, 6, 6),
    diamond(i + n / 2, i + h - n / 2, 6, 6),
    diamond(i + w - n / 2, i + h - n / 2, 6, 6),
  ].join('');
  return p('v-frame', outline) + p('v-gold', corners);
}

type Scene = (id: string) => string;

const scenes: Record<VignetteName, Scene> = {
  chandelier: (id) => {
    const drops: string[] = [];
    const crystals: string[] = [];
    for (let x = 86; x <= 314; x += 16) {
      const dx = Math.abs(x - 200);
      const top = 262 + 20 * Math.sqrt(Math.max(0, 1 - (dx / 128) ** 2));
      const len = 46 - dx / 6;
      drops.push(`M${x} ${r2(top)}V${r2(top + len)}`);
      crystals.push(diamond(x, r2(top + len + 6), 6, 12));
    }
    for (let x = 146; x <= 254; x += 12) {
      const dx = Math.abs(x - 200);
      const top = 170 + 11 * Math.sqrt(Math.max(0, 1 - (dx / 62) ** 2));
      const len = 30 - dx / 5;
      drops.push(`M${x} ${r2(top)}V${r2(top + len)}`);
      crystals.push(diamond(x, r2(top + len + 5), 5, 10));
    }
    const arms = [
      'M200 252C232 254 270 252 284 222',
      'M200 252C168 254 130 252 116 222',
      'M200 244C250 246 316 246 326 206',
      'M200 244C150 246 84 246 74 206',
    ].join('');
    const cups = [116, 284, 74, 326]
      .map((x, i) => {
        const y = i < 2 ? 222 : 206;
        return poly([[x - 10, y], [x + 10, y], [x + 6, y + 8], [x - 6, y + 8]]);
      })
      .join('');
    const candles = [116, 284, 74, 326]
      .map((x, i) => rect(x - 3, (i < 2 ? 222 : 206) - 22, 6, 22))
      .join('');
    const flames = [116, 284, 74, 326]
      .map((x, i) => {
        const y = (i < 2 ? 222 : 206) - 24;
        return `M${x} ${y}c-5-6-4-12 0-18c4 6 5 12 0 18Z`;
      })
      .join('');
    return (
      glow(id, 200, 210) +
      p('v-ray', sunburst(200, 180, 70, 360, 36, -180, 180, 0.42)) +
      p('v-hair', arc(200, -6, 74, 90, 270) + arc(200, -6, 60, 90, 270) + scallops(126, -6, 148, 12, false)) +
      p('v-line', 'M200 0V96') +
      p('v-hair', [20, 38, 56, 74].map((y) => ellipse(200, y, 4, 8)).join('')) +
      p('v-gold', rect(184, 94, 32, 8) + rect(190, 102, 20, 8) + diamond(200, 140, 34, 64) + rect(196, 150, 8, 150)) +
      p('v-shade', diamond(200, 140, 18, 38)) +
      p('v-line', ellipse(200, 170, 62, 11) + arms) +
      p('v-line', ellipse(200, 262, 128, 20)) +
      p('v-hair', drops.join('')) +
      p('v-pale', crystals.join('') + flames) +
      p('v-gold', cups + diamond(200, 300, 26, 44)) +
      p('v-ivory', candles + diamond(200, 338, 12, 22) + `M200 352c-6 8-6 16 0 22c6-6 6-14 0-22Z`) +
      p('v-shade', rect(0, 432, W, H - 432)) +
      p(
        'v-hair',
        [-300, -200, -100, 0, 100, 200, 300, 400, 500, 600, 700]
          .map((x) => `M${x} ${H}L${r2(200 + (x - 200) * 0.32)} 432`)
          .join('') + 'M0 432H400M0 446H400M0 466H400',
      ) +
      stars(`${id}-c`, 10, [40, 60, 360, 400])
    );
  },

  fountain: (id) => {
    const balusters: string[] = [];
    for (let x = 22; x < W; x += 22) {
      if (x > 120 && x < 280) continue;
      balusters.push(`M${x - 5} 336h10l-3 10c5 4 5 12 0 16l3 10h-10l3-10c-5-4-5-12 0-16Z`);
    }
    const jets: string[] = [];
    [26, 44, 62, 80].forEach((spread, i) => {
      const lift = 70 - i * 10;
      jets.push(`M200 214Q${200 - spread} ${214 - lift} ${r2(200 - spread * 1.55)} ${300 - i * 3}`);
      jets.push(`M200 214Q${200 + spread} ${214 - lift} ${r2(200 + spread * 1.55)} ${300 - i * 3}`);
    });
    const cascade = [
      'M136 302Q118 334 112 400',
      'M148 306Q134 340 130 400',
      'M264 302Q282 334 288 400',
      'M252 306Q266 340 270 400',
    ].join('');
    const ribs: string[] = [];
    for (let i = 0; i <= 10; i++) {
      const x = 134 + i * 13.2;
      ribs.push(`M200 328L${r2(x)} 302`);
    }
    return (
      glow(id, 200, 230) +
      p('v-ray', sunburst(200, 214, 50, 330, 26, -100, 100, 0.5)) +
      p('v-mid', rect(0, 326, 120, 8) + rect(280, 326, 120, 8) + rect(0, 372, 120, 6) + rect(280, 372, 120, 6)) +
      p('v-mid', balusters.join('')) +
      p('v-hair', balusters.join('')) +
      topiary(62, 326, 1.1) +
      topiary(338, 326, 1.1) +
      p('v-shade', rect(0, 420, W, 80)) +
      p('v-mid', 'M50 404V432Q200 476 350 432V404Z') +
      p('v-line', 'M50 404V432Q200 476 350 432V404') +
      p('v-ray', ellipse(200, 404, 150, 24)) +
      p('v-line', ellipse(200, 404, 150, 24)) +
      p('v-mid', rect(184, 312, 32, 92) + 'M128 300Q200 352 272 300Z' + 'M160 240Q200 268 240 240Z') +
      p('v-hair', flutes(184, 312, 32, 92, 4) + ribs.join('')) +
      p('v-line', rect(184, 312, 32, 92) + 'M128 300Q200 352 272 300Z' + 'M160 240Q200 268 240 240Z') +
      p('v-gold', plinth(200, 404, [56, 44], 8) + rect(194, 244, 12, 58) + diamond(200, 222, 14, 26)) +
      p('v-pale-line', jets.join('')) +
      p('v-water', cascade) +
      stars(`${id}-f`, 8, [40, 40, 360, 200])
    );
  },

  gate: (id) => {
    const bars: string[] = [];
    for (let x = 92; x <= 308; x += 14) {
      const dx = x - 200;
      const top = 240 - Math.sqrt(Math.max(0, 120 ** 2 - dx ** 2));
      bars.push(`M${x} ${r2(top)}V486`);
    }
    return (
      glow(id, 200, 300, 0.55) +
      p('v-ray', 'M176 486L196 330H204L224 486Z') +
      p('v-mid', 'M0 486V300Q40 288 80 300V486Z' + 'M400 486V300Q360 288 320 300V486Z') +
      p('v-hair', scallops(0, 300, 80, 4) + scallops(320, 300, 80, 4)) +
      p('v-pale', crescent(322, 92, 22)) +
      p('v-mid', rect(36, 150, 48, 336) + rect(316, 150, 48, 336)) +
      p('v-line', rect(36, 150, 48, 336) + rect(316, 150, 48, 336)) +
      p('v-hair', flutes(36, 176, 48, 290, 4) + flutes(316, 176, 48, 290, 4)) +
      p('v-gold', plinth(60, 150, [58, 50, 42], 8) + plinth(340, 150, [58, 50, 42], 8) + circle(60, 110, 13) + circle(340, 110, 13)) +
      p('v-line', archway(200, 486, 240, 366, true)) +
      p('v-hair', bars.join('')) +
      p('v-line', 'M196 240V486M204 240V486M80 330H320M80 470H320') +
      p('v-line', zigzag(80, 380, 240, 22, 12) + zigzag(80, 406, 240, 22, 12)) +
      p('v-gold', sunburst(200, 240, 30, 112, 18, -90, 90, 0.38)) +
      p('v-gold', 'M170 240A30 30 0 0 1 230 240Z') +
      p('v-line', arc(200, 240, 116, -90, 90)) +
      p('v-shade', rect(14, 486, 372, 14)) +
      stars(`${id}-g`, 7, [40, 30, 280, 110])
    );
  },

  glasshouse: (id) => {
    const mullions: string[] = [];
    for (let x = 140; x <= 260; x += 20) mullions.push(`M${x} 210V430`);
    const wing = (x0: number) => {
      let d = '';
      for (let x = x0 + 18; x < x0 + 90; x += 18) d += `M${x} 262V430`;
      for (let y = 292; y < 430; y += 34) d += `M${x0} ${y}H${x0 + 90}`;
      return d;
    };
    const fruit = (cx: number, cy: number, rad: number, seed: string) => {
      const rand = rng(hash(seed));
      let d = '';
      for (let i = 0; i < 9; i++) {
        const a = rand() * 360;
        const rr = rand() * rad * 0.75;
        const x = cx + Math.sin((a * Math.PI) / 180) * rr;
        const y = cy - Math.cos((a * Math.PI) / 180) * rr;
        d += circle(r2(x), r2(y), 3.2);
      }
      return d;
    };
    const tree = (cx: number, cy: number, rad: number, bottom: number) =>
      p('v-mid', circle(cx, cy, rad)) +
      p('v-hair', circle(cx, cy, rad) + `M${cx} ${cy + rad}V${bottom - 16}`) +
      p('v-pale', fruit(cx, cy, rad, `${id}-${cx}`)) +
      p('v-gold', poly([[cx - 16, bottom - 16], [cx + 16, bottom - 16], [cx + 11, bottom], [cx - 11, bottom]]));
    return (
      glow(id, 200, 250) +
      p('v-ray', sunburst(200, 210, 90, 330, 30, -90, 90, 0.4)) +
      p('v-glass', archway(200, 430, 160, 300) + rect(30, 262, 90, 168) + rect(280, 262, 90, 168)) +
      p('v-hair', rays(200, 210, 16, 80, 9, -90, 90) + mullions.join('') + 'M120 330H280M120 380H280' + wing(30) + wing(280)) +
      p('v-line', archway(200, 430, 160, 300) + rect(30, 262, 90, 168) + rect(280, 262, 90, 168) + arc(200, 210, 16, -90, 90)) +
      p('v-gold', 'M24 262H126V254H24ZM274 262H376V254H274Z' + diamond(200, 124, 12, 22) + rect(198, 108, 4, 8)) +
      p('v-line', scallops(24, 254, 102, 6) + scallops(274, 254, 102, 6)) +
      tree(200, 340, 42, 430) +
      tree(75, 360, 24, 430) +
      tree(325, 360, 24, 430) +
      p('v-shade', rect(0, 430, W, 70)) +
      p('v-hair', 'M0 444H400M40 458H360M80 472H320') +
      stars(`${id}-o`, 8, [30, 40, 370, 200])
    );
  },

  library: (id) => {
    const rand = rng(hash(`${id}-books`));
    let books = '';
    let gilt = '';
    const shelves = [76, 146, 216, 286, 356, 426];
    for (const [x0, x1] of [
      [28, 126],
      [274, 372],
    ]) {
      for (let s = 1; s < shelves.length; s++) {
        let x = x0 + 2;
        const base = shelves[s];
        while (x < x1 - 6) {
          const w = 6 + Math.floor(rand() * 7);
          const h = 40 + Math.floor(rand() * 22);
          if (x + w > x1 - 2) break;
          const r = rect(x, base - h, w - 1, h);
          if (rand() < 0.22) gilt += r;
          else books += r;
          x += w;
        }
      }
    }
    const shelfLines = shelves.map((y) => `M24 ${y}H130M270 ${y}H376`).join('');
    const rug = poly([[96, 456], [304, 456], [352, 500], [48, 500]]);
    let rugDiamonds = '';
    for (let x = 96; x <= 304; x += 26) rugDiamonds += diamond(x, 478, 22, 22);
    return (
      glow(id, 200, 230) +
      p('v-mid', books) +
      p('v-gold', gilt) +
      p('v-hair', books) +
      p('v-line', shelfLines + rect(24, 56, 106, 400) + rect(270, 56, 106, 400)) +
      p('v-gold', plinth(77, 56, [118, 104, 86], 7) + plinth(323, 56, [118, 104, 86], 7)) +
      p('v-ray', circle(200, 196, 46)) +
      p('v-gold', sunburst(200, 196, 50, 84, 28, -180, 180, 0.5)) +
      p('v-line', circle(200, 196, 46) + circle(200, 196, 38)) +
      p('v-mid', rect(152, 306, 96, 150)) +
      p('v-line', rect(152, 306, 96, 150) + flutes(152, 306, 96, 150, 2)) +
      p('v-shade', archway(200, 456, 60, 86)) +
      p('v-gold', rect(136, 298, 128, 10) + rect(144, 290, 112, 8) + plinth(200, 456, [118], 6)) +
      p('v-pale', 'M186 452c-6-14 2-22 6-34c4 10 10 18 6 34ZM202 452c-4-18 4-28 10-40c4 14 8 26 2 40ZM176 452c-2-8 2-14 4-20c4 8 6 14 2 20Z') +
      p('v-pale', poly([[150, 268], [170, 268], [176, 284], [144, 284]]) + poly([[230, 268], [250, 268], [256, 284], [224, 284]])) +
      p('v-gold', rect(158, 284, 4, 6) + rect(238, 284, 4, 6)) +
      p('v-mid', rug) +
      p('v-hair', rug + rugDiamonds)
    );
  },

  champagne: (id) => {
    let foot = '';
    let stems = '';
    let bowls = '';
    let wine = '';
    const pour: string[] = [];
    for (let row = 0; row < 4; row++) {
      const count = 4 - row;
      const base = 436 - row * 52;
      for (let i = 0; i < count; i++) {
        const cx = 200 + (i - (count - 1) / 2) * 80;
        foot += ellipse(cx, base, 20, 4);
        stems += `M${cx} ${base}V${base - 24}`;
        bowls += `M${cx - 38} ${base - 48}Q${cx} ${base - 10} ${cx + 38} ${base - 48}Z`;
        wine += `M${cx - 31} ${base - 43}Q${cx} ${base - 18} ${cx + 31} ${base - 43}Z`;
        if (row > 0) {
          pour.push(`M${cx - 36} ${base - 47}Q${cx - 44} ${base - 30} ${cx - 42} ${base}`);
          pour.push(`M${cx + 36} ${base - 47}Q${cx + 44} ${base - 30} ${cx + 42} ${base}`);
        }
      }
    }
    const rand = rng(hash(`${id}-bubbles`));
    let bubbles = '';
    for (let i = 0; i < 16; i++) bubbles += circle(r2(176 + rand() * 48), r2(150 + rand() * 120), r2(1.6 + rand() * 2.6));
    return (
      glow(id, 200, 300) +
      p('v-ray', sunburst(200, 300, 60, 380, 40, -180, 180, 0.42)) +
      p('v-mid', 'M36 440H364V500H36Z') +
      p('v-line', 'M30 440H370' + zigzag(36, 452, 328, 14, 16)) +
      p('v-hair', scallops(36, 500, 328, 16, false)) +
      p('v-gold', foot) +
      p('v-line', stems) +
      p('v-pale', bowls) +
      p('v-gold', wine) +
      p('v-line', bowls) +
      p('v-water', pour.join('')) +
      p('v-ivory', bubbles) +
      stars(`${id}-s`, 9, [40, 40, 360, 220])
    );
  },

  cocktail: (id) => {
    return (
      glow(id, 200, 220) +
      p('v-ray', sunburst(200, 220, 80, 380, 32, -180, 180, 0.45)) +
      p('v-shade', rect(0, 410, W, 90)) +
      p('v-line', 'M0 410H400' + zigzag(20, 428, 360, 18, 18) + zigzag(20, 452, 360, 18, 18)) +
      p('v-pale', poly([[106, 140], [294, 140], [200, 262]])) +
      p('v-gold', poly([[124, 158], [276, 158], [200, 254]])) +
      p('v-line', poly([[106, 140], [294, 140], [200, 262]])) +
      p('v-line', 'M200 262V386', ' style="stroke-width:4"') +
      p('v-gold', ellipse(200, 390, 62, 10)) +
      p('v-hair', 'M248 112L176 222') +
      p('v-mid', circle(194, 198, 13)) +
      p('v-line', circle(194, 198, 13)) +
      p('v-pale', circle(198, 194, 4.5)) +
      p('v-ivory', 'M118 146L190 236L186 240L112 148Z') +
      p('v-gold', ellipse(84, 404, 16, 3) + ellipse(316, 404, 16, 3)) +
      p('v-line', 'M84 404V384M316 404V384' + 'M62 362Q84 392 106 362ZM294 362Q316 392 338 362Z') +
      p('v-gold', 'M66 365Q84 386 102 365ZM298 365Q316 386 334 365Z') +
      stars(`${id}-m`, 9, [40, 40, 360, 330])
    );
  },

  cake: (id) => {
    const tiers = [
      { w: 200, h: 68 },
      { w: 160, h: 60 },
      { w: 120, h: 54 },
      { w: 84, h: 48 },
    ];
    let y = 426;
    let body = '';
    let gold = '';
    let lines = '';
    let hair = '';
    tiers.forEach((t, i) => {
      const x = 200 - t.w / 2;
      const top = y - t.h;
      body += rect(x, top, t.w, t.h);
      if (i === 0) {
        lines += zigzag(x + 8, top + 22, t.w - 16, 18, 10);
        for (let k = 0; k < 20; k++) gold += circle(x + 5 + k * ((t.w - 10) / 19), y - 6, 2.6);
      } else if (i === 1) {
        lines += scallops(x, top + 6, t.w, 8, false);
        for (let k = 0; k < 8; k++) gold += diamond(x + 10 + k * ((t.w - 20) / 7), top + 34, 8, 12);
      } else if (i === 2) {
        hair += flutes(x, top + 8, t.w, t.h - 16, 12);
      } else {
        for (let k = 0; k < 4; k++) hair += fan(x + 10.5 + k * 21, y - 8, 9, 5, -90, 90, 0.2);
      }
      gold += rect(x - 3, top - 4, t.w + 6, 5);
      y = top - 4;
    });
    return (
      glow(id, 200, 230) +
      p('v-ray', sunburst(200, 150, 50, 370, 34, -180, 180, 0.4)) +
      p('v-shade', rect(0, 452, W, 48)) +
      p('v-gold', plinth(200, 452, [196, 150], 8) + rect(188, 434, 24, 2)) +
      p('v-pale', body) +
      p('v-line', body + lines) +
      p('v-hair', hair) +
      p('v-gold', gold) +
      p('v-gold', `M${200 - 30} ${y}A30 30 0 0 1 ${200 + 30} ${y}Z`) +
      p('v-line', fan(200, y, 40, 9, -90, 90, 0.75)) +
      p('v-ivory', diamond(200, y - 52, 10, 18)) +
      stars(`${id}-k`, 9, [40, 40, 360, 240])
    );
  },

  rings: (id) => {
    const ringA = circle(168, 286, 72) + circle(168, 286, 60);
    const ringB = circle(232, 286, 72) + circle(232, 286, 60);
    return (
      glow(id, 200, 270) +
      p('v-ray', sunburst(200, 270, 120, 380, 40, -180, 180, 0.42)) +
      p('v-gold', sunburst(200, 270, 132, 162, 56, -180, 180, 0.3, 0.6)) +
      `<defs><clipPath id="${id}-clip"><rect x="160" y="200" width="80" height="60"/></clipPath></defs>` +
      p('v-gold', ringA, ' fill-rule="evenodd"') +
      p('v-line', ringA) +
      p('v-pale', ringB, ' fill-rule="evenodd"') +
      p('v-line', ringB) +
      `<g clip-path="url(#${id}-clip)">${p('v-gold', ringA, ' fill-rule="evenodd"')}${p('v-line', ringA)}</g>` +
      p('v-gold', rect(156, 204, 4, 12) + rect(176, 204, 4, 12)) +
      p('v-ivory', poly([[146, 190], [190, 190], [202, 202], [168, 236], [134, 202]])) +
      p('v-hair', 'M134 202H202M146 190L156 202L168 236L180 202L190 190M156 202L168 190L180 202') +
      p('v-line', poly([[146, 190], [190, 190], [202, 202], [168, 236], [134, 202]])) +
      p('v-ivory', sparkle(214, 176, 10) + sparkle(120, 184, 7) + sparkle(250, 214, 6)) +
      stars(`${id}-r`, 6, [40, 40, 360, 140])
    );
  },

  skyline: (id) => {
    const rand = rng(hash(`${id}-windows`));
    let lit = '';
    const tower = (x: number, w: number, top: number, cols: number) => {
      for (let c = 0; c < cols; c++) {
        for (let y = top + 24; y < 470; y += 16) {
          if (rand() < 0.42) lit += rect(x + 7 + c * ((w - 14) / cols), y, Math.max(3, (w - 14) / cols - 4), 7);
        }
      }
    };
    const centre = steppedArch(200, 486, 100, 340, 4, 9, 22);
    const leftT = steppedArch(118, 486, 64, 230, 3, 7, 16);
    const rightT = steppedArch(282, 486, 64, 230, 3, 7, 16);
    const farL = steppedArch(48, 486, 56, 150, 2, 7, 12);
    const farR = steppedArch(352, 486, 56, 150, 2, 7, 12);
    tower(150, 100, 146, 5);
    tower(86, 64, 256, 3);
    tower(250, 64, 256, 3);
    tower(20, 56, 336, 2);
    tower(324, 56, 336, 2);
    return (
      glow(id, 200, 180, 0.7) +
      p('v-beam', 'M120 500L60 0H96Z' + 'M280 500L340 0H304Z') +
      p('v-ray', circle(200, 214, 118)) +
      p('v-ray', sunburst(200, 214, 124, 200, 30, -90, 90, 0.45)) +
      stars(`${id}-k`, 14, [30, 30, 370, 250], [2, 5]) +
      p('v-mid', farL + farR + leftT + rightT) +
      p('v-hair', farL + farR + leftT + rightT) +
      p('v-shade', centre) +
      p('v-line', centre + 'M200 146V58' + flutes(150, 170, 100, 316, 6)) +
      p('v-gold', diamond(200, 70, 10, 26) + diamond(200, 108, 14, 20)) +
      p('v-pale', lit) +
      p('v-gold', rect(14, 486, 372, 6))
    );
  },

  fireworks: (id) => {
    const burst = (cx: number, cy: number, r: number, count: number, cls: string, offset = 0) => {
      let tips = '';
      for (let i = 0; i < count; i++) {
        const deg = (360 / count) * i + offset;
        const a = (deg * Math.PI) / 180;
        tips += circle(r2(cx + Math.sin(a) * (r + 6)), r2(cy - Math.cos(a) * (r + 6)), 2.4);
      }
      return p(cls, rays(cx, cy, r * 0.28, r, count + 1, offset, 360 + offset)) + p('v-ivory', tips);
    };
    const roof =
      'M20 486V396H64V382H92V396H140V350L160 330H178V310H222V330H240L260 350V396H308V382H336V396H380V486Z';
    let windows = '';
    for (const x of [36, 60, 104, 124, 270, 290, 330, 354]) windows += rect(x, 412, 10, 18);
    for (const x of [168, 186, 206, 224]) windows += rect(x, 362, 8, 26);
    windows += archway(200, 486, 26, 44);
    return (
      glow(id, 200, 160, 0.7) +
      stars(`${id}-n`, 18, [30, 30, 370, 300], [1.5, 4]) +
      p('v-water', 'M200 486Q196 380 200 268M90 486Q94 400 96 300M310 486Q306 400 304 300', ' stroke-dasharray="2 7"') +
      burst(200, 168, 108, 30, 'v-line') +
      burst(200, 168, 56, 18, 'v-pale-line', 10) +
      burst(96, 262, 62, 20, 'v-pale-line') +
      burst(304, 262, 62, 20, 'v-pale-line') +
      burst(126, 98, 34, 14, 'v-line', 6) +
      burst(276, 92, 40, 16, 'v-line', 4) +
      p('v-shade', roof) +
      p('v-hair', roof) +
      p('v-pale', windows) +
      p('v-gold', diamond(200, 300, 10, 20) + rect(198, 308, 4, 4))
    );
  },

  facade: (id) => {
    let windows = '';
    for (const x of [158, 190, 222]) windows += archway(x + 10, 300, 20, 74);
    for (const x of [158, 222]) windows += archway(x + 10, 396, 20, 74);
    for (const x0 of [52, 278]) {
      for (let c = 0; c < 3; c++) {
        windows += rect(x0 + 8 + c * 24, 296, 14, 30);
        windows += rect(x0 + 8 + c * 24, 354, 14, 30);
      }
    }
    const block = steppedArch(200, 440, 128, 300, 3, 12, 18);
    const door = steppedArch(200, 440, 46, 72, 2, 6, 8);
    return (
      glow(id, 200, 210) +
      p('v-ray', sunburst(200, 160, 70, 360, 36, -110, 110, 0.42)) +
      p('v-pale', crescent(74, 96, 18)) +
      stars(`${id}-e`, 10, [40, 40, 360, 220], [2, 6]) +
      p('v-mid', rect(44, 270, 92, 170) + rect(264, 270, 92, 170)) +
      p('v-hair', rect(44, 270, 92, 170) + rect(264, 270, 92, 170) + 'M40 270H140M260 270H360M40 264H140M260 264H360') +
      p('v-shade', block) +
      p('v-line', block + 'M146 230V440M254 230V440') +
      p('v-line', 'M200 140V72') +
      p('v-gold', diamond(200, 80, 10, 24) + rect(186, 138, 28, 4)) +
      p('v-pale', windows) +
      p('v-mid', door) +
      p('v-line', door + rays(200, 386, 6, 18, 7, -90, 90)) +
      p('v-gold', plinth(200, 452, [110, 84, 60], 4)) +
      topiary(26, 440, 0.6) +
      topiary(374, 440, 0.6) +
      topiary(150, 440, 0.45) +
      topiary(250, 440, 0.45) +
      p('v-mid', rect(14, 452, 372, 34)) +
      p('v-hair', diamond(110, 469, 120, 24) + diamond(290, 469, 120, 24) + 'M186 452L200 486L214 452')
    );
  },

  bouquet: (id) => {
    const angles = [-46, -30, -14, 0, 14, 30, 46];
    const lengths = [178, 220, 246, 262, 246, 220, 178];
    let stems = '';
    let blooms = '';
    let spadix = '';
    angles.forEach((deg, i) => {
      const a = (deg * Math.PI) / 180;
      const len = lengths[i];
      const x = r2(200 + Math.sin(a) * len);
      const y = r2(362 - Math.cos(a) * len);
      stems += `M200 362Q${r2(200 + Math.sin(a) * len * 0.4)} ${r2(362 - Math.cos(a) * len * 0.62)} ${x} ${y}`;
      blooms += `<path class="v-ivory" d="M0 0C-16-12-20-44 0-66C12-50 20-24 0 0Z" transform="translate(${x} ${y}) rotate(${deg})"/>`;
      blooms += `<path class="v-line" d="M0 0C-16-12-20-44 0-66C12-50 20-24 0 0Z" transform="translate(${x} ${y}) rotate(${deg})"/>`;
      spadix += `<path class="v-gold" d="M-2-6L0-34L2-6Z" transform="translate(${x} ${y}) rotate(${deg})"/>`;
    });
    const leaf = (deg: number) =>
      `<path class="v-mid" d="M0 0C30-30 40-90 10-150C-20-96-26-40 0 0Z" transform="translate(200 362) rotate(${deg})"/>` +
      `<path class="v-hair" d="M0 0C30-30 40-90 10-150C-20-96-26-40 0 0ZM0 0Q12-70 10-150" transform="translate(200 362) rotate(${deg})"/>`;
    const vase = poly([[158, 474], [242, 474], [252, 444], [236, 360], [164, 360], [148, 444]]);
    return (
      glow(id, 200, 260) +
      p('v-ray', sunburst(200, 380, 60, 360, 22, -84, 84, 0.5)) +
      leaf(-64) +
      leaf(64) +
      p('v-line', stems) +
      blooms +
      spadix +
      p('v-shade', rect(0, 474, W, 26)) +
      p('v-mid', vase) +
      p('v-line', vase + 'M150 440H250' + zigzag(156, 404, 88, 14, 6)) +
      p('v-gold', rect(156, 352, 88, 10) + plinth(200, 486, [140], 12)) +
      stars(`${id}-b`, 8, [40, 40, 360, 200])
    );
  },

  gramophone: (id) => {
    const notes = [
      [92, 150, -8],
      [116, 98, 6],
      [298, 132, 8],
      [318, 86, -6],
    ]
      .map(
        ([x, y, rot]) =>
          `<path class="v-pale" d="M0 0a7 5 -20 1 0 0.1 0ZM6-2V-34L20-28V-22L8-26V-2Z" transform="translate(${x} ${y}) rotate(${rot})"/>`,
      )
      .join('');
    return (
      glow(id, 200, 230) +
      p('v-ray', sunburst(200, 330, 230, 380, 30, -70, 70, 0.45)) +
      p('v-gold', wedges(200, 330, 24, 208, 14, -56, 56, 0.5)) +
      p('v-line', arc(200, 330, 208, -56, 56) + arc(200, 330, 24, -56, 56) + rays(200, 330, 24, 208, 2, -56, 56)) +
      p('v-line', 'M200 330V372', ' style="stroke-width:5"') +
      p('v-shade', ellipse(200, 384, 88, 13)) +
      p('v-hair', ellipse(200, 384, 88, 13) + ellipse(200, 384, 64, 9) + ellipse(200, 384, 40, 6)) +
      p('v-gold', ellipse(200, 384, 12, 3)) +
      p('v-mid', rect(108, 392, 184, 74)) +
      p('v-line', rect(108, 392, 184, 74) + rect(122, 404, 156, 50) + zigzag(132, 420, 136, 16, 8)) +
      p('v-gold', rect(100, 386, 200, 6) + rect(116, 466, 18, 14) + rect(266, 466, 18, 14)) +
      notes +
      p('v-shade', rect(14, 480, 372, 6)) +
      stars(`${id}-q`, 8, [40, 40, 360, 160])
    );
  },
};

export const vignetteShapes = ['rect', 'arch', 'round'] as const;
/** rect: notched picture frame · arch: stepped deco doorway · round: arched window. */
export type VignetteShape = (typeof vignetteShapes)[number];

/** Outline of a framed shape, inset by `inset` units from the canvas edge. */
function shapePath(shape: Exclude<VignetteShape, 'rect'>, inset: number): string {
  const w = W - inset * 2;
  const h = H - inset * 2;
  return shape === 'arch' ? steppedArch(W / 2, H - inset, w, h, 3, 24, 24) : archway(W / 2, H - inset, w, h);
}

/** Inner SVG markup for a vignette. `id` must be unique on the page. */
export function vignetteMarkup(name: VignetteName, id: string, shape: VignetteShape = 'rect'): string {
  const scene = scenes[name](id);
  if (shape === 'rect') return scene + frame();
  const outer = shapePath(shape, 1.5);
  const inner = shapePath(shape, 11);
  return (
    `<defs><clipPath id="${id}-shape"><path d="${outer}"/></clipPath></defs>` +
    `<g clip-path="url(#${id}-shape)">${scene}</g>` +
    p('v-frame-outer', outer) +
    p('v-frame', inner)
  );
}
