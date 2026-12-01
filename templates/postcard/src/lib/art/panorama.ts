/**
 * The home-page poster: Hotel Marea on its cliff, the sun setting into the bay
 * and the lighthouse on its islet. Drawn on a 1600×900 canvas and split into
 * layers (`.pl-*` groups) so CSS can move them at different speeds as the page
 * scrolls — the parallax lives in HeroPoster.astro and switches off for
 * visitors who prefer reduced motion.
 *
 * In dark mode the same drawing becomes "night swim": the sun turns into the
 * moon, stars come out, the windows and the pool light up and the lighthouse
 * beam sweeps the bay — all through the --art-* tokens.
 */
import { M, L, Q, path, poly, rect, rng, shape, withWholeUnits } from './kit.ts';
import {
  cloud,
  cottage,
  cypress,
  glint,
  gulls,
  hotel,
  layer,
  lighthouse,
  palm,
  agave,
  rays,
  sailboat,
  shrub,
  stairs,
  sea,
  sky,
  stars,
  stonePine,
  sun,
  surf,
  umbrella,
  waves,
} from './parts.ts';

export const PANORAMA = { width: 1600, height: 900, horizon: 560 } as const;

export function panorama(seed = 'marea'): string {
  return withWholeUnits(() => draw(seed));
}

function draw(seed: string): string {
  const r = rng(seed);
  const { width: W, height: H, horizon: HZ } = PANORAMA;
  const sunX = 905;

  // The sky starts above the canvas so the parallax can slide it down without a gap.
  const skyLayer = sky(W, HZ, -320) + stars(r, 0, -300, W, HZ - 90, 64);

  const sunLayer = rays(sunX, HZ, 1100, 26) + sun(sunX, HZ, 118);

  const cloudLayer =
    cloud(110, 250, 330, 22) + cloud(560, 158, 220, 15) + cloud(1150, 300, 360, 24) + cloud(1330, 132, 200, 14) + gulls(r, 560, 250, 800, 330, 4, 12);

  // Distant coast: hills on the left behind the cliff, a low headland far right.
  const farLayer =
    path(shape([-10, HZ, -10, 468, 70, 452, 160, 476, 270, 438, 360, 468, 470, 490, 560, 520, 640, HZ]), 'f-far2') +
    path(shape([-10, HZ, 40, 500, 150, 488, 250, 505, 330, 486, 460, 526, 560, HZ]), 'f-far1') +
    poly([250, 438, 232, 452, 247, 449, 258, 456, 268, 446, 286, 451], 'f-snow') +
    poly([70, 452, 55, 462, 68, 460, 80, 466, 90, 459], 'f-snow') +
    path(shape([1120, HZ, 1230, 541, 1330, 530, 1450, 538, 1610, 546, 1610, HZ]), 'f-far1');

  const seaLayer =
    sea(W, HZ, H) +
    glint(r, sunX, HZ, H - 20, 190) +
    waves(r, 780, W, HZ + 14, H - 70, 12) +
    sailboat(1030, 626, 11, 1) +
    sailboat(1300, 712, 27, 1) +
    sailboat(1490, 652, 15, -1);

  // The lighthouse islet, mid-distance on the right.
  const islet =
    path(shape([990, 648, 1022, 598, 1062, 566, 1120, 552, 1210, 552, 1300, 568, 1380, 596, 1440, 648]), 'f-cliff2') +
    path(shape([990, 648, 1022, 598, 1062, 566, 1092, 560, 1110, 600, 1090, 648]), 'f-cliff1') +
    path(shape([1260, 562, 1300, 568, 1380, 596, 1440, 648, 1330, 648, 1310, 610]), 'f-cliff3') +
    path(shape([1062, 566, 1120, 552, 1210, 552, 1300, 568, 1296, 576, 1210, 562, 1120, 563, 1070, 574]), 'f-leaf2') +
    lighthouse(1112, 557, 206) +
    cottage(1150, 560, 62, 36) +
    cypress(1262, 566, 64, 15) +
    cypress(1282, 569, 48, 12) +
    surf(992, 1440, 650, 3.5, 20);

  // Hotel Marea on its cliff, with the pool terrace, pines, cypresses and palms.
  const cliffTop = 505;
  const near =
    // top surface: maquis on the left, paved terrace around the hotel
    path(shape([-10, cliffTop, 762, cliffTop, 796, 566, -10, 566]), 'f-leaf2') +
    path(shape([368, cliffTop, 762, cliffTop, 796, 566, 360, 566]), 'f-sand') +
    // cliff face and strata
    path(shape([-10, 564, 797, 564, 818, 620, 836, 720, 846, 852, -10, 852]), 'f-cliff1') +
    path(shape([470, 564, 797, 564, 818, 620, 836, 720, 846, 852, 610, 852, 560, 720, 520, 640]), 'f-cliff2') +
    path(shape([680, 640, 818, 620, 836, 720, 846, 852, 735, 852, 700, 760]), 'f-cliff3') +
    path(shape([-10, 564, 470, 564, 430, 600, 300, 610, 140, 598, -10, 606]), 'f-cliff2') +
    path(shape([40, 640, 230, 628, 330, 660, 300, 720, 130, 716, 60, 690]), 'f-cliff2') +
    path(shape([230, 628, 330, 660, 300, 720, 262, 676]), 'f-cliff3') +
    path(shape([150, 760, 330, 744, 430, 790, 410, 852, 190, 852]), 'f-cliff2') +
    path(shape([360, 600, 470, 590, 520, 640, 560, 720, 470, 700, 420, 650]), 'f-cliff1') +
    path(`${M(-10, 742)}${Q(60, 734, 120, 744)}${M(450, 668)}${Q(500, 660, 540, 672)}${M(620, 760)}${Q(670, 750, 720, 766)}${M(30, 800)}${Q(80, 792, 140, 804)}`, 's-cliff2', 4) +
    stairs([150, 566, 214, 600, 168, 640, 236, 684, 186, 728, 254, 778, 214, 836], 10) +
    shrub(20, 566, 70) +
    shrub(70, 566, 52, 'f-leaf2') +
    agave(236, 566, 26) +
    shrub(300, 566, 60) +
    // rocks and surf at the foot of the cliff
    path(`${M(-10, 852)}${Q(80, 826, 170, 846)}${Q(260, 822, 380, 848)}${Q(520, 826, 640, 850)}${Q(760, 830, 860, 852)}${L(860, 860)}${L(-10, 860)}Z`, 'f-cliff3') +
    surf(-10, 880, 858, 4, 26) +
    // pool terrace
    path(shape([452, 520, 640, 520, 654, 550, 440, 550]), 'f-pool-deep') +
    path(shape([458, 526, 634, 526, 646, 550, 448, 550]), 'f-pool') +
    rect(560, 516, 30, 4, 'f-stripe2') +
    umbrella(420, 528, 20, 6, 2) +
    umbrella(690, 530, 22, 6, -2) +
    // trees behind and beside the hotel
    stonePine(110, 548, 250, 238, 1) +
    stonePine(292, 528, 176, 156, -1) +
    cypress(346, 532, 120, 25) +
    cypress(370, 536, 90, 19) +
    hotel(398, 509, 340) +
    palm(388, 556, 158, 0.12, -1) +
    palm(760, 548, 140, 0.1, 1) +
    palm(784, 556, 96, 0.06, 1);

  // A little rock and a gull in the foreground on the right.
  const fore =
    path(shape([1380, 900, 1410, 846, 1470, 826, 1540, 834, 1600, 860, 1610, 900]), 'f-cliff3') +
    surf(1372, 1610, 866, 3.5, 22);

  return (
    layer('pl-sky', skyLayer) +
    layer('pl-sun', sunLayer) +
    layer('pl-clouds', cloudLayer) +
    layer('pl-far', farLayer) +
    layer('pl-sea', seaLayer) +
    layer('pl-islet', islet) +
    layer('pl-near', near) +
    layer('pl-fore', fore)
  );
}
