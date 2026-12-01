/**
 * The illustrated area map on the Getting here page, in the style of a
 * mid-century tourist map: flat land and sea, wave hatching, little buildings
 * and numbered markers that match the legend beside it.
 *
 * To adapt it to your own place, move the coastline points and the markers in
 * `MAP_MARKERS` — or replace the map with your own image (see CUSTOMIZING.md).
 */
import { M, L, Q, circle, path, rect, rng, withWholeUnits } from './kit.ts';
import { cypress, hotel, lighthouse, sailboat, shrub, waves } from './parts.ts';

export const MAP = { width: 800, height: 600 } as const;

export interface MapMarker {
  n: number;
  x: number;
  y: number;
}

/** Marker positions; their labels live in the legend on the page. */
export const MAP_MARKERS: MapMarker[] = [
  { n: 1, x: 340, y: 212 },
  { n: 2, x: 206, y: 226 },
  { n: 3, x: 362, y: 344 },
  { n: 4, x: 418, y: 232 },
  { n: 5, x: 486, y: 270 },
  { n: 6, x: 606, y: 300 },
  { n: 7, x: 470, y: 80 },
  { n: 8, x: 640, y: 560 },
];

/** Smooth a closed polygon with quadratic curves through the midpoints. */
function smooth(pts: number[]): string {
  const p = (i: number) => {
    const k = ((i % (pts.length / 2)) + pts.length / 2) % (pts.length / 2);
    return [pts[k * 2], pts[k * 2 + 1]];
  };
  const count = pts.length / 2;
  const mid = (a: number[], b: number[]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  let [mx, my] = mid(p(0), p(1));
  let d = M(mx, my);
  for (let i = 1; i <= count; i++) {
    const [cx, cy] = p(i);
    [mx, my] = mid(p(i), p(i + 1));
    d += Q(cx, cy, mx, my);
  }
  return `${d}Z`;
}

export function areaMap(): string {
  return withWholeUnits(drawMap);
}

function drawMap(): string {
  const r = rng('area-map');
  const { width: W, height: H } = MAP;
  // Land lies to the east (right); the Pacific to the west.
  const coast = [
    500, -20, 482, 40, 466, 110, 458, 160, 432, 186, 446, 214, 430, 232, 404, 238, 380, 226, 330, 236, 280, 238, 236, 244, 214, 262, 236, 280, 296, 286, 340,
    300, 330, 330, 350, 356, 392, 350, 426, 372, 446, 420, 466, 480, 486, 540, 500, 620, 820, 620, 820, -20,
  ];
  let out = rect(0, 0, W, H, 'f-sea1');
  out += waves(r, 0, W, 20, H - 10, 16, 0.8);
  out += path(smooth(coast), 'f-sand');
  // beaches along the shore
  out += path(`${M(484, 30)}${Q(466, 100, 458, 156)}`, 's-wall', 9);
  out += path(`${M(398, 352)}${Q(420, 362, 432, 382)}`, 's-wall', 8);
  // inland hills and woods
  out += path(smooth([560, 40, 680, 20, 790, 60, 780, 170, 680, 190, 590, 150]), 'f-leaf2');
  out += path(smooth([600, 380, 720, 350, 790, 420, 770, 520, 660, 530, 590, 470]), 'f-leaf2');
  out += path(smooth([690, 220, 780, 230, 790, 300, 720, 320, 680, 280]), 'f-leaf2');
  for (const [x, y] of [
    [600, 90],
    [630, 120],
    [690, 70],
    [730, 120],
    [760, 80],
    [650, 430],
    [700, 470],
    [740, 420],
    [720, 260],
    [760, 280],
  ] as const)
    out += cypress(x, y, 34, 9);
  out += shrub(560, 190, 40) + shrub(540, 420, 44) + shrub(300, 300, 30);
  // Highway 1 (with casing) and Lantern Point Road
  const hwy = `${M(560, -10)}${Q(530, 120, 580, 200)}${Q(630, 290, 590, 380)}${Q(550, 470, 640, 620)}`;
  out += path(hwy, 's-ink', 10) + path(hwy, 's-stripe', 6);
  const lane = `${M(592, 300)}${Q(520, 286, 470, 262)}${Q(420, 244, 360, 250)}${L(320, 254)}`;
  out += path(lane, 's-ink', 7) + path(lane, 's-wall', 4);
  out += `<path d="${M(320, 254)}${L(250, 252)}" class="s-ink" stroke-width="2.4" stroke-dasharray="4 6"/>`;
  // the village: a cluster of little houses around Main Street
  for (const [x, y, w] of [
    [440, 270, 14],
    [458, 276, 12],
    [474, 252, 14],
    [492, 246, 12],
    [500, 282, 14],
    [516, 262, 12],
    [452, 244, 11],
    [430, 252, 12],
  ] as const) {
    out += rect(x, y - w * 0.8, w, w * 0.8, 'f-wall') + rect(x - 1, y - w * 0.8 - 4, w + 2, 4, 'f-roof');
  }
  // harbour wall and boats
  out += path(`${M(410, 236)}${Q(398, 210, 414, 196)}`, 's-wall', 5) + sailboat(392, 222, 6) + sailboat(376, 214, 5, -1);
  // the hotel on the point, and the lighthouse at its tip
  out += hotel(300, 268, 70);
  out += lighthouse(232, 268, 46, false);
  // pool and cliff steps
  out += path(`${M(338, 282)}${L(352, 300)}${L(340, 312)}${L(356, 334)}`, 's-wall', 3);
  // the beach at Long Strand (marker 7) and a whale offshore
  out += path(`${M(124, 482)}${Q(150, 452, 196, 470)}${Q(206, 474, 214, 484)}Z`, 'f-ink') + circle(150, 468, 2, 'f-stripe2');
  out += path(`${M(170, 452)}${Q(168, 440, 160, 432)}${M(172, 452)}${L(172, 430)}${M(174, 452)}${Q(176, 440, 184, 432)}`, 's-wall', 2.5);
  out += path(`${M(112, 486)}${Q(160, 476, 226, 488)}`, 's-foam', 3);
  out += sailboat(120, 300, 14) + sailboat(250, 120, 10, -1) + sailboat(300, 520, 12);
  // compass rose
  const cx = 90;
  const cy = 96;
  out += circle(cx, cy, 44, 's-ink', 2);
  out += path(`${M(cx, cy - 56)}${L(cx + 9, cy)}${L(cx, cy + 56)}${L(cx - 9, cy)}Z`, 'f-stripe2');
  out += path(`${M(cx, cy - 56)}${L(cx + 9, cy)}${L(cx - 9, cy)}Z`, 'f-stripe');
  out += path(`${M(cx - 56, cy)}${L(cx, cy - 8)}${L(cx + 56, cy)}${L(cx, cy + 8)}Z`, 'f-stripe2');
  out += `<text x="${cx}" y="${cy - 62}" text-anchor="middle" class="map-text map-n">N</text>`;
  // sea and place names
  out += `<text x="120" y="400" class="map-text map-sea" transform="rotate(-8 120 400)">Pacific Ocean</text>`;
  out += `<text x="600" y="246" class="map-text map-road" transform="rotate(62 600 246)">Hwy 1</text>`;
  // numbered markers
  for (const m of MAP_MARKERS) {
    out += circle(m.x + 2, m.y + 3, 15, 'f-shadow') + circle(m.x, m.y, 15, 'f-roof') + circle(m.x, m.y, 12, 's-stripe2', 1.5);
    out += `<text x="${m.x}" y="${m.y + 6}" text-anchor="middle" class="map-text map-num">${m.n}</text>`;
  }
  // scale bar
  out += rect(640, 30, 60, 8, 'f-ink') + rect(700, 30, 60, 8, 'f-stripe2') + `<text x="700" y="60" text-anchor="middle" class="map-text map-scale">½ mile</text>`;
  return out;
}
