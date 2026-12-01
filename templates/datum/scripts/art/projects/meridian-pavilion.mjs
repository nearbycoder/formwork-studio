import { box, tree, person, dress, topLines, topPatch } from '../axo.mjs';

const COLS_X = [-1, 5, 11, 17, 23, 29, 35, 41];
const COLS_Y = [1, 23];

/** Meridian Pavilion — a thin roof plane on slender columns over a stone plinth (competition entry). */
export default {
  slug: 'meridian-pavilion',
  code: 'HI-038',
  view: { theta: 30, k: 0.6, vz: 0.9 },
  model() {
    const base = topLines(box(-14, -12, -0.6, 72, 54, 0.6, { topFill: 'd-g', base: true }), { dir: 'grid', step: 6 });
    topPatch(base, [[-10, 29], [24, 29], [24, 38], [-10, 38]], 'water');
    const plinth = topLines(box(0, 0, 0, 40, 24, 0.6), { dir: 'grid', step: 1.5 });
    const steps = [0, 1, 2].map((i) => box(14 + i * 0.4, 24 + i * 0.45, 0, 12 - i * 0.8, 0.45, 0.6 - i * 0.2));
    const hall = box(8, 5, 0.6, 22, 12, 4.4, { material: 'glass' });
    dress(hall, '+y', { type: 'curtain', bottom: 0, top: 4.4, margin: 0, mullion: 1.5, transoms: [2.8] });
    dress(hall, '+x', { type: 'curtain', bottom: 0, top: 4.4, margin: 0, mullion: 1.5, transoms: [2.8] });
    const core = box(30.8, 7, 0.6, 3.2, 8, 4.4);
    dress(core, '+y', { type: 'cladding', dir: 'v', step: 0.4 });
    dress(core, '+x', { type: 'cladding', dir: 'v', step: 0.4 });
    const cols = [];
    for (const x of COLS_X) for (const y of COLS_Y) cols.push(box(x, y, x < 0 || x > 40 ? 0 : 0.6, 0.3, 0.3, x < 0 || x > 40 ? 5.6 : 5.0));
    const roof = box(-4, -3, 5.6, 48, 30, 0.7, { ghost: 0.62 });
    topLines(roof, { dir: 'grid', step: 6, kind: 'hair' });
    topPatch(roof, [[17, 8], [23, 8], [23, 14], [17, 14]], 'glass');
    return [
      base,
      plinth,
      ...steps,
      hall,
      core,
      ...cols,
      roof,
      tree(-9, 2, 0, 9, 3.2),
      tree(-10, 14, 0, 7.5, 2.8),
      tree(50, 6, 0, 8.5, 3.1),
      tree(52, 20, 0, 9.5, 3.3),
      tree(36, 34, 0, 7, 2.6),
      tree(46, 36, 0, 8, 2.9),
      person(12, 20, 0.6, 0),
      person(13.2, 20.5, 0.6, 1),
      person(34, 20, 0.6, 0),
      person(27, 29, 0, 1),
      person(5, 9, 0.6, 1),
    ];
  },

  plan: {
    title: 'Plinth plan',
    scale: '1:250',
    spec: {
      ext: 0.22,
      int: 0.12,
      rooms: [
        { id: 'hall', x: 8, y: 5, w: 22, h: 12, type: 'gallery', name: 'Exhibition hall', label: [19, 8.2] },
        { id: 'core', x: 30.8, y: 7, w: 3.2, h: 8, type: 'wc', name: 'Core', noArea: true, labelSize: 6.5, label: [32.4, 13.6] },
        { id: 'plinth', x: 0, y: 0, w: 40, h: 24, type: 'none', name: null, floor: 'paving', noWalls: true },
        { id: 'pool', x: -10, y: 29, w: 34, h: 9, type: 'none', name: 'Reflecting pool', floor: 'water', noWalls: true },
      ],
      doors: [
        { a: 'hall', side: 's', at: 0.5, w: 3.2, kind: 'slide' },
        { a: 'hall', side: 'n', at: 0.25, w: 2.4, kind: 'slide' },
        { a: 'core', side: 'w', at: 0.5, w: 0.9, swing: 'a' },
      ],
      windows: [
        { room: 'hall', side: 's', full: true, margin: 0.2, mullion: 1.5 },
        { room: 'hall', side: 'n', full: true, margin: 0.2, mullion: 1.5 },
        { room: 'hall', side: 'w', full: true, margin: 0.2, mullion: 1.5 },
      ],
      columns: COLS_X.flatMap((x) => COLS_Y.map((y) => [x + 0.15, y + 0.15])),
      columnSize: 0.3,
      grid: { x: COLS_X.map((x) => x + 0.15), y: COLS_Y.map((y) => y + 0.15) },
      section: { y: 11, label: 'A', look: -1 },
      entrance: { x: 20, y: 26.6, dir: 'n' },
      extras({ dwg, M, px, sw }) {
        // roof plane above (dashed), oculus, plinth edge and steps
        const r0 = M([-4, -3]);
        const r1 = M([44, 27]);
        dwg.add('roofdash', `M${r0[0]} ${r0[1]}H${r1[0]}V${r1[1]}H${r0[0]}Z`, { stroke: 'd-k2', sw: sw * 0.7, dash: '10 5' });
        const o0 = M([17, 8]);
        const o1 = M([23, 14]);
        dwg.add('roofdash', `M${o0[0]} ${o0[1]}H${o1[0]}V${o1[1]}H${o0[0]}Z M${o0[0]} ${o0[1]}L${o1[0]} ${o1[1]}M${o1[0]} ${o0[1]}L${o0[0]} ${o1[1]}`, { stroke: 'd-k2', sw: sw * 0.7, dash: '10 5' });
        const p0 = M([0, 0]);
        const p1 = M([40, 24]);
        dwg.add('plinthedge', `M${p0[0]} ${p0[1]}H${p1[0]}V${p1[1]}H${p0[0]}Z`, { stroke: 'd-k', sw: sw * 1.4 });
        for (let i = 0; i < 3; i++) {
          const a = M([14 + i * 0.4, 24 + i * 0.45]);
          const b = M([26 - i * 0.4, 24 + (i + 1) * 0.45]);
          dwg.add('steps', `M${a[0]} ${b[1]}H${b[0]}`, { stroke: 'd-k', sw: sw * 0.7 });
        }
        dwg.label('Roof over', M([-3.4, 26.2])[0], M([-3.4, 26.2])[1], 6.5, { stroke: 'd-k2' });
        dwg.label('Oculus over', M([20, 11])[0], M([20, 11])[1] + 0.2 * px, 6.5, { anchor: 'middle', stroke: 'd-k2' });
      },
    },
  },

  section: {
    title: 'Section A–A',
    scale: '1:250',
    build(S) {
      S.ground([[-12, 0], [50, 0]], 2);
      S.cut([[0, 0], [40, 0], [40, 0.6], [0, 0.6]]);
      S.slab(-4, 44, 6.3, 0.7);
      S.cut([[17, 6.3], [17, 6.7], [17.2, 6.7], [17.2, 6.3]]);
      S.cut([[22.8, 6.3], [22.8, 6.7], [23, 6.7], [23, 6.3]]);
      S.glazing(8, 0.6, 5.0, 0.16);
      S.glazing(30, 0.6, 5.0, 0.16);
      S.slab(8, 30, 5.2, 0.2);
      S.glass.push([[17.2, 6.3], [22.8, 6.3], [22.8, 6.45], [17.2, 6.45]]);
      for (const x of COLS_X) S.beyond([[x, x < 0 || x > 40 ? 0 : 0.6], [x + 0.3, x < 0 || x > 40 ? 0 : 0.6], [x + 0.3, 5.6], [x, 5.6]], { fill: 'd-f1' });
      S.window(8.2, 0.6, 29.8, 5.0, 1.5);
      S.beyond([[30.8, 0.6], [34, 0.6], [34, 5.0], [30.8, 5.0]], { fill: 'd-f1' });
      S.beyond([[13, 0.6], [13.8, 0.6], [13.8, 1.7], [13, 1.7]], { fill: 'd-f0' });
      S.beyond([[19.6, 0.6], [20.4, 0.6], [20.4, 1.7], [19.6, 1.7]], { fill: 'd-f0' });
      S.signalLine([[20, 6.4], [20, 0.7]]);
      S.person(11, 0.6, 0);
      S.person(24, 0.6, 1);
      S.person(36, 0.6, 0);
      S.person(-6, 0, 1);
      S.tree(-9.5, 0, 9, 3.2);
      S.tree(48, 0, 8.5, 3.1);
      S.label(19.5, 3.2, 'Exhibition hall');
      S.level(0, '+0.000');
      S.level(0.6, '+0.600');
      S.level(6.3, '+6.300');
    },
  },

  elevation: { title: 'South elevation', scale: '1:250', levels: [0, 0.6, 6.3] },

  site: {
    title: 'Site plan',
    scale: '1:1000',
    seed: 'meridian',
    ctx: {
      view: [-56, -48, 92, 64],
      site: [[-14, -10], [54, -10], [54, 40], [-14, 40]],
      water: [[-80, 50], [-20, 47], [30, 52], [70, 48], [120, 51], [120, 100], [-80, 100]],
      shore: [[-80, 50], [-20, 47], [30, 52], [70, 48], [120, 51]],
      roads: [
        { rect: [-80, -32, 120, -25], name: 'Meridian Street', labelAt: 60 },
        { rect: [-80, 42, 120, 45], name: 'Seawall path', centre: false, labelAt: 70 },
      ],
      blocks: [[-80, -80, 120, -35]],
      trees: 34,
      keepClear: [[-16, -12, 56, 41]],
      labels: [
        { x: 20, y: 58, text: 'False Creek', size: 8 },
        { x: 70, y: 10, text: 'Park', size: 7 },
      ],
    },
  },
};
