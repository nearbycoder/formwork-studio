/**
 * The vignette library: small poster scenes used for rooms, dining,
 * experiences, the journal and the gallery. Content files pick one by name
 * (e.g. `vignette: sea-window`). Each scene is drawn on a 600×400 canvas and is
 * seeded, so two rooms using the same scene still differ in the details.
 */
import { L, M, Q, archPath, circle, ellipse, line, path, poly, rect, rng, shape, type Rng } from './kit.ts';
import {
  agave,
  archRow,
  awning,
  cloud,
  cottage,
  cypress,
  glint,
  gulls,
  hotel,
  lighthouse,
  palm,
  rays,
  sailboat,
  sea,
  shrub,
  sky,
  stars,
  stonePine,
  sun,
  surf,
  townHouse,
  umbrella,
  waves,
} from './parts.ts';
import { VH, VW, archWindow, bed, bedside, bottle, checkerDef, festoon, framedPoster, glass, miniView, patternRect, plant, roomShell, rug } from './interior.ts';

export const vignettes = [
  'sea-window',
  'bed',
  'twin',
  'bath',
  'balcony',
  'terrace',
  'lounge',
  'courtyard',
  'harbor',
  'lighthouse',
  'sail',
  'tidepool',
  'picnic',
  'pool',
  'bike',
  'table',
  'bar',
  'breakfast',
  'beach',
  'cliff-path',
  'town',
  'hotel',
] as const;
export type Vignette = (typeof vignettes)[number];

type Scene = (r: Rng, uid: string) => string;

/** Shared outdoor backdrop: banded sky, sun, sea. Returns the horizon y. */
function outdoors(r: Rng, hz: number, sunX: number, sunR = 62): string {
  return sky(VW, hz) + stars(r, 0, 6, VW, hz - 30, 36) + rays(sunX, hz, 760, 20) + sun(sunX, hz, sunR) + sea(VW, hz, VH) + glint(r, sunX, hz, VH, sunR * 1.6);
}

const scenes: Record<Vignette, Scene> = {
  /** The bay framed by an arched window with open shutters and a jug of flowers. */
  'sea-window': (r, uid) => {
    let out = roomShell(338);
    out += archWindow(r, uid, 222, 46, 156, 250, { shutters: true, lighthouse: 'left', headland: 'left' });
    const vx = 300;
    out += path(`${M(vx - 16, 300)}${Q(vx - 22, 270, vx - 6, 262)}${L(vx + 6, 262)}${Q(vx + 22, 270, vx + 16, 300)}Z`, 'f-stripe');
    out += circle(vx - 18, 236, 13, 'f-fabric2') + circle(vx + 6, 226, 15, 'f-stripe2') + circle(vx + 22, 244, 12, 'f-fabric1') + circle(vx - 2, 248, 9, 'f-leaf2');
    out += line(vx - 10, 262, vx - 16, 244, 's-leaf1', 2) + line(vx + 4, 262, vx + 6, 236, 's-leaf1', 2);
    out += plant(84, 338, 150) + rug(300, 372, 300, 34);
    return out;
  },

  /** A double room: arched headboard, lamps, a poster above the bed. */
  bed: (r, uid) => {
    const fy = 336;
    let out = roomShell(fy);
    out += framedPoster(r, uid, 252, 34, 96, 64);
    out += bed(300, fy, 300, r() > 0.5 ? 'f-fabric3' : 'f-fabric1', r() > 0.5 ? 'f-fabric1' : 'f-fabric3');
    out += bedside(84, fy) + bedside(462, fy);
    out += plant(560, fy, 118);
    return out;
  },

  /** Twin beds side by side under a round porthole window. */
  twin: (r, uid) => {
    const fy = 336;
    let out = roomShell(fy);
    const clip = `${uid}-port`;
    out += circle(300, 104, 66, 'f-room-shade');
    out += `<clipPath id="${clip}"><circle cx="300" cy="104" r="54"/></clipPath><g clip-path="url(#${clip})">${miniView(r, 246, 50, 108, 108, { lighthouse: 'right', headland: 'right', boat: false })}</g>`;
    out += circle(300, 104, 54, 's-wall') + `<circle cx="300" cy="104" r="54" class="s-wall" stroke-width="9"/>`;
    out += bed(166, fy, 210, 'f-fabric3', 'f-fabric2') + bed(434, fy, 210, 'f-fabric3', 'f-fabric2');
    out += bedside(273, fy, 0.95, 'f-fabric1');
    return out;
  },

  /** Clawfoot bath, checkerboard tiles and a window onto the sea. */
  bath: (r, uid) => {
    const fy = 330;
    const tiles = `${uid}-tiles`;
    let out = `<defs>${checkerDef(tiles, 30)}</defs>`;
    out += rect(0, 0, VW, 196, 'f-room') + patternRect(tiles, 0, 196, VW, VH - 196) + rect(0, 190, VW, 10, 'f-wall');
    out += archWindow(r, uid, 252, 30, 96, 140, { lighthouse: 'right', headland: 'right', boat: true });
    // tub
    out += ellipse(300, fy + 8, 170, 12, 'f-shadow');
    out += path(`${M(150, 236)}${L(450, 236)}${Q(452, 312, 392, 318)}${L(208, 318)}${Q(148, 312, 150, 236)}Z`, 'f-linen');
    out += path(`${M(150, 262)}${L(450, 262)}${Q(452, 312, 392, 318)}${L(208, 318)}${Q(148, 312, 150, 262)}Z`, 'f-room-shade');
    out += rect(140, 226, 320, 14, 'f-linen', 7) + ellipse(300, 234, 150, 4, 'f-room-shade');
    out += path(`${M(210, 316)}${Q(200, 332, 214, 338)}${M(390, 316)}${Q(400, 332, 386, 338)}`, 's-ink', 7);
    out += path(`${M(420, 226)}${L(420, 196)}${Q(420, 184, 432, 184)}${L(446, 184)}`, 's-ink', 4);
    // towel ladder
    out += path(`${M(520, 330)}${L(536, 150)}${M(568, 330)}${L(584, 150)}`, 's-wood', 5) + rect(522, 190, 58, 62, 'f-fabric1', 3) + rect(522, 206, 58, 6, 'f-stripe2') + rect(522, 222, 58, 6, 'f-stripe2');
    out += plant(70, fy, 120, 'f-fabric3');
    return out;
  },

  /** A balcony at sunset: railing, a deckchair, a little table set for two. */
  balcony: (r) => {
    const hz = 212;
    let out = outdoors(r, hz, 400, 64) + waves(r, 0, VW, hz + 12, 260, 5, 0.9);
    out += path(shape([-4, hz + 2, -4, hz - 46, 60, hz - 56, 130, hz - 30, 190, hz + 2]), 'f-cliff2') + lighthouse(64, hz - 52, 74, true);
    out += sailboat(250, hz + 22, 11) + cloud(70, 74, 170, 13) + cloud(380, 44, 140, 11) + gulls(r, 200, 90, 320, 140, 3, 9);
    // floor + whitewashed parapet with tile inlays
    out += rect(0, 346, VW, 54, 'f-sand') + rect(0, 346, VW, 6, 'f-wall-shade');
    out += rect(-4, 272, VW + 8, 76, 'f-wall') + rect(-4, 264, VW + 8, 12, 'f-wall-shade');
    for (let x = 30; x < VW; x += 60) out += poly([x, 296, x + 12, 310, x, 324, x - 12, 310], 'f-stripe') + circle(x + 30, 310, 4, 'f-fabric3');
    // deckchair
    out += path(`${M(120, 380)}${L(176, 290)}${M(186, 380)}${L(140, 318)}`, 's-wood', 6);
    out += path(`${M(150, 300)}${L(196, 292)}${L(206, 370)}${L(176, 372)}Z`, 'f-stripe') + path(`${M(166, 298)}${L(178, 296)}${L(190, 371)}${L(180, 371)}Z`, 'f-stripe2');
    // table, glasses, carafe
    out += path(`${M(408, 324)}${L(408, 384)}${M(384, 386)}${L(432, 386)}`, 's-ink', 5) + ellipse(408, 318, 66, 13, 'f-wood') + ellipse(408, 315, 66, 11, 'f-fabric3');
    out += glass(386, 312, 0.9, 'f-fabric2') + glass(430, 312, 0.9, 'f-fabric2') + bottle(408, 312, 54, 'f-glass', 'round');
    out += plant(548, 346, 104, 'f-cliff1') + circle(530, 252, 8, 'f-stripe') + circle(552, 240, 9, 'f-stripe') + circle(566, 258, 7, 'f-fabric2');
    return out;
  },

  /** A private terrace with a lounger, parasol and lemon tree. */
  terrace: (r, uid) => {
    const hz = 196;
    const tiles = `${uid}-terr`;
    let out = `<defs>${checkerDef(tiles, 40, 'f-sand', 'f-wall-shade')}</defs>`;
    out += outdoors(r, hz, 150, 54) + waves(r, 0, VW, hz + 10, 270, 5, 0.9) + cloud(300, 70, 200, 14) + gulls(r, 360, 90, 520, 130, 3, 9);
    out += path(shape([VW + 4, hz + 2, VW + 4, hz - 56, 520, hz - 48, 450, hz - 18, 400, hz + 2]), 'f-cliff2') + cottage(520, hz - 50, 40, 26, -1) + cypress(482, hz - 26, 46, 11);
    out += sailboat(300, hz + 26, 12);
    out += patternRect(tiles, 0, 286, VW, VH - 286) + rect(0, 270, VW, 18, 'f-wall') + rect(0, 286, VW, 4, 'f-wall-shade');
    // lounger (side view): striped cushion with a raised backrest
    const cushion = (x: number, y: number, w: number) => {
      let c = rect(x, y, w, 18, 'f-stripe2', 7);
      for (let k = 0; k < Math.floor(w / 36); k++) c += rect(x + 10 + k * 36, y, 16, 18, 'f-stripe');
      return c;
    };
    out += path(`${M(150, 352)}${L(146, 386)}${M(330, 352)}${L(336, 386)}${M(150, 352)}${L(340, 352)}`, 's-wood', 6);
    out += cushion(146, 334, 196) + `<g transform="rotate(-48 340 343)">${cushion(338, 334, 96)}</g>`;
    out += rect(186, 322, 60, 14, 'f-fabric3', 6);
    out += umbrella(250, 214, 104, 8, 6);
    // lemon tree
    out += plant(500, 384, 150, 'f-cliff1');
    out += circle(470, 264, 7, 'f-fabric2') + circle(522, 250, 7, 'f-fabric2') + circle(498, 286, 6, 'f-fabric2') + circle(540, 290, 6, 'f-fabric2');
    return out;
  },

  /** The suite's sitting room: sofa, lamp, books and the lighthouse in the window. */
  lounge: (r, uid) => {
    const fy = 330;
    let out = roomShell(fy);
    out += archWindow(r, uid, 396, 50, 130, 210, { lighthouse: 'left', headland: 'left', boat: true });
    out += framedPoster(r, `${uid}-p`, 84, 64, 108, 74);
    // floor lamp
    out += circle(256, 96, 40, 'f-glow') + path(`${M(226, fy)}${L(270, fy)}${M(248, fy)}${L(248, 112)}`, 's-ink', 4) + poly([226, 112, 270, 112, 262, 82, 234, 82], 'f-fabric2');
    // sofa
    out += rect(40, 206, 290, 70, 'f-fabric3', 16) + rect(30, 240, 310, 66, 'f-fabric3', 12);
    out += rect(58, 220, 80, 40, 'f-fabric2', 10) + rect(150, 222, 70, 38, 'f-fabric1', 10) + rect(232, 220, 78, 40, 'f-stripe2', 10);
    out += rect(22, 230, 36, 82, 'f-fabric3', 12) + rect(312, 230, 36, 82, 'f-fabric3', 12);
    out += rect(46, 304, 10, 22, 'f-ink') + rect(314, 304, 10, 22, 'f-ink');
    out += rug(250, 366, 420, 40);
    // coffee table with books
    out += rect(160, 322, 170, 12, 'f-wood', 4) + rect(176, 334, 8, 30, 'f-ink') + rect(306, 334, 8, 30, 'f-ink');
    out += rect(190, 306, 60, 8, 'f-fabric1') + rect(196, 298, 52, 8, 'f-fabric2') + rect(194, 290, 48, 8, 'f-stripe2');
    out += plant(560, fy, 124);
    return out;
  },

  /** The courtyard garden: arcade, fountain, potted palms, bougainvillea. */
  courtyard: (r, uid) => {
    const tiles = `${uid}-court`;
    let out = `<defs>${checkerDef(tiles, 44, 'f-sand', 'f-wall-shade')}</defs>`;
    out += sky(VW, 150) + stars(r, 0, 4, VW, 120, 24) + cloud(60, 60, 190, 14) + cloud(380, 34, 150, 12);
    out += rect(0, 110, VW, 210, 'f-wall') + rect(0, 104, VW, 12, 'f-roof') + rect(0, 116, VW, 5, 'f-roof-shade');
    out += archRow(20, 184, 6, 70, 136, 26) + archRow(42, 134, 6, 26, 32, 70);
    // bougainvillea along the top
    for (let i = 0; i < 26; i++) out += circle(i * 24 + r() * 10, 118 + r() * 16, 7 + r() * 6, r() > 0.3 ? 'f-stripe' : 'f-fabric1');
    out += patternRect(tiles, 0, 320, VW, 80);
    // fountain
    out += ellipse(300, 352, 120, 22, 'f-wall-shade') + ellipse(300, 346, 112, 18, 'f-pool') + rect(292, 290, 16, 56, 'f-wall') + ellipse(300, 290, 40, 9, 'f-wall');
    out += path(`${M(300, 284)}${Q(330, 262, 352, 336)}${M(300, 284)}${Q(270, 262, 248, 336)}`, 's-glass', 3) + circle(300, 280, 6, 'f-glass');
    out += palm(80, 330, 190, 0.06, 1) + palm(520, 330, 180, 0.06, -1);
    out += plant(80, 392, 70) + plant(520, 392, 70);
    return out;
  },

  /** Lantern Cove harbour: whitewashed houses, fishing boats, the quay. */
  harbor: (r) => {
    const hz = 186;
    let out = sky(VW, hz) + stars(r, 0, 4, VW, 150, 30) + rays(470, hz, 760, 20) + sun(470, hz - 30, 46) + cloud(60, 70, 180, 13);
    out += path(shape([-4, hz + 30, -4, 130, 90, 112, 200, 136, 320, 118, 430, 150, 520, 140, VW + 4, 160, VW + 4, hz + 30]), 'f-far1');
    let x = -6;
    while (x < VW) {
      const w = 40 + r() * 34;
      const h = 54 + r() * 46;
      out += townHouse(x, 236, w, h, r() > 0.45 ? 'pitch' : 'flat', r);
      x += w + 2;
    }
    out += cypress(200, 176, 60, 14) + cypress(380, 172, 54, 12);
    out += rect(-4, 234, VW + 8, 22, 'f-sand') + rect(-4, 254, VW + 8, 6, 'f-cliff2');
    out += sea(VW, 260, VH) + waves(r, 0, VW, 276, 380, 6);
    for (const [bx, s, c] of [[110, 1, 'f-stripe'], [300, 0.8, 'f-fabric3'], [480, 1.1, 'f-fabric2']] as const) {
      const by = 306 + s * 10;
      out += path(`${M(bx - 52 * s, by)}${L(bx + 56 * s, by)}${L(bx + 40 * s, by + 22 * s)}${L(bx - 44 * s, by + 22 * s)}Z`, c);
      out += rect(bx - 16 * s, by - 26 * s, 30 * s, 26 * s, 'f-wall') + rect(bx - 10 * s, by - 20 * s, 8 * s, 8 * s, 'f-win') + line(bx + 26 * s, by, bx + 26 * s, by - 60 * s, 's-ink', 2.4);
      out += path(`${M(bx - 40 * s, by + 34 * s)}${L(bx + 30 * s, by + 34 * s)}`, 's-wave', 3);
    }
    out += path(`${M(36, 256)}${L(36, 300)}${M(250, 256)}${L(250, 296)}${M(420, 256)}${L(420, 300)}`, 's-wood', 8);
    out += gulls(r, 220, 70, 400, 130, 4, 10);
    return out;
  },

  /** Lantern Point light on its rocks, the keeper's cottage and the surf. */
  lighthouse: (r) => {
    const hz = 250;
    let out = outdoors(r, hz, 140, 60) + waves(r, 0, VW, hz + 12, VH - 10, 7) + cloud(250, 80, 220, 15) + gulls(r, 40, 90, 220, 150, 4, 10);
    out += path(shape([250, VH + 4, 270, 330, 320, 290, 390, 262, 470, 258, 540, 270, VW + 4, 290, VW + 4, VH + 4]), 'f-cliff2');
    out += path(shape([250, VH + 4, 270, 330, 320, 290, 360, 280, 380, 320, 340, VH + 4]), 'f-cliff1');
    out += path(shape([520, 268, VW + 4, 290, VW + 4, VH + 4, 500, VH + 4, 540, 330]), 'f-cliff3');
    out += path(shape([320, 290, 390, 262, 470, 258, 540, 270, 536, 278, 470, 268, 392, 272, 330, 298]), 'f-leaf2');
    out += lighthouse(410, 266, 236, true) + cottage(466, 268, 72, 44) + cypress(556, 276, 66, 15);
    out += surf(240, VW, 392, 5, 26) + sailboat(110, hz + 40, 16);
    return out;
  },

  /** The sunset sail: a big dinghy heeling across the bay. */
  sail: (r) => {
    const hz = 236;
    let out = outdoors(r, hz, 430, 74) + waves(r, 0, VW, hz + 12, VH - 8, 8) + cloud(40, 70, 210, 15) + cloud(330, 42, 160, 12) + gulls(r, 360, 80, 540, 150, 4, 11);
    out += path(shape([-4, hz + 2, -4, hz - 40, 70, hz - 50, 150, hz - 24, 210, hz + 2]), 'f-cliff2') + lighthouse(78, hz - 46, 64, true);
    out += sailboat(520, hz + 24, 14, -1);
    out += `<g transform="rotate(-5 280 330)">${sailboat(280, 334, 86)}</g>` + sailboat(110, hz + 60, 30, 1);
    return out;
  },

  /** Rock pools at low tide: starfish, anemones, a crab. */
  tidepool: (r) => {
    const hz = 132;
    let out = outdoors(r, hz, 470, 44) + waves(r, 0, VW, hz + 8, 200, 4, 0.8) + cloud(60, 50, 170, 12);
    out += path(shape([-4, VH + 4, -4, 196, 120, 176, 260, 190, 380, 170, 500, 186, VW + 4, 172, VW + 4, VH + 4]), 'f-cliff2');
    out += path(shape([-4, 260, 140, 236, 260, 250, 300, VH + 4, -4, VH + 4]), 'f-cliff1') + path(shape([380, 240, 520, 230, VW + 4, 250, VW + 4, VH + 4, 420, VH + 4]), 'f-cliff3');
    out += path(`${M(60, 300)}${Q(140, 262, 250, 292)}${Q(290, 330, 220, 352)}${Q(120, 372, 70, 344)}${Q(30, 326, 60, 300)}Z`, 'f-pool-deep');
    out += path(`${M(70, 306)}${Q(140, 272, 240, 298)}${Q(276, 330, 216, 346)}${Q(122, 364, 78, 340)}${Q(44, 324, 70, 306)}Z`, 'f-pool');
    out += path(`${M(330, 250)}${Q(420, 222, 520, 248)}${Q(560, 280, 480, 300)}${Q(380, 312, 336, 290)}${Q(300, 270, 330, 250)}Z`, 'f-pool');
    const star = (cx: number, cy: number, s: number, cls: string) => {
      let d = '';
      for (let i = 0; i < 10; i++) {
        const a = (Math.PI * 2 * i) / 10 - Math.PI / 2;
        const rr = i % 2 ? s * 0.42 : s;
        d += `${i ? 'L' : 'M'}${(cx + Math.cos(a) * rr).toFixed(1)} ${(cy + Math.sin(a) * rr).toFixed(1)}`;
      }
      return path(`${d}Z`, cls);
    };
    out += star(150, 318, 26, 'f-fabric1') + star(460, 268, 20, 'f-fabric2') + star(100, 376, 18, 'f-stripe');
    out += circle(214, 320, 10, 'f-stripe') + circle(226, 330, 8, 'f-fabric2') + circle(400, 278, 9, 'f-stripe') + circle(386, 266, 6, 'f-fabric1');
    out += ellipse(330, 360, 26, 16, 'f-stripe') + path(`${M(306, 352)}${Q(290, 334, 300, 326)}${M(354, 352)}${Q(370, 334, 360, 326)}`, 's-stripe', 5) + circle(322, 346, 3, 'f-ink') + circle(338, 346, 3, 'f-ink');
    out += shrub(560, 250, 60, 'f-leaf1');
    return out;
  },

  /** A clifftop picnic: blanket, basket, bottle and the lighthouse far off. */
  picnic: (r, uid) => {
    const hz = 176;
    const check = `${uid}-blanket`;
    let out = `<defs>${checkerDef(check, 34, 'f-stripe2', 'f-stripe')}</defs>`;
    out += outdoors(r, hz, 380, 52) + waves(r, 0, VW, hz + 8, 240, 4, 0.8) + cloud(40, 54, 190, 13) + gulls(r, 160, 70, 300, 120, 3, 9);
    out += path(shape([VW + 4, hz + 2, VW + 4, hz - 40, 540, hz - 46, 470, hz - 16, 430, hz + 2]), 'f-cliff2') + lighthouse(540, hz - 44, 64, true);
    out += path(`${M(-4, 240)}${Q(200, 214, 420, 236)}${Q(520, 246, VW + 4, 232)}${L(VW + 4, VH + 4)}${L(-4, VH + 4)}Z`, 'f-leaf2');
    out += path(`${M(-4, 300)}${Q(160, 280, 300, 296)}${L(300, VH + 4)}${L(-4, VH + 4)}Z`, 'f-leaf1');
    out += `<path d="M120 300L470 284L540 372L90 392Z" fill="url(#${check})"/>`;
    // basket
    out += path(`${M(300, 260)}${Q(340, 214, 380, 260)}`, 's-wood', 6) + rect(286, 258, 108, 62, 'f-wood', 6);
    let weave = '';
    for (let i = 1; i < 4; i++) weave += `${M(290, 258 + i * 15)}${L(390, 258 + i * 15)}`;
    out += path(weave, 's-floor2', 2) + rect(296, 248, 88, 14, 'f-stripe', 3);
    out += bottle(212, 320, 92, 'f-leaf1') + glass(250, 330, 1, 'f-fabric1') + glass(430, 336, 1, 'f-fabric1');
    out += path(`${M(150, 352)}${Q(200, 330, 250, 348)}${Q(200, 368, 150, 352)}Z`, 'f-fabric2');
    for (let i = 0; i < 18; i++) out += circle(between01(r) * VW, 250 + between01(r) * 40, 3 + r() * 3, r() > 0.5 ? 'f-fabric2' : 'f-stripe2');
    return out;
  },

  /** The seawater pool on the cliff: cabanas, loungers, the horizon. */
  pool: (r) => {
    const hz = 166;
    let out = outdoors(r, hz, 470, 48) + waves(r, 0, VW, hz + 8, 230, 4, 0.8) + cloud(40, 60, 200, 14) + gulls(r, 120, 70, 280, 120, 3, 9);
    out += rect(-4, 222, VW + 8, VH - 222, 'f-sand') + rect(-4, 222, VW + 8, 8, 'f-wall');
    out += path(shape([70, 262, 530, 262, 590, 360, 10, 360]), 'f-pool-deep') + path(shape([82, 270, 518, 270, 572, 356, 28, 356]), 'f-pool');
    out += path(`${M(220, 272)}${L(196, 354)}${M(300, 272)}${L(300, 354)}${M(380, 272)}${L(404, 354)}`, 's-stripe2', 3);
    out += path(`${M(64, 360)}${L(536, 360)}`, 's-wall', 6) + rect(270, 250, 60, 8, 'f-stripe2');
    // cabanas
    for (const cx of [40, 560]) {
      out += rect(cx - 30, 168, 60, 66, 'f-stripe2') + path(`${M(cx - 34, 170)}${L(cx, 144)}${L(cx + 34, 170)}Z`, 'f-stripe');
      out += rect(cx - 30, 170, 12, 64, 'f-stripe') + rect(cx - 6, 170, 12, 64, 'f-stripe') + rect(cx + 18, 170, 12, 64, 'f-stripe');
    }
    out += palm(120, 234, 150, 0.12, -1) + palm(500, 236, 130, 0.1, 1);
    out += path(`${M(200, 388)}${L(330, 388)}${L(342, 372)}${L(212, 372)}Z`, 'f-stripe') + rect(250, 362, 50, 12, 'f-fabric3', 5);
    return out;
  },

  /** A bicycle on the coast road, a basket of bread and flowers. */
  bike: (r) => {
    const hz = 190;
    let out = outdoors(r, hz, 200, 54) + waves(r, 0, VW, hz + 10, 300, 5, 0.9) + cloud(320, 64, 220, 15) + gulls(r, 320, 90, 480, 140, 3, 10);
    out += path(shape([VW + 4, hz + 2, VW + 4, hz - 60, 520, hz - 64, 430, hz - 30, 380, hz + 2]), 'f-cliff2') + lighthouse(512, hz - 60, 82, true);
    out += path(`${M(-4, 300)}${Q(300, 260, VW + 4, 286)}${L(VW + 4, VH + 4)}${L(-4, VH + 4)}Z`, 'f-leaf2');
    out += path(`${M(-4, 330)}${Q(300, 290, VW + 4, 318)}${L(VW + 4, 362)}${Q(300, 336, -4, 378)}Z`, 'f-sand');
    out += path(`${M(-4, 354)}${Q(300, 314, VW + 4, 340)}`, 's-stripe2', 3);
    out += cypress(560, 300, 110, 24) + agave(40, 316, 34);
    // bicycle
    const by = 362;
    out += `<circle cx="210" cy="${by - 30}" r="44" class="s-ink" stroke-width="7"/><circle cx="390" cy="${by - 30}" r="44" class="s-ink" stroke-width="7"/>`;
    out += path(`${M(210, by - 30)}${L(270, by - 92)}${L(356, by - 92)}${L(390, by - 30)}${M(210, by - 30)}${L(300, by - 30)}${L(356, by - 92)}${M(300, by - 30)}${L(262, by - 108)}`, 's-stripe', 7);
    out += path(`${M(250, by - 110)}${L(282, by - 110)}${M(356, by - 92)}${L(366, by - 122)}${L(390, by - 128)}`, 's-ink', 6);
    out += rect(366, by - 168, 66, 40, 'f-wood', 5) + path(`${M(372, by - 160)}${L(426, by - 160)}${M(372, by - 146)}${L(426, by - 146)}`, 's-floor2', 2);
    out += path(`${M(380, by - 168)}${L(406, by - 212)}`, 's-fabric2', 10) + circle(420, by - 180, 9, 'f-stripe') + circle(432, by - 170, 7, 'f-fabric2') + circle(410, by - 176, 7, 'f-stripe2');
    return out;
  },

  /** Dinner on the terrace at dusk: festoon lights, wine, the catch of the day. */
  table: (r) => {
    const hz = 214;
    let out = outdoors(r, hz, 300, 56) + waves(r, 0, VW, hz + 10, 270, 5, 0.9) + cloud(40, 80, 200, 14);
    out += path(shape([-4, hz + 2, -4, hz - 40, 70, hz - 46, 150, hz - 20, 200, hz + 2]), 'f-cliff2') + lighthouse(76, hz - 42, 60, true);
    out += festoon(-10, 40, 610, 30, 70, 11);
    // parapet
    out += rect(-4, 266, VW + 8, 40, 'f-wall') + rect(-4, 258, VW + 8, 10, 'f-wall-shade');
    // table
    out += path(`${M(40, 300)}${L(560, 300)}${L(600, VH + 4)}${L(0, VH + 4)}Z`, 'f-linen') + path(`${M(40, 300)}${L(560, 300)}${L(566, 310)}${L(34, 310)}Z`, 'f-room-shade');
    out += ellipse(200, 352, 90, 22, 'f-wall') + ellipse(200, 352, 70, 16, 'f-tile1');
    out += path(`${M(150, 352)}${Q(190, 330, 236, 348)}${L(256, 336)}${L(252, 366)}${L(236, 356)}${Q(190, 372, 150, 352)}Z`, 'f-fabric2') + circle(166, 348, 3, 'f-ink');
    out += rect(150, 356, 24, 6, 'f-leaf2', 3) + circle(230, 360, 6, 'f-fabric2');
    out += ellipse(430, 348, 76, 18, 'f-wall') + circle(410, 344, 14, 'f-fabric1') + circle(446, 346, 12, 'f-leaf2');
    out += bottle(322, 330, 98, 'f-leaf1') + glass(286, 336, 1.1, 'f-fabric1') + glass(364, 340, 1.1, 'f-fabric1');
    out += rect(506, 300, 12, 34, 'f-linen') + circle(512, 288, 16, 'f-glow') + path(`${M(512, 300)}${Q(504, 290, 512, 280)}${Q(520, 290, 512, 300)}Z`, 'f-lamp');
    return out;
  },

  /** The Gull Bar: arched mirror, bottle shelves, stools and a coupe. */
  bar: (r, uid) => {
    let out = rect(0, 0, VW, VH, 'f-room-shade');
    out += path(archPath(196, 26, 208, 220), 'f-glass') + path(archPath(196, 26, 208, 220), 's-wood', 10);
    const clip = `${uid}-mirror`;
    out += `<clipPath id="${clip}"><path d="${archPath(206, 36, 188, 210)}"/></clipPath><g clip-path="url(#${clip})">${miniView(r, 206, 36, 188, 210, { boat: true, headland: 'left', lighthouse: 'left' })}</g>`;
    for (const sx of [24, 420]) {
      for (const sy of [96, 176]) {
        out += rect(sx, sy, 156, 10, 'f-wood');
        let bx = sx + 12;
        while (bx < sx + 146) {
          const kind = r() > 0.6 ? 'round' : r() > 0.5 ? 'tall' : 'wine';
          const cls = ['f-leaf1', 'f-fabric1', 'f-fabric2', 'f-glass', 'f-stripe', 'f-fabric3'][Math.floor(r() * 6)];
          const h = 44 + r() * 24;
          out += bottle(bx + 8, sy, h, cls, kind);
          bx += 26;
        }
      }
    }
    for (const lx of [110, 300, 490]) out += circle(lx, 40, 34, 'f-glow') + line(lx, 0, lx, 24, 's-ink', 2) + path(`${M(lx - 18, 44)}${Q(lx, 14, lx + 18, 44)}Z`, 'f-fabric2');
    out += rect(-4, 262, VW + 8, 20, 'f-ink') + rect(-4, 280, VW + 8, VH - 280, 'f-wood');
    let ribs = '';
    for (let x = 20; x < VW; x += 40) ribs += `${M(x, 288)}${L(x, VH)}`;
    out += path(ribs, 's-floor2', 3);
    out += glass(150, 262, 1.4, 'f-fabric1') + circle(164, 214, 7, 'f-fabric2') + glass(430, 262, 1.4, 'f-fabric2') + circle(440, 216, 6, 'f-leaf2');
    out += rect(246, 232, 60, 30, 'f-glass', 4) + path(`${M(250, 236)}${L(302, 236)}`, 's-wall', 2) + rect(330, 248, 40, 14, 'f-fabric1', 3);
    for (const sx of [110, 300, 490]) out += ellipse(sx, 330, 44, 12, 'f-fabric1') + path(`${M(sx - 26, 340)}${L(sx - 34, VH + 4)}${M(sx + 26, 340)}${L(sx + 34, VH + 4)}${M(sx - 30, 376)}${L(sx + 30, 376)}`, 's-ink', 6);
    return out;
  },

  /** Breakfast on the balcony: coffee, croissants, orange juice. */
  breakfast: (r) => {
    const hz = 150;
    let out = outdoors(r, hz, 430, 46) + waves(r, 0, VW, hz + 8, 200, 4, 0.8) + cloud(60, 54, 180, 13);
    out += path(shape([-4, hz + 2, -4, hz - 34, 80, hz - 40, 150, hz - 16, 200, hz + 2]), 'f-cliff2') + lighthouse(84, hz - 38, 56, true);
    out += rect(-4, 196, VW + 8, 10, 'f-wall');
    out += path(`${M(-4, 226)}${L(VW + 4, 226)}${L(VW + 4, VH + 4)}${L(-4, VH + 4)}Z`, 'f-linen');
    let check = '';
    for (let x = 0; x < VW; x += 40) check += rect(x, 226, 20, VH - 226, 'f-stripe');
    out += `<g opacity="0.22">${check}</g>`;
    out += path(`${M(-4, 226)}${L(VW + 4, 226)}${L(VW + 4, 234)}${L(-4, 234)}Z`, 'f-room-shade');
    // coffee pot
    out += path(`${M(88, 330)}${L(150, 330)}${L(142, 270)}${L(96, 270)}Z`, 'f-ink') + path(`${M(96, 270)}${L(142, 270)}${L(132, 236)}${L(106, 236)}Z`, 'f-fabric3') + rect(112, 224, 14, 12, 'f-ink', 3) + path(`${M(150, 300)}${Q(176, 296, 166, 268)}`, 's-ink', 5) + path(`${M(94, 262)}${L(74, 248)}`, 's-ink', 6);
    // cups
    for (const cx of [230, 520]) out += ellipse(cx, 340, 44, 10, 'f-wall') + path(`${M(cx - 26, 304)}${L(cx + 26, 304)}${Q(cx + 24, 336, cx, 338)}${Q(cx - 24, 336, cx - 26, 304)}Z`, 'f-wall') + ellipse(cx, 304, 26, 6, 'f-wood') + path(`${M(cx + 24, 312)}${Q(cx + 40, 314, cx + 26, 326)}`, 's-wall', 4);
    // croissants on a plate
    out += ellipse(380, 312, 84, 20, 'f-wall') + ellipse(380, 310, 66, 14, 'f-tile1');
    const croissant = (x: number, y: number, s: number) =>
      path(`${M(x - 34 * s, y)}${Q(x, y - 34 * s, x + 34 * s, y)}${Q(x + 20 * s, y - 8 * s, x + 12 * s, y + 2 * s)}${Q(x, y - 14 * s, x - 12 * s, y + 2 * s)}${Q(x - 20 * s, y - 8 * s, x - 34 * s, y)}Z`, 'f-fabric2') +
      path(`${M(x - 12 * s, y - 16 * s)}${L(x - 8 * s, y - 2 * s)}${M(x + 2 * s, y - 20 * s)}${L(x + 2 * s, y - 4 * s)}${M(x + 14 * s, y - 16 * s)}${L(x + 10 * s, y - 2 * s)}`, 's-wood', 2);
    out += croissant(360, 306, 1) + croissant(408, 312, 0.85);
    // juice + jam
    out += rect(300, 236, 34, 58, 'f-glass', 4) + rect(302, 252, 30, 40, 'f-fabric2', 3) + circle(318, 232, 10, 'f-fabric2');
    out += rect(456, 262, 34, 34, 'f-stripe', 6) + rect(452, 254, 42, 10, 'f-linen', 3);
    out += rect(186, 244, 14, 44, 'f-glass', 6) + path(`${M(193, 244)}${L(193, 214)}`, 's-leaf1', 3) + circle(193, 208, 9, 'f-stripe') + circle(202, 220, 6, 'f-fabric2');
    return out;
  },

  /** The cove beach below the hotel: umbrellas, towels, surf. */
  beach: (r) => {
    const hz = 170;
    let out = outdoors(r, hz, 140, 50) + waves(r, 0, VW, hz + 8, 250, 5, 0.9) + cloud(280, 60, 200, 14) + gulls(r, 300, 70, 460, 120, 3, 10);
    out += path(shape([VW + 4, VH + 4, VW + 4, 100, 540, 92, 490, 130, 460, 200, 470, 270, 520, VH + 4]), 'f-cliff2') + path(shape([VW + 4, 100, 540, 92, 490, 130, 500, 160, VW + 4, 150]), 'f-cliff1');
    out += hotel(510, 96, 110) + stonePine(560, 96, 60, 56);
    out += path(`${M(-4, 262)}${Q(220, 240, 470, 262)}${L(520, VH + 4)}${L(-4, VH + 4)}Z`, 'f-sand') + surf(-4, 480, 262, 4, 24);
    out += umbrella(120, 286, 64, 8, 4) + umbrella(330, 300, 70, 8, -6);
    out += path(`${M(60, 352)}${L(180, 352)}${L(196, 380)}${L(52, 380)}Z`, 'f-fabric3') + path(`${M(84, 352)}${L(100, 380)}${M(130, 352)}${L(146, 380)}`, 's-stripe2', 6);
    out += path(`${M(270, 360)}${L(400, 360)}${L(410, 392)}${L(262, 392)}Z`, 'f-stripe') + path(`${M(290, 360)}${L(284, 392)}${M(380, 360)}${L(388, 392)}`, 's-stripe2', 5);
    out += circle(220, 330, 20, 'f-stripe2') + path(`${M(200, 330)}${Q(220, 318, 240, 330)}`, 's-stripe', 5) + path(`${M(220, 310)}${Q(212, 330, 220, 350)}`, 's-fabric3', 5);
    return out;
  },

  /** The coast path: wildflowers, a signpost and the lighthouse ahead. */
  'cliff-path': (r) => {
    const hz = 170;
    let out = outdoors(r, hz, 470, 48) + waves(r, 0, VW, hz + 8, 260, 5, 0.9) + cloud(40, 70, 220, 15) + gulls(r, 200, 80, 360, 130, 3, 10);
    out += path(shape([VW + 4, hz + 2, VW + 4, hz - 36, 420, hz - 30, 330, hz - 8, 300, hz + 2]), 'f-cliff2') + lighthouse(380, hz - 26, 62, true);
    out += path(`${M(-4, 200)}${Q(140, 186, 260, 214)}${Q(380, 244, VW + 4, 230)}${L(VW + 4, VH + 4)}${L(-4, VH + 4)}Z`, 'f-leaf2');
    out += path(`${M(-4, 250)}${Q(200, 234, 300, 280)}${Q(420, 330, VW + 4, 300)}${L(VW + 4, VH + 4)}${L(-4, VH + 4)}Z`, 'f-leaf1');
    out += path(`${M(170, VH + 4)}${Q(250, 320, 330, 262)}${Q(380, 226, 450, 214)}${L(462, 218)}${Q(400, 236, 360, 280)}${Q(300, 340, 300, VH + 4)}Z`, 'f-sand');
    for (let i = 0; i < 44; i++) {
      const x = r() * VW;
      const y = 230 + r() * 170;
      if (x > 150 && x < 360 && y > 280) continue;
      out += circle(x, y, 2.5 + r() * 4, ['f-fabric2', 'f-stripe2', 'f-stripe', 'f-fabric1'][Math.floor(r() * 4)]);
    }
    out += path(`${M(110, 380)}${L(110, 260)}`, 's-wood', 9) + path(`${M(110, 270)}${L(190, 270)}${L(204, 282)}${L(190, 294)}${L(110, 294)}Z`, 'f-stripe2') + path(`${M(110, 306)}${L(40, 306)}${L(28, 318)}${L(40, 330)}${L(110, 330)}Z`, 'f-stripe2');
    out += path(`${M(126, 282)}${L(180, 282)}${M(56, 318)}${L(100, 318)}`, 's-ink', 3);
    return out;
  },

  /** Lantern Cove's main street: shopfronts, awnings and bunting. */
  town: (r) => {
    let out = sky(VW, 200) + stars(r, 0, 4, VW, 150, 30) + rays(300, 200, 700, 20) + sun(300, 200, 40) + cloud(380, 50, 180, 13);
    out += rect(-4, 300, VW + 8, VH - 300, 'f-sand');
    let pave = '';
    for (let y = 318; y < VH; y += 20) pave += `${M(-4, y)}${L(VW + 4, y)}`;
    out += path(pave, 's-wall-shade', 2);
    let x = -10;
    let i = 0;
    while (x < VW) {
      const w = 96 + r() * 40;
      const h = 150 + r() * 70;
      out += rect(x, 300 - h, w, h, i % 3 === 1 ? 'f-wall-shade' : 'f-wall');
      out += rect(x - 4, 300 - h - 10, w + 8, 12, i % 2 ? 'f-roof' : 'f-roof-shade');
      out += archRow(x + w * 0.2, 300 - h + 24, 2, w * 0.2, h * 0.24, w * 0.2);
      out += rect(x + w * 0.12, 214, w * 0.76, 86, 'f-win') + rect(x + w * 0.42, 236, w * 0.16, 64, i % 2 ? 'f-fabric3' : 'f-fabric1');
      out += awning(x + w * 0.06, 198, w * 0.88, 24, 7);
      x += w + 4;
      i++;
    }
    out += path(`${M(-4, 120)}${Q(150, 160, 300, 128)}${Q(450, 100, VW + 4, 140)}`, 's-ink', 1.6);
    for (let k = 0; k < 16; k++) {
      const t = k / 16;
      const bx = t * VW;
      const by = t < 0.5 ? 120 + Math.sin(t * Math.PI * 2) * 22 + 8 : 128 + Math.sin(t * Math.PI * 2) * 22 + 6;
      out += poly([bx, by, bx + 22, by, bx + 11, by + 24], ['f-stripe', 'f-fabric2', 'f-fabric3', 'f-stripe2'][k % 4]);
    }
    out += path(`${M(520, 300)}${L(520, 150)}${M(520, 160)}${Q(540, 150, 552, 162)}`, 's-ink', 6) + circle(552, 172, 16, 'f-glow') + rect(544, 164, 16, 18, 'f-lamp', 3);
    return out;
  },

  /** Hotel Marea from the bay — the classic postcard view. */
  hotel: (r) => {
    const hz = 236;
    let out = outdoors(r, hz, 470, 70) + waves(r, 0, VW, hz + 10, VH - 10, 7) + cloud(30, 74, 200, 15) + cloud(380, 40, 150, 12) + gulls(r, 280, 80, 420, 140, 3, 10);
    out += path(shape([-4, VH + 4, -4, 196, 330, 196, 360, 236, 380, 300, 390, VH + 4]), 'f-cliff1') + path(shape([200, 236, 360, 236, 380, 300, 390, VH + 4, 270, VH + 4, 240, 300]), 'f-cliff2');
    out += path(shape([-4, 196, 330, 196, 360, 236, -4, 236]), 'f-sand');
    out += stonePine(40, 220, 130, 110) + cypress(96, 214, 70, 16);
    out += hotel(110, 204, 230);
    out += palm(354, 236, 100, 0.1, 1);
    out += sailboat(480, 300, 22) + surf(-4, 400, 394, 4, 24);
    return out;
  },
};

/** Tiny helper used inside scenes. */
function between01(r: Rng): number {
  return r();
}

let instance = 0;

/**
 * Render a vignette's inner SVG markup (for a 0 0 600 400 viewBox).
 * `seed` varies the details; ids are made unique per call.
 */
export function vignette(name: Vignette, seed: string = name): string {
  instance += 1;
  const uid = `v${instance.toString(36)}`;
  return scenes[name](rng(`${name}:${seed}`), uid);
}

/** Canvas size of every vignette. */
export const VIGNETTE = { width: VW, height: VH } as const;
