/**
 * Mise's risograph illustrations.
 *
 * Every drawing is printed in two "plates", exactly like a two-colour riso zine:
 *  - plate A (`a`) prints in the fluorescent ink (--ink-a, pink by default);
 *  - plate B (`b`) prints in the second ink (--ink-b, cobalt by default).
 * The plates overlap with `mix-blend-mode: multiply` (screen in dark mode), so
 * wherever they cross you get the third, "overprint" colour for free. Plate A is
 * nudged by a few units so the print looks slightly misregistered.
 *
 * Markup conventions (200 × 200 canvas):
 *  - shapes with no fill print solid in the plate's ink (fill = currentColor);
 *  - `mask="H1"`, `"H2"`, `"H3"` print the shape as a fine / medium / coarse
 *    halftone; `"HL"` prints it as a line screen. The component swaps these for
 *    the plate's own screen (A at 15°, B at 75°);
 *  - `fill-rule="evenodd"` sub-paths knock holes through to the paper.
 *
 * The same markup renders in the browser (src/components/Riso.astro) and in the
 * Open Graph images (src/lib/og.ts), so a new motif only has to be drawn once.
 */

export const motifs = [
  'wine-glass',
  'bottle',
  'tomato',
  'bread',
  'oyster',
  'olives',
  'lemon',
  'fish',
  'egg',
  'croissant',
  'coffee',
  'cocktail',
  'grapes',
  'cheese',
  'fig',
  'tin',
  'cutlery',
] as const;
export type Motif = (typeof motifs)[number];

/**
 * Which plate carries most of the drawing. Halftone "suns" behind an
 * illustration are printed in the *other* ink so the drawing stays crisp.
 */
export const dominantPlate: Record<Motif, 'a' | 'b'> = {
  'wine-glass': 'b',
  bottle: 'b',
  tomato: 'a',
  bread: 'a',
  oyster: 'b',
  olives: 'b',
  lemon: 'a',
  fish: 'b',
  egg: 'a',
  croissant: 'a',
  coffee: 'b',
  cocktail: 'a',
  grapes: 'b',
  cheese: 'a',
  fig: 'a',
  tin: 'b',
  cutlery: 'b',
};

/** Plain-language names, used when an illustration needs a text alternative. */
export const motifNames: Record<Motif, string> = {
  'wine-glass': 'a glass of wine',
  bottle: 'a bottle of wine',
  tomato: 'tomatoes and a basil leaf',
  bread: 'a sourdough loaf on a board',
  oyster: 'an oyster on the half shell',
  olives: 'olives on a cocktail pick',
  lemon: 'half a lemon',
  fish: 'a whole fish',
  egg: 'a fried egg on toast',
  croissant: 'a croissant',
  coffee: 'a cup of coffee',
  cocktail: 'a cocktail in a coupe glass',
  grapes: 'a bunch of grapes',
  cheese: 'a wedge of cheese and a knife',
  fig: 'a halved fig',
  tin: 'an open tin of sardines',
  cutlery: 'a fork and a knife',
};

/* -------------------------------------------------------------------------- */
/* Helpers                                                                     */
/* -------------------------------------------------------------------------- */

/** Small, stable hash so generated art varies per item but never between builds. */
export function hash(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Pick a stable item from a list based on a seed string. */
export function pick<T>(list: readonly T[], seed: string): T {
  return list[hash(seed) % list.length];
}

/** Misregistration offset for plate A (in canvas units), stable per seed. */
export function misregister(seed: string): { dx: number; dy: number } {
  const h = hash(seed);
  const sx = h & 1 ? 1 : -1;
  const sy = h & 2 ? 1 : -1;
  return { dx: sx * (1.6 + ((h >>> 2) % 5) * 0.45), dy: sy * (1.2 + ((h >>> 5) % 5) * 0.4) };
}

const f = (n: number) => Number(n.toFixed(1));

/** A circle as a path sub-command (lets many dots share one element). */
function circ(cx: number, cy: number, r: number): string {
  return `M${f(cx - r)} ${f(cy)}a${r} ${r} 0 1 0 ${f(2 * r)} 0a${r} ${r} 0 1 0 ${f(-2 * r)} 0Z`;
}

/** Ellipses radiating from a centre — tomato calyxes, fig pips, lemon pips. */
function radial(cx: number, cy: number, count: number, dist: number, rx: number, ry: number, start = 0, mask = ''): string {
  let out = '';
  for (let i = 0; i < count; i++) {
    const angle = start + (360 / count) * i;
    const rad = (angle * Math.PI) / 180;
    const x = f(cx + dist * Math.sin(rad));
    const y = f(cy - dist * Math.cos(rad));
    out += `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${f(angle)} ${x} ${y})"${mask ? ` mask="${mask}"` : ''}/>`;
  }
  return out;
}

/** A fan of leaves (ellipses rotated around one point) — calyxes and herb sprigs. */
function fan(cx: number, cy: number, angles: number[], rx: number, ry: number): string {
  return angles
    .map((a) => `<ellipse cx="${cx}" cy="${f(cy - ry + 1)}" rx="${rx}" ry="${ry}" transform="rotate(${a} ${cx} ${cy})"/>`)
    .join('');
}

/**
 * A hand-cut, slightly irregular closed shape (Catmull-Rom curve through
 * jittered points on an ellipse). Stable for a given seed.
 */
function blob(cx: number, cy: number, rx: number, ry: number, n: number, amp: number, seed: string, scale = 1): string {
  let h = hash(seed);
  const rand = () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0;
    h = Math.imul(h ^ (h >>> 13), 3266489909) >>> 0;
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
  const pts = Array.from({ length: n }, (_, i) => {
    const t = (i / n) * Math.PI * 2;
    const r = (1 + (rand() - 0.5) * 2 * amp) * scale;
    return [cx + Math.cos(t) * rx * r, cy + Math.sin(t) * ry * r];
  });
  const at = (i: number) => pts[(i + n) % n];
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`;
  }
  return `${d} Z`;
}

const stroke = (w: number, extra = '') =>
  `fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra ? ` ${extra}` : ''}`;

/* -------------------------------------------------------------------------- */
/* The motifs                                                                  */
/* -------------------------------------------------------------------------- */

const grapes: [number, number][] = [
  [78, 70], [104, 70], [130, 70],
  [65, 93], [91, 93], [117, 93], [143, 93],
  [78, 116], [104, 116], [130, 116],
  [91, 139], [117, 139],
  [104, 162],
];

const oysterShell = blob(100, 106, 76, 62, 18, 0.07, 'oyster-shell');
const oysterFlesh = blob(102, 106, 46, 36, 12, 0.06, 'oyster-flesh');

const sardineOutline = (y: number) =>
  `M34 ${y} C58 ${y - 11} 120 ${y - 11} 146 ${y - 3} L168 ${y - 11} L163 ${y} L168 ${y + 11} L146 ${y + 3} C120 ${y + 11} 58 ${y + 11} 34 ${y} Z`;
const sardine = (y: number) => `${sardineOutline(y)} ${circ(44, y - 1, 2.6)}`;

export const art: Record<Motif, { a: string; b: string }> = {
  'wine-glass': {
    a: `
      <circle cx="130" cy="74" r="56" mask="H2"/>
      <path d="M60 80 C61 100 69 112 84 119 C91 123 96 124 100 124 C104 124 109 123 116 119 C131 112 139 100 140 80 Z"/>
      <ellipse cx="112" cy="184" rx="52" ry="7" mask="H3"/>`,
    b: `
      <path d="M58 34 C56 72 62 104 84 120 C91 124 96 126 100 126 C104 126 109 124 116 120 C138 104 144 72 142 34 Z" ${stroke(5)}/>
      <path d="M60 80 Q100 89 140 80" ${stroke(3)}/>
      <path d="M97 124 H103 V172 H97 Z"/>
      <ellipse cx="100" cy="176" rx="32" ry="7"/>
      <path d="M72 44 C70 62 71 80 76 94" ${stroke(4)}/>
      <path d="M124 40 C131 60 131 84 122 102 C135 90 139 66 137 40 Z" mask="H1"/>
      <path d="M160 26 L164 37 L175 41 L164 45 L160 56 L156 45 L145 41 L156 37 Z"/>`,
  },

  bottle: {
    a: `
      <circle cx="58" cy="148" r="46" mask="H2"/>
      <path d="M72 112 H128 V158 H72 Z"/>
      <path d="M88 14 H112 V42 H88 Z"/>
      <path d="M118 98 C125 106 128 114 128 124 V176 C128 180 126 182 122 182 H118 Z" mask="H3"/>`,
    b: `
      <path fill-rule="evenodd" d="M88 14 H112 V50 C112 62 134 68 134 94 V178 C134 184 130 188 124 188 H76 C70 188 66 184 66 178 V94 C66 68 88 62 88 50 Z M72 112 H128 V158 H72 Z M76 90 H81 V106 H76 Z M76 164 H81 V178 H76 Z"/>
      <path d="M82 124 H118 V130 H82 Z M88 137 H112 V141 H88 Z M84 147 H116 V150 H84 Z"/>
      <path d="M150 40 C162 38 170 46 168 58" ${stroke(4)}/>
      <path d="M158 66 C168 70 172 80 168 90" ${stroke(4)}/>`,
  },

  tomato: {
    a: `
      <path fill-rule="evenodd" d="M94 58 C128 56 154 82 152 116 C150 150 126 172 94 172 C60 172 36 148 36 116 C36 84 60 60 94 58 Z M62 96 C66 84 76 78 86 78 C78 86 72 94 68 104 C64 106 60 102 62 96 Z"/>
      <circle cx="158" cy="152" r="26" mask="H3"/>`,
    b: `
      ${fan(94, 64, [-80, -42, -4, 36, 76], 5, 14)}
      <path d="M94 58 C93 48 97 40 106 34" ${stroke(5)}/>
      <path d="M152 116 C150 150 126 172 94 172 C122 162 140 142 142 114 C142 98 136 84 126 74 C142 82 152 98 152 116 Z" mask="H2"/>
      ${fan(158, 128, [-70, -25, 25, 70], 3, 8)}
      <path d="M106 34 C116 20 138 18 150 28 C138 40 120 42 106 34 Z"/>
      <path d="M108 36 C122 38 134 48 136 62 C122 60 112 50 108 36 Z" mask="H1"/>
      <path d="M108 35 C120 30 132 28 144 29" ${stroke(1.5)}/>`,
  },

  bread: {
    a: `
      <path fill-rule="evenodd" d="M24 126 C22 94 54 70 100 68 C148 66 180 90 178 124 C177 146 150 160 100 160 C52 160 26 150 24 126 Z M48 113 C78 92 122 86 156 94 C124 93 82 99 50 119 Z M60 133 C86 121 116 119 144 122 C116 125 88 129 62 137 Z"/>`,
    b: `
      <path d="M30 108 C40 86 68 72 100 70 C138 68 166 84 174 108 C150 96 124 90 100 90 C72 90 48 98 30 108 Z" mask="H2"/>
      <path d="M24 126 C26 150 52 160 100 160 C150 160 177 146 178 124 C176 152 150 168 100 168 C50 168 24 154 24 126 Z"/>
      <path d="M12 168 H188 V180 H12 Z"/>
      <path d="M188 171 H198 V177 H188 Z"/>
      <path d="${circ(70, 82, 1.8)} ${circ(92, 76, 1.5)} ${circ(118, 78, 2)} ${circ(138, 84, 1.5)} ${circ(82, 100, 1.4)} ${circ(128, 104, 1.8)}"/>`,
  },

  oyster: {
    a: `
      <path fill-rule="evenodd" d="${oysterFlesh} M86 92 C92 86 102 84 110 86 C102 90 94 96 88 104 C84 102 84 96 86 92 Z"/>
      <circle cx="162" cy="164" r="24" mask="H3"/>`,
    b: `
      <path fill-rule="evenodd" d="${oysterShell} ${oysterFlesh}" mask="H2"/>
      <path d="${oysterShell}" ${stroke(5)}/>
      <path d="${blob(100, 106, 76, 62, 18, 0.07, 'oyster-shell', 0.84)}" ${stroke(2.5, 'stroke-dasharray="26 14"')}/>
      <path d="${blob(100, 106, 76, 62, 18, 0.07, 'oyster-shell', 0.7)}" ${stroke(2, 'stroke-dasharray="14 18"')}/>
      <path d="${oysterFlesh}" ${stroke(3, 'stroke-dasharray="3 7"')}/>
      <path d="M162 140 V188 M138 164 H186 M145 147 L179 181 M179 147 L145 181" ${stroke(3)}/>`,
  },

  olives: {
    a: `
      <ellipse cx="100" cy="178" rx="74" ry="12" mask="H2"/>
      <g transform="rotate(-44 70 132)"><ellipse cx="78" cy="132" rx="7.5" ry="6.5"/></g>
      <g transform="rotate(-44 104 98)"><ellipse cx="112" cy="98" rx="7.5" ry="6.5"/></g>
      <g transform="rotate(-44 138 64)"><ellipse cx="146" cy="64" rx="7.5" ry="6.5"/></g>
      <path d="M170 33 L194 20 L189 46 Z"/>`,
    b: `
      <path d="M28 176 L180 30" ${stroke(4)}/>
      <g transform="rotate(-44 70 132)"><path fill-rule="evenodd" d="M46 132 A24 18 0 1 0 94 132 A24 18 0 1 0 46 132 Z ${circ(78, 132, 5.5)} M54 124 a5 2.6 0 1 0 10 0 a5 2.6 0 1 0 -10 0 Z"/></g>
      <g transform="rotate(-44 104 98)"><path fill-rule="evenodd" d="M80 98 A24 18 0 1 0 128 98 A24 18 0 1 0 80 98 Z ${circ(112, 98, 5.5)} M88 90 a5 2.6 0 1 0 10 0 a5 2.6 0 1 0 -10 0 Z"/></g>
      <g transform="rotate(-44 138 64)"><path fill-rule="evenodd" d="M114 64 A24 18 0 1 0 162 64 A24 18 0 1 0 114 64 Z ${circ(146, 64, 5.5)} M122 56 a5 2.6 0 1 0 10 0 a5 2.6 0 1 0 -10 0 Z"/></g>`,
  },

  lemon: {
    a: `
      <path fill-rule="evenodd" d="M28 102 A72 72 0 1 0 172 102 A72 72 0 1 0 28 102 Z M38 102 A62 62 0 1 0 162 102 A62 62 0 1 0 38 102 Z"/>
      <circle cx="100" cy="102" r="58" mask="H3"/>`,
    b: `
      <path fill-rule="evenodd" d="M28 102 A72 72 0 1 0 172 102 A72 72 0 1 0 28 102 Z M38 102 A62 62 0 1 0 162 102 A62 62 0 1 0 38 102 Z" mask="H1"/>
      <path d="M42 102 H158 M100 44 V160 M59 61 L141 143 M141 61 L59 143" ${stroke(4)}/>
      <circle cx="100" cy="102" r="7"/>
      ${radial(100, 102, 4, 27, 3, 6.5, 22)}`,
  },

  fish: {
    a: `
      <path d="M74 100 C86 80 118 76 140 96 C118 118 86 120 74 100 Z" mask="H2"/>
      <path d="M84 68 C98 46 124 48 138 70 C120 64 100 62 84 68 Z"/>
      <path d="M84 110 C92 122 102 128 116 128 C104 118 96 112 84 110 Z"/>
      <circle cx="48" cy="92" r="3.4"/>
      <circle cx="156" cy="166" r="20" mask="H3"/>`,
    b: `
      <path fill-rule="evenodd" d="M16 100 C44 62 110 56 148 92 L184 62 C180 82 180 118 184 138 L148 108 C110 144 44 138 16 100 Z ${circ(48, 92, 6.5)} M66 76 C74 90 74 110 66 124 C70 110 70 90 66 76 Z"/>
      <path d="M156 146 V186 M136 166 H176 M142 152 L170 180 M170 152 L142 180" ${stroke(3)}/>
      <path d="M30 168 C50 160 74 160 96 168" ${stroke(4)}/>
      ${fan(40, 168, [-60, -20], 3, 9)}
      ${fan(68, 162, [-50, 0, 50], 3, 9)}`,
  },

  egg: {
    a: `
      <path fill-rule="evenodd" d="M38 62 C38 40 64 32 100 32 C136 32 162 40 162 62 C162 72 156 76 156 84 V160 C156 166 152 170 146 170 H54 C48 170 44 166 44 160 V84 C44 76 38 72 38 62 Z M66 96 C62 76 84 66 102 72 C122 64 146 78 138 100 C150 118 132 140 112 134 C96 148 70 140 70 122 C58 116 60 104 66 96 Z"/>
      <circle cx="104" cy="104" r="19"/>`,
    b: `
      <path fill-rule="evenodd" d="M38 62 C38 40 64 32 100 32 C136 32 162 40 162 62 C162 72 156 76 156 84 V160 C156 166 152 170 146 170 H54 C48 170 44 166 44 160 V84 C44 76 38 72 38 62 Z M50 66 C50 50 70 44 100 44 C130 44 150 50 150 66 C150 74 144 78 144 86 V156 C144 158 143 158 142 158 H58 C57 158 56 158 56 156 V86 C56 78 50 74 50 66 Z" mask="H2"/>
      <path d="M38 62 C38 40 64 32 100 32 C136 32 162 40 162 62 C162 72 156 76 156 84 V160 C156 166 152 170 146 170 H54 C48 170 44 166 44 160 V84 C44 76 38 72 38 62 Z" ${stroke(4)}/>
      <path d="M66 96 C62 76 84 66 102 72 C122 64 146 78 138 100 C150 118 132 140 112 134 C96 148 70 140 70 122 C58 116 60 104 66 96 Z" ${stroke(3)}/>
      <path d="M116 92 C126 101 125 116 112 122 C120 114 121 103 116 92 Z" mask="H1"/>
      <path d="${circ(84, 88, 1.6)} ${circ(128, 84, 1.4)} ${circ(90, 126, 1.5)} ${circ(130, 118, 1.6)} ${circ(78, 110, 1.3)}"/>
      <path d="M84 150 L92 144 M110 152 L118 148 M64 140 L70 134" ${stroke(3)}/>`,
  },

  croissant: {
    a: `
      <path d="M16 146 C22 100 58 62 100 60 C142 62 178 100 184 146 C174 134 160 130 148 138 C138 114 120 104 100 104 C80 104 62 114 52 138 C40 130 26 134 16 146 Z"/>`,
    b: `
      <path d="M52 138 C62 114 80 104 100 104 C120 104 138 114 148 138 C140 126 122 118 100 118 C78 118 60 126 52 138 Z" mask="H2"/>
      <path d="M16 146 C22 100 58 62 100 60 C142 62 178 100 184 146 C174 134 160 130 148 138 C138 114 120 104 100 104 C80 104 62 114 52 138 C40 130 26 134 16 146 Z" ${stroke(3.5)}/>
      <path d="M40 98 C46 108 50 122 52 136 M66 72 C72 84 76 96 78 108 M100 61 C98 74 99 90 100 104 M134 72 C128 84 124 96 122 108 M160 98 C154 108 150 122 148 136" ${stroke(3.5)}/>
      <path d="M58 86 C66 82 74 80 82 80 M118 80 C126 80 134 82 142 86" ${stroke(2, 'stroke-dasharray="2 5"')}/>
      <ellipse cx="100" cy="174" rx="70" ry="8" mask="H1"/>
      <path d="${circ(36, 172, 2)} ${circ(166, 176, 2.4)} ${circ(154, 184, 1.6)}"/>`,
  },

  coffee: {
    a: `
      <circle cx="132" cy="96" r="54" mask="H2"/>
      <path fill-rule="evenodd" d="M44 86 A52 12 0 1 0 148 86 A52 12 0 1 0 44 86 Z M90 84 C86 80 90 75 96 79 C102 75 106 80 102 84 L96 90 Z"/>
      <path d="M76 64 C68 54 82 48 74 38" ${stroke(5)}/>
      <path d="M98 66 C90 54 106 46 98 32" ${stroke(5)}/>
      <path d="M120 64 C112 54 126 48 118 38" ${stroke(5)}/>`,
    b: `
      <path d="M44 86 H148 V112 C148 142 124 160 96 160 C68 160 44 142 44 112 Z"/>
      <path d="M148 96 C172 92 174 130 146 128" ${stroke(9)}/>
      <ellipse cx="98" cy="166" rx="78" ry="12" mask="H2"/>
      <path d="M22 166 C40 178 156 178 174 166" ${stroke(4)}/>`,
  },

  cocktail: {
    a: `
      <path d="M42 64 H158 C152 88 128 100 100 100 C72 100 48 88 42 64 Z"/>
      <path d="M126 54 C134 36 160 34 168 48 C174 60 162 72 150 66 C140 62 144 50 154 50" ${stroke(6)}/>
      <circle cx="56" cy="36" r="10"/>
      <ellipse cx="112" cy="182" rx="58" ry="7" mask="H3"/>`,
    b: `
      <path d="M38 56 H162 C160 88 132 104 100 104 C68 104 40 88 38 56 Z" ${stroke(5)}/>
      <path d="M97 104 H103 V164 H97 Z"/>
      <ellipse cx="100" cy="167" rx="32" ry="7"/>
      <path d="M60 28 C66 36 70 46 72 60" ${stroke(3)}/>
      <path d="M48 64 C60 82 80 92 100 92" ${stroke(3)}/>
      <path d="M30 26 L34 36 L44 40 L34 44 L30 54 L26 44 L16 40 L26 36 Z" mask="H1"/>`,
  },

  grapes: {
    a: `
      <path d="M116 50 C118 28 142 16 168 22 C166 38 158 48 148 50 C160 56 164 66 160 78 C144 76 130 68 120 56 Z"/>
      <path d="${circ(91, 93, 13)} ${circ(130, 116, 13)} ${circ(104, 162, 13)}" mask="H3"/>
      <path d="M150 62 C170 64 176 84 162 90 C152 94 150 82 158 80" ${stroke(3)}/>`,
    b: `
      <path fill-rule="evenodd" d="${grapes.map(([x, y]) => `${circ(x, y, 13)} ${circ(x - 4, y - 5, 3)}`).join(' ')}"/>
      <path d="M104 57 C104 44 110 34 120 28" ${stroke(5)}/>
      <path d="M130 40 L150 32" ${stroke(2.5)}/>`,
  },

  cheese: {
    a: `
      <path fill-rule="evenodd" d="M20 156 L180 156 L180 74 Z ${circ(150, 128, 10)} ${circ(122, 146, 6)} ${circ(164, 104, 6)} ${circ(98, 148, 4)}"/>`,
    b: `
      <path d="M172 78 L180 74 L180 156 L172 156 Z"/>
      <path d="M20 156 L180 156 L180 140 L52 140 Z" mask="H2"/>
      <path d="M28 66 L112 44 L116 56 L32 76 Z" mask="H1"/>
      <path d="M28 66 L112 44 L116 56 L32 76 Z" ${stroke(3)}/>
      <path d="M112 44 L152 34 C158 33 160 44 154 46 L116 56 Z"/>
      <path d="M12 168 H188" ${stroke(4)}/>`,
  },

  fig: {
    a: `
      <circle cx="152" cy="56" r="38" mask="H2"/>
      <path fill-rule="evenodd" d="M100 46 C106 56 114 64 124 72 C144 86 150 108 146 130 C140 154 122 168 100 168 C78 168 60 154 54 130 C50 108 56 86 76 72 C86 64 94 56 100 46 Z M84 124 A16 26 0 1 0 116 124 A16 26 0 1 0 84 124 Z"/>`,
    b: `
      <path fill-rule="evenodd" d="M100 24 C108 40 118 50 132 60 C156 76 166 104 160 130 C152 162 126 182 100 182 C74 182 48 162 40 130 C34 104 44 76 68 60 C82 50 92 40 100 24 Z M100 46 C106 56 114 64 124 72 C144 86 150 108 146 130 C140 154 122 168 100 168 C78 168 60 154 54 130 C50 108 56 86 76 72 C86 64 94 56 100 46 Z"/>
      <path d="M100 26 C100 18 104 12 112 9" ${stroke(5)}/>
      ${radial(100, 124, 12, 34, 2.4, 5)}
      ${radial(100, 124, 10, 23, 2, 4, 18)}`,
  },

  tin: {
    a: `
      <path d="M28 70 C32 38 110 20 176 34 L178 70 Z" mask="H2"/>
      <path fill-rule="evenodd" d="${sardine(99)} ${sardine(120)} ${sardine(141)}"/>`,
    b: `
      <path fill-rule="evenodd" d="M26 70 H174 C182 70 188 76 188 84 V150 C188 158 182 164 174 164 H26 C18 164 12 158 12 150 V84 C12 76 18 70 26 70 Z M30 82 H170 C174 82 176 84 176 88 V146 C176 150 174 152 170 152 H30 C26 152 24 150 24 146 V88 C24 84 26 82 30 82 Z"/>
      <path fill-rule="evenodd" d="M28 86 H172 V148 H28 Z ${sardineOutline(99)} ${sardineOutline(120)} ${sardineOutline(141)}" mask="HL"/>
      <path d="M58 99 L64 92 M58 99 L64 106 M58 120 L64 113 M58 120 L64 127 M58 141 L64 134 M58 141 L64 148" ${stroke(2)}/>
      <path d="M176 34 C190 28 198 42 188 50 C182 54 176 48 180 42" ${stroke(4)}/>
      <path d="M28 70 C32 38 110 20 176 34" ${stroke(3)}/>`,
  },

  cutlery: {
    a: `
      <circle cx="100" cy="108" r="72" mask="H2"/>
      <path d="M124 18 C142 28 150 60 148 100 L142 102 V184 C142 188 138 191 133 191 C128 191 124 188 124 184 Z"/>`,
    b: `
      <path d="M64 18 V62 C64 74 70 80 76 82 V184 C76 188 80 191 85 191 C90 191 94 188 94 184 V82 C100 80 106 74 106 62 V18 H100 V58 H94 V18 H88 V58 H82 V18 H76 V58 H70 V18 Z"/>
      <path d="M128 28 C138 40 142 64 140 96 L132 98 Z" mask="H1"/>`,
  },
};

/** Swap the halftone placeholders for a plate's own screens. */
export function plateMarkup(markup: string, plate: 'a' | 'b', idPrefix = 'm'): string {
  return markup.replace(/mask="H([123L])"/g, (_, level: string) => `mask="url(#${idPrefix}${plate}${level.toLowerCase()})"`);
}

/**
 * Halftone screens as SVG <defs>: one dot pattern + mask per density and plate.
 * Plate A is screened at 15°, plate B at 75° (classic two-colour screen angles).
 * Used once per page by RisoDefs.astro and inside every OG image.
 */
export function screenDefs(idPrefix = 'm', scale = 1): string {
  const screens: Record<string, { size: number; r?: number; line?: number }> = {
    '1': { size: 5.2, r: 1.15 },
    '2': { size: 6, r: 1.95 },
    '3': { size: 7.5, r: 2.95 },
    l: { size: 5, line: 1.7 },
  };
  let out = '';
  for (const [plate, angle] of [
    ['a', 15],
    ['b', 75],
  ] as const) {
    for (const [level, s] of Object.entries(screens)) {
      const id = `${idPrefix}${plate}${level}`;
      const size = f(s.size * scale);
      const shape = s.line
        ? `<rect width="${size}" height="${f(s.line * scale)}" fill="#fff"/>`
        : `<circle cx="${f(size / 2)}" cy="${f(size / 2)}" r="${f((s.r ?? 1) * scale)}" fill="#fff"/>`;
      out +=
        `<pattern id="${id}p" width="${size}" height="${size}" patternUnits="userSpaceOnUse" patternTransform="rotate(${angle})">${shape}</pattern>` +
        `<mask id="${id}" maskUnits="userSpaceOnUse" x="-400" y="-400" width="1200" height="1200"><rect x="-400" y="-400" width="1200" height="1200" fill="url(#${id}p)"/></mask>`;
    }
  }
  return out;
}
