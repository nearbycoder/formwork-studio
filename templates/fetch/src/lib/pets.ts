/**
 * Fetch — original flat-bold animal illustrations, generated in code.
 *
 * Every animal is built from simple geometric shapes on a 200 × 200 canvas,
 * with chunky dark outlines and flat colour fills. The same drawing code is
 * used for inline SVG on the site (colours come from CSS custom properties in
 * tokens.css, so the art follows dark mode and the colour presets) and for the
 * Open Graph images (literal hex colours, rendered by Sharp).
 *
 * Content files pick an animal with a small `art` object, for example:
 *   art: { species: dog, breed: floppy, coat: caramel, accent: chocolate, mood: happy, prop: stethoscope }
 */

export const speciesList = ['dog', 'cat', 'rabbit', 'bird', 'tortoise', 'guinea-pig'] as const;
export type Species = (typeof speciesList)[number];

export const dogBreeds = ['floppy', 'pointy', 'fold', 'fluffy', 'pug'] as const;
export const catBreeds = ['tabby', 'plain', 'patched'] as const;
export const rabbitBreeds = ['upright', 'lop'] as const;
export const birdBreeds = ['budgie', 'cockatiel'] as const;
export const breeds = [...new Set([...dogBreeds, ...catBreeds, ...rabbitBreeds, ...birdBreeds])] as const;
export type Breed = (typeof breeds)[number];

/** Fur, feather and shell colours. */
export const coats = ['cream', 'white', 'ginger', 'caramel', 'chocolate', 'charcoal', 'black', 'grey', 'golden', 'apricot', 'leaf'] as const;
export type Coat = (typeof coats)[number];

/** The four brights plus two supporting pops, used for tiles, collars and props. */
export const brights = ['tomato', 'sky', 'sun', 'grass', 'pink', 'lilac'] as const;
export type Bright = (typeof brights)[number];

export const moods = ['happy', 'smile', 'curious', 'wink', 'sleepy', 'tongue', 'worried', 'smug'] as const;
export type Mood = (typeof moods)[number];

export const props = [
  'none',
  'stethoscope',
  'cone',
  'toothbrush',
  'bandage',
  'clipboard',
  'siren',
  'bubbles',
  'nightcap',
  'bowl',
  'hearts',
  'bow',
  'bandana',
  'glasses',
  'book',
] as const;
export type Prop = (typeof props)[number];

type ColorKey = Coat | Bright | 'ink' | 'shine' | 'blush' | 'tongue' | 'glass' | 'paper' | 'steel';

/** Literal colours (light palette) — used by the OG image renderer. Keep in sync with tokens.css. */
export const petHex: Record<ColorKey, string> = {
  cream: '#fff1d6',
  white: '#ffffff',
  ginger: '#ff9f45',
  caramel: '#e3a867',
  chocolate: '#9a5e40',
  charcoal: '#57557a',
  black: '#2c2a48',
  grey: '#bcc1d8',
  golden: '#ffcf5c',
  apricot: '#ffc9a0',
  leaf: '#a7d86a',
  tomato: '#ff5b3a',
  sky: '#3fa9f5',
  sun: '#ffc933',
  grass: '#33c06b',
  pink: '#ff9ec2',
  lilac: '#b7a6ff',
  ink: '#1c1a3a',
  shine: '#ffffff',
  blush: '#ff8fb1',
  tongue: '#ff6f91',
  glass: '#e6f5ff',
  paper: '#fffdf8',
  steel: '#a9b0cc',
};

/** Any colour an animal can be painted in. */
export type Fill = Coat | Bright;

export interface PetOptions {
  species: Species;
  breed?: Breed;
  coat?: Fill;
  /** Ears, patches and markings. */
  accent?: Fill;
  /** Muzzle, chest and face colour. */
  muzzle?: Fill;
  mood?: Mood;
  prop?: Prop;
  /** Colour of the collar, bandana, bow or prop highlights. */
  collar?: Bright;
  /** Spots (dogs), stripes (cats) on/off. */
  markings?: boolean;
}

export type RenderMode = 'css' | 'hex';

interface Ctx {
  /** Fill attribute(s) for a colour key. */
  f: (key: ColorKey) => string;
  /** Fill with no outline. */
  fn: (key: ColorKey) => string;
  /** Stroke attribute for a colour key (for lines drawn in a colour). */
  s: (key: ColorKey) => string;
  uid: string;
}

function ctxFor(mode: RenderMode, uid: string): Ctx {
  return mode === 'css'
    ? { f: (k) => `class="pf-${k}"`, fn: (k) => `class="pf-${k} pn"`, s: (k) => `class="ps-${k}"`, uid }
    : { f: (k) => `fill="${petHex[k]}"`, fn: (k) => `fill="${petHex[k]}" stroke="none"`, s: (k) => `stroke="${petHex[k]}"`, uid };
}

const NS = 'stroke="none"';

/* ---------------------------------------------------------------------------
   Faces
   ------------------------------------------------------------------------ */

let darkFace = false;
function eye(c: Ctx, x: number, y: number, r: number): string {
  const iris = darkFace ? `<circle cx="${x}" cy="${y}" r="${r + 3.5}" ${c.f('sun')} stroke-width="3"/>` : '';
  return `${iris}<circle cx="${x}" cy="${y}" r="${r}" ${c.fn('ink')}/><circle cx="${x - r * 0.32}" cy="${y - r * 0.34}" r="${Math.max(1.6, r * 0.34)}" ${c.fn('shine')}/>`;
}

/** Eyes for a mood. `dx` is half the distance between the eyes. */
function eyes(c: Ctx, mood: Mood, cx: number, y: number, dx: number, r = 6.5): string {
  const L = cx - dx;
  const R = cx + dx;
  const lid = darkFace ? ` ${c.s('cream')}` : '';
  const arcUp = (x: number) => `<path d="M${x - 8} ${y + 3} Q${x} ${y - 8} ${x + 8} ${y + 3}" fill="none"${lid}/>`;
  const arcDown = (x: number) => `<path d="M${x - 8} ${y - 1} Q${x} ${y + 7} ${x + 8} ${y - 1}" fill="none"${lid}/>`;
  switch (mood) {
    case 'happy':
      return arcUp(L) + arcUp(R);
    case 'sleepy':
      return arcDown(L) + arcDown(R);
    case 'wink':
      return arcUp(L) + eye(c, R, y, r);
    case 'curious':
      return eye(c, L, y, r + 2) + eye(c, R, y, r + 2);
    case 'worried':
      return (
        eye(c, L, y + 1, r) +
        eye(c, R, y + 1, r) +
        `<path d="M${L - 9} ${y - 12} L${L + 6} ${y - 16}" fill="none" stroke-width="4"/><path d="M${R + 9} ${y - 12} L${R - 6} ${y - 16}" fill="none" stroke-width="4"/>`
      );
    case 'smug':
      return [L, R]
        .map(
          (x) =>
            `<circle cx="${x}" cy="${y}" r="${r + 0.5}" ${c.fn('ink')}/><path d="M${x - r - 3} ${y - 1.5} H${x + r + 3}" fill="none" stroke-width="4.5"/>`,
        )
        .join('');
    default:
      return eye(c, L, y, r) + eye(c, R, y, r);
  }
}

function cheeks(c: Ctx, cx: number, y: number, dx: number, r = 7): string {
  return `<circle cx="${cx - dx}" cy="${y}" r="${r}" ${c.fn('blush')} opacity=".7"/><circle cx="${cx + dx}" cy="${y}" r="${r}" ${c.fn('blush')} opacity=".7"/>`;
}

/** A "w" mouth under the nose; open variants add a tongue or an "o". */
function mouth(c: Ctx, mood: Mood, cx: number, y: number, w = 10): string {
  if (mood === 'worried') return `<ellipse cx="${cx}" cy="${y + 6}" rx="4.5" ry="5.5" ${c.fn('ink')}/>`;
  if (mood === 'curious') return `<path d="M${cx} ${y - 2} V${y + 3}" fill="none" stroke-width="4"/><ellipse cx="${cx}" cy="${y + 8}" rx="4" ry="4.5" ${c.fn('ink')}/>`;
  const smile = `<path d="M${cx} ${y - 3} V${y + 2} M${cx - w} ${y + 3} Q${cx - w / 2} ${y + 9} ${cx} ${y + 2} Q${cx + w / 2} ${y + 9} ${cx + w} ${y + 3}" fill="none" stroke-width="4.5"/>`;
  if (mood === 'tongue' || mood === 'happy') {
    return (
      `<path d="M${cx - 6} ${y + 5} V${y + 13} Q${cx} ${y + 21} ${cx + 6} ${y + 13} V${y + 5} Z" ${c.f('tongue')} stroke-width="4"/>` +
      `<path d="M${cx} ${y + 7} V${y + 13}" fill="none" stroke-width="2.5"/>` +
      smile
    );
  }
  return smile;
}

/* ---------------------------------------------------------------------------
   Bodies (shoulders for head-and-shoulders portraits)
   ------------------------------------------------------------------------ */

function shoulders(c: Ctx, coat: Fill, chest: Fill | null, top = 150): string {
  const body = `<path d="M26 214 C28 ${top + 6} 62 ${top - 4} 100 ${top - 4} C138 ${top - 4} 172 ${top + 6} 174 214 Z" ${c.f(coat)}/>`;
  const bib = chest ? `<path d="M76 ${top} Q100 ${top + 44} 124 ${top} Z" ${c.fn(chest)}/>` : '';
  return body + bib;
}

function collar(c: Ctx, color: Bright, y = 150, tag = true): string {
  return (
    `<path d="M60 ${y - 6} Q100 ${y + 12} 140 ${y - 6} L143 ${y + 6} Q100 ${y + 26} 57 ${y + 6} Z" ${c.f(color)}/>` +
    (tag ? `<circle cx="100" cy="${y + 26}" r="8" ${c.f('sun')}/><circle cx="100" cy="${y + 26}" r="2.5" ${c.fn('ink')}/>` : '')
  );
}

function bandana(c: Ctx, color: Bright, y = 150): string {
  return (
    `<path d="M58 ${y - 6} Q100 ${y + 12} 142 ${y - 6} L100 ${y + 44} Z" ${c.f(color)}/>` +
    [
      [84, y + 10],
      [100, y + 16],
      [116, y + 10],
      [92, y + 26],
      [108, y + 26],
    ]
      .map(([x, yy]) => `<circle cx="${x}" cy="${yy}" r="2.6" ${c.fn('paper')}/>`)
      .join('')
  );
}

/* ---------------------------------------------------------------------------
   Species
   ------------------------------------------------------------------------ */

function dog(c: Ctx, o: Required<Omit<PetOptions, 'breed'>> & { breed: Breed }): string {
  const { coat, accent, muzzle, mood, breed } = o;
  const out: string[] = [];
  const head = `<ellipse cx="100" cy="100" rx="52" ry="47" ${c.f(coat)}/>`;

  // Ears behind the head
  if (breed === 'pointy') {
    out.push(
      `<path d="M56 84 L48 30 Q49 22 57 26 L94 58 Z" ${c.f(coat)}/>`,
      `<path d="M144 84 L152 30 Q151 22 143 26 L106 58 Z" ${c.f(coat)}/>`,
      `<path d="M60 70 L56 40 L82 58 Z" ${c.fn('pink')}/>`,
      `<path d="M140 70 L144 40 L118 58 Z" ${c.fn('pink')}/>`,
    );
  }
  if (breed === 'fluffy') {
    out.push(
      `<circle cx="74" cy="62" r="22" ${c.f(coat)}/>`,
      `<circle cx="126" cy="62" r="22" ${c.f(coat)}/>`,
      `<circle cx="100" cy="50" r="26" ${c.f(coat)}/>`,
    );
  }

  out.push(shoulders(c, coat, muzzle === coat ? null : muzzle));
  if (o.prop === 'bandana') out.push(bandana(c, o.collar));
  else if (!['cone', 'nightcap', 'stethoscope', 'toothbrush'].includes(o.prop)) out.push(collar(c, o.collar));

  out.push(head);

  // Markings on the head
  if (breed === 'pug') {
    out.push(`<path d="M68 120 Q70 102 100 102 Q130 102 132 120 Q132 142 100 144 Q68 142 68 120 Z" ${c.fn(accent)}/>`);
  } else if (o.markings) {
    out.push(
      `<ellipse cx="80" cy="92" rx="15" ry="13" ${c.fn(accent)}/>`,
      `<circle cx="128" cy="72" r="5" ${c.fn(accent)}/>`,
      `<circle cx="138" cy="88" r="3.5" ${c.fn(accent)}/>`,
      `<circle cx="64" cy="70" r="4" ${c.fn(accent)}/>`,
    );
  }
  if (breed === 'fluffy') {
    out.push(`<path d="M64 74 Q100 58 136 74" fill="none" stroke-width="4"/>`);
  }

  // Muzzle, nose, mouth
  if (breed !== 'pug') out.push(`<ellipse cx="100" cy="122" rx="27" ry="19" ${c.f(muzzle)}/>`);
  else out.push(`<ellipse cx="100" cy="122" rx="25" ry="17" ${c.f(accent)}/>`);
  out.push(eyes(c, mood, 100, 94, 22));
  out.push(`<path d="M89 110 Q100 104 111 110 Q109 119 100 121 Q91 119 89 110 Z" ${c.f('ink')} stroke-width="3"/>`);
  out.push(`<ellipse cx="95" cy="110" rx="3.4" ry="2" ${c.fn('shine')}/>`);
  out.push(mouth(c, mood, 100, 125));
  if (mood !== 'smug') out.push(cheeks(c, 100, 114, 37));

  // Ears in front of the head
  if (breed === 'floppy') {
    out.push(
      `<path d="M60 62 Q34 62 32 98 Q31 128 48 134 Q62 134 66 110 Q70 80 60 62 Z" ${c.f(accent)}/>`,
      `<path d="M140 62 Q166 62 168 98 Q169 128 152 134 Q138 134 134 110 Q130 80 140 62 Z" ${c.f(accent)}/>`,
    );
  }
  if (breed === 'fold') {
    out.push(
      `<path d="M62 60 Q42 54 34 74 Q38 92 50 88 Q60 78 70 70 Z" ${c.f(accent)}/>`,
      `<path d="M138 60 Q158 54 166 74 Q162 92 150 88 Q140 78 130 70 Z" ${c.f(accent)}/>`,
    );
  }
  if (breed === 'pug') {
    out.push(
      `<path d="M58 62 Q44 58 40 74 Q48 84 58 78 Q64 72 68 66 Z" ${c.f(accent)}/>`,
      `<path d="M142 62 Q156 58 160 74 Q152 84 142 78 Q136 72 132 66 Z" ${c.f(accent)}/>`,
      `<path d="M86 66 Q100 60 114 66" fill="none" stroke-width="3.5"/>`,
    );
  }
  if (breed === 'fluffy') {
    out.push(
      `<circle cx="50" cy="104" r="14" ${c.f(accent)}/>`,
      `<circle cx="46" cy="124" r="13" ${c.f(accent)}/>`,
      `<circle cx="150" cy="104" r="14" ${c.f(accent)}/>`,
      `<circle cx="154" cy="124" r="13" ${c.f(accent)}/>`,
    );
  }
  return out.join('');
}

function cat(c: Ctx, o: Required<Omit<PetOptions, 'breed'>> & { breed: Breed }): string {
  const { coat, accent, muzzle, mood, breed } = o;
  const out: string[] = [];
  out.push(
    `<path d="M52 92 L56 32 Q58 24 66 29 L98 62 Z" ${c.f(coat)}/>`,
    `<path d="M148 92 L144 32 Q142 24 134 29 L102 62 Z" ${c.f(coat)}/>`,
    `<path d="M62 78 L63 44 L86 64 Z" ${c.fn('pink')}/>`,
    `<path d="M138 78 L137 44 L114 64 Z" ${c.fn('pink')}/>`,
  );
  out.push(shoulders(c, coat, muzzle === coat ? null : muzzle, 152));
  if (o.prop === 'bandana') out.push(bandana(c, o.collar, 152));
  else if (!['cone', 'nightcap', 'stethoscope', 'toothbrush'].includes(o.prop))
    out.push(collar(c, o.collar, 152, false), `<circle cx="100" cy="176" r="7" ${c.f('sun')}/><path d="M95 178 H105" fill="none" stroke-width="2.5"/>`);

  const headPath = 'M100 54 C140 54 158 78 158 106 C158 136 132 152 100 152 C68 152 42 136 42 106 C42 78 60 54 100 54 Z';
  out.push(`<path d="${headPath}" ${c.f(coat)}/>`);
  if (breed === 'patched') {
    out.push(
      `<clipPath id="${c.uid}-cathead"><path d="${headPath}"/></clipPath>`,
      `<g clip-path="url(#${c.uid}-cathead)" ${NS}><path d="M30 40 L104 40 Q96 70 78 86 Q60 100 30 98 Z" ${c.f(accent)}/><path d="M170 60 L130 60 Q118 80 128 104 Q140 118 170 116 Z" ${c.f('ginger')}/></g>`,
    );
  }
  if (breed === 'tabby' || o.markings) {
    out.push(
      `<path d="M90 60 L93 76 M100 57 V77 M110 60 L107 76" fill="none" stroke-width="4"/>`,
      `<path d="M44 100 H58 M45 112 H57 M156 100 H142 M155 112 H143" fill="none" stroke-width="4"/>`,
    );
  }
  out.push(`<path d="M80 122 Q100 108 120 122 Q122 138 100 140 Q78 138 80 122 Z" ${c.fn(muzzle)}/>`);
  out.push(eyes(c, mood, 100, 102, 22, 7));
  out.push(`<path d="M93 116 H107 L100 124 Z" ${c.f('pink')} stroke-width="3"/>`);
  out.push(mouth(c, mood === 'tongue' ? 'smile' : mood, 100, 127, 9));
  out.push(`<path d="M74 122 L44 116 M74 129 L42 131 M126 122 L156 116 M126 129 L158 131" fill="none" stroke-width="2.5"/>`);
  if (mood !== 'smug') out.push(cheeks(c, 100, 118, 38, 6));
  return out.join('');
}

function rabbit(c: Ctx, o: Required<Omit<PetOptions, 'breed'>> & { breed: Breed }): string {
  const { coat, accent, muzzle, mood, breed } = o;
  const out: string[] = [];
  const ear = (x: number, dir: 1 | -1) =>
    `<path d="M${x} 90 C${x - 10 * dir} 64 ${x - 16 * dir} 34 ${x - 8 * dir} 14 C${x - 2 * dir} 2 ${x + 14 * dir} 4 ${x + 16 * dir} 22 C${x + 18 * dir} 44 ${x + 14 * dir} 70 ${x + 10 * dir} 90 Z" ${c.f(coat)}/>` +
    `<path d="M${x + 1 * dir} 80 C${x - 4 * dir} 60 ${x - 8 * dir} 38 ${x - 3 * dir} 22 C${x + 2 * dir} 14 ${x + 9 * dir} 16 ${x + 10 * dir} 26 C${x + 11 * dir} 44 ${x + 8 * dir} 64 ${x + 6 * dir} 80 Z" ${c.fn('pink')}/>`;
  if (breed === 'lop') {
    out.push(ear(78, 1));
  } else {
    out.push(ear(80, 1), ear(120, -1));
  }
  out.push(shoulders(c, coat, muzzle === coat ? null : muzzle, 156));
  if (o.prop === 'bandana') out.push(bandana(c, o.collar, 156));
  out.push(`<ellipse cx="100" cy="116" rx="47" ry="43" ${c.f(coat)}/>`);
  if (o.markings) out.push(`<ellipse cx="122" cy="104" rx="16" ry="14" ${c.fn(accent)}/>`);
  if (breed === 'lop') {
    out.push(
      `<path d="M128 80 C156 74 172 98 168 130 C166 146 150 150 144 136 C140 118 138 98 128 80 Z" ${c.f(accent === coat ? coat : accent)}/>`,
    );
  }
  out.push(`<ellipse cx="100" cy="132" rx="22" ry="15" ${c.fn(muzzle)}/>`);
  out.push(eyes(c, mood, 100, 110, 20, 6.5));
  out.push(`<path d="M94 122 Q100 118 106 122 Q104 128 100 129 Q96 128 94 122 Z" ${c.f('pink')} stroke-width="3"/>`);
  out.push(`<path d="M100 129 V134 M91 136 Q96 140 100 134 Q104 140 109 136" fill="none" stroke-width="4"/>`);
  out.push(`<path d="M95 138 H105 V147 Q100 149 95 147 Z" ${c.f('paper')} stroke-width="3"/><path d="M100 138 V147" fill="none" stroke-width="2"/>`);
  out.push(`<path d="M80 128 L54 122 M80 134 L54 138 M120 128 L146 122 M120 134 L146 138" fill="none" stroke-width="2.5"/>`);
  if (mood !== 'smug') out.push(cheeks(c, 100, 124, 32, 6));
  return out.join('');
}

function bird(c: Ctx, o: Required<Omit<PetOptions, 'breed'>> & { breed: Breed }): string {
  const { coat, accent, muzzle, mood, breed } = o;
  const out: string[] = [];
  if (breed === 'cockatiel') {
    out.push(
      `<path d="M102 52 C96 30 104 12 124 6 C116 22 118 36 122 50 Z" ${c.f(muzzle)}/>`,
      `<path d="M96 54 C84 36 86 18 100 8 C98 24 102 38 108 50 Z" ${c.f(muzzle)}/>`,
    );
  }
  // Body
  out.push(`<path d="M100 40 C142 40 162 82 162 132 C162 186 136 214 100 214 C64 214 38 186 38 132 C38 82 58 40 100 40 Z" ${c.f(coat)}/>`);
  // Wings
  out.push(
    `<path d="M44 118 C26 150 34 190 66 206 C70 176 66 146 58 122 Z" ${c.f(accent)}/>`,
    `<path d="M156 118 C174 150 166 190 134 206 C130 176 134 146 142 122 Z" ${c.f(accent)}/>`,
    `<path d="M44 150 Q52 156 58 150 M42 170 Q52 178 62 170 M158 150 Q148 156 142 150 M158 170 Q148 178 138 170" fill="none" stroke-width="3"/>`,
  );
  // Face mask
  out.push(`<path d="M58 84 C62 54 80 44 100 44 C120 44 138 54 142 84 C142 112 124 124 100 124 C76 124 58 112 58 84 Z" ${c.fn(muzzle)}/>`);
  if (breed === 'budgie') {
    out.push(
      `<path d="M76 56 Q82 52 88 56 M92 50 Q100 46 108 50 M112 56 Q118 52 124 56" fill="none" stroke-width="3"/>`,
      `<circle cx="86" cy="120" r="3.5" ${c.fn('ink')}/><circle cx="100" cy="124" r="3.5" ${c.fn('ink')}/><circle cx="114" cy="120" r="3.5" ${c.fn('ink')}/>`,
    );
  } else {
    out.push(`<circle cx="70" cy="100" r="11" ${c.fn('ginger')}/><circle cx="130" cy="100" r="11" ${c.fn('ginger')}/>`);
  }
  out.push(eyes(c, mood, 100, 82, 22, 6.5));
  // Beak and cere
  out.push(`<path d="M90 90 Q100 84 110 90 Q110 106 100 114 Q90 106 90 90 Z" ${c.f('apricot')} stroke-width="4"/>`);
  out.push(`<path d="M91 92 Q100 98 109 92" fill="none" stroke-width="3"/>`);
  if (breed === 'budgie') out.push(`<path d="M92 88 Q100 80 108 88 Z" ${c.f('sky')} stroke-width="3.5"/>`);
  if (mood === 'tongue' || mood === 'happy') out.push(`<path d="M97 103 Q100 108 103 103" ${c.f('tongue')} stroke-width="2"/>`);
  return out.join('');
}

function tortoise(c: Ctx, o: Required<Omit<PetOptions, 'breed'>> & { breed: Breed }): string {
  const { coat, accent, muzzle, mood } = o;
  const out: string[] = [];
  // Legs and tail
  out.push(
    `<path d="M20 150 L8 146 L20 140 Z" ${c.f(muzzle)}/>`,
    `<rect x="34" y="140" width="24" height="36" rx="10" ${c.f(muzzle)}/>`,
    `<rect x="62" y="146" width="24" height="34" rx="10" ${c.f(muzzle)}/>`,
    `<rect x="104" y="146" width="24" height="34" rx="10" ${c.f(muzzle)}/>`,
    `<rect x="130" y="140" width="24" height="36" rx="10" ${c.f(muzzle)}/>`,
  );
  // Neck and head
  out.push(
    `<path d="M140 132 C150 110 160 102 170 104 L178 126 C168 132 158 140 150 148 Z" ${c.f(muzzle)}/>`,
    `<ellipse cx="172" cy="108" rx="22" ry="20" ${c.f(muzzle)}/>`,
  );
  const ex = 176;
  const ey = 102;
  if (mood === 'sleepy') out.push(`<path d="M${ex - 7} ${ey} Q${ex} ${ey + 6} ${ex + 7} ${ey}" fill="none" stroke-width="4.5"/>`);
  else if (mood === 'happy' || mood === 'wink') out.push(`<path d="M${ex - 7} ${ey + 2} Q${ex} ${ey - 7} ${ex + 7} ${ey + 2}" fill="none" stroke-width="4.5"/>`);
  else out.push(eye(c, ex, ey, 6));
  out.push(`<path d="M168 116 Q178 124 188 114" fill="none" stroke-width="4"/>`);
  out.push(`<circle cx="164" cy="114" r="5" ${c.fn('blush')} opacity=".7"/>`);
  // Shell
  out.push(`<path d="M24 146 C24 86 60 56 96 56 C134 56 166 86 166 146 Z" ${c.f(coat)}/>`);
  out.push(
    `<path d="M78 100 L96 88 L114 100 L110 122 L82 122 Z" ${c.f(accent)} stroke-width="4"/>`,
    `<path d="M96 88 V58 M78 100 L46 90 M114 100 L146 90 M82 122 L60 146 M110 122 L132 146 M46 90 L32 124 M146 90 L160 124" fill="none" stroke-width="4"/>`,
    `<path d="M58 72 L70 96 M134 72 L122 96" fill="none" stroke-width="4"/>`,
  );
  out.push(`<path d="M16 142 H174 Q178 156 164 158 H26 Q12 156 16 142 Z" ${c.f('sun')}/>`);
  out.push(`<path d="M44 142 V158 M72 142 V158 M100 142 V158 M128 142 V158" fill="none" stroke-width="3"/>`);
  return out.join('');
}

function guineaPig(c: Ctx, o: Required<Omit<PetOptions, 'breed'>> & { breed: Breed }): string {
  const { coat, accent, muzzle, mood } = o;
  const out: string[] = [];
  const body = 'M100 64 C150 64 178 100 178 144 C178 184 146 202 100 202 C54 202 22 184 22 144 C22 100 50 64 100 64 Z';
  out.push(
    `<path d="M48 88 Q38 64 58 60 Q72 66 70 84 Z" ${c.f(accent)}/>`,
    `<path d="M152 88 Q162 64 142 60 Q128 66 130 84 Z" ${c.f(accent)}/>`,
  );
  out.push(`<path d="${body}" ${c.f(coat)}/>`);
  out.push(
    `<clipPath id="${c.uid}-gp"><path d="${body}"/></clipPath>`,
    `<g clip-path="url(#${c.uid}-gp)" ${NS}><path d="M86 60 Q100 56 114 60 L122 150 Q100 162 78 150 Z" ${c.f(muzzle)}/><path d="M140 60 C170 70 190 110 186 150 L150 160 Q136 120 140 60 Z" ${c.f(accent)}/></g>`,
  );
  out.push(`<path d="${body}" fill="none"/>`);
  out.push(eyes(c, mood, 100, 112, 30, 7));
  out.push(`<path d="M93 128 Q100 123 107 128 Q105 134 100 135 Q95 134 93 128 Z" ${c.f('pink')} stroke-width="3"/>`);
  out.push(`<path d="M100 135 V139 M91 141 Q96 146 100 139 Q104 146 109 141" fill="none" stroke-width="4"/>`);
  out.push(`<path d="M80 134 L56 130 M80 140 L58 146 M120 134 L144 130 M120 140 L142 146" fill="none" stroke-width="2.5"/>`);
  out.push(cheeks(c, 100, 128, 42, 7));
  out.push(`<ellipse cx="72" cy="198" rx="12" ry="7" ${c.f('pink')}/><ellipse cx="128" cy="198" rx="12" ry="7" ${c.f('pink')}/>`);
  return out.join('');
}

/* ---------------------------------------------------------------------------
   Props — drawn behind (cone) or in front of the animal
   ------------------------------------------------------------------------ */

function propBehind(c: Ctx, prop: Prop, species: Species): string {
  if (prop === 'cone') {
    const cy = species === 'rabbit' ? 112 : 102;
    const pleats = Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * Math.PI * 2;
      const x1 = 100 + Math.cos(a) * 62;
      const y1 = cy + Math.sin(a) * 62;
      const x2 = 100 + Math.cos(a) * 84;
      const y2 = cy + Math.sin(a) * 84;
      return `M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}`;
    }).join(' ');
    return `<circle cx="100" cy="${cy}" r="84" ${c.f('glass')}/><path d="${pleats}" fill="none" stroke-width="3"/><circle cx="100" cy="${cy}" r="62" fill="none" stroke-width="3"/>`;
  }
  if (prop === 'siren') {
    return `<path d="M150 18 L156 4 M170 26 L184 18 M136 18 L130 6" fill="none" ${c.s('sun')} stroke-width="5"/>`;
  }
  return '';
}

function propFront(c: Ctx, prop: Prop, species: Species, collarColor: Bright): string {
  const headTop = species === 'rabbit' ? 76 : species === 'bird' ? 44 : species === 'guinea-pig' ? 66 : 54;
  switch (prop) {
    case 'stethoscope':
      return (
        `<path d="M66 150 C58 182 92 196 100 168 C108 196 142 182 134 150" fill="none" stroke-width="10"/>` +
        `<path d="M66 150 C58 182 92 196 100 168 C108 196 142 182 134 150" fill="none" ${c.s(collarColor)} stroke-width="4"/>` +
        `<circle cx="100" cy="180" r="12" ${c.f('steel')}/><circle cx="100" cy="180" r="5" ${c.f('paper')} stroke-width="3"/>`
      );
    case 'toothbrush':
      return (
        `<g transform="rotate(-52 150 168)"><rect x="118" y="162" width="84" height="15" rx="7.5" ${c.f(collarColor)}/><rect x="118" y="145" width="28" height="17" rx="3" ${c.f('paper')}/><path d="M125 145 V162 M132 145 V162 M139 145 V162" fill="none" stroke-width="2.5"/></g>` +
        sparkle(c, 40, 62, 10) +
        sparkle(c, 160, 58, 7)
      );
    case 'bandage':
      return (
        `<g transform="rotate(32 132 66)"><rect x="112" y="58" width="42" height="16" rx="8" ${c.f('apricot')}/><rect x="126" y="58" width="14" height="16" ${c.f('cream')} stroke-width="3"/><circle cx="118" cy="66" r="1.8" ${c.fn('ink')}/><circle cx="148" cy="66" r="1.8" ${c.fn('ink')}/></g>` +
        heart(c, 158, 168, 16, collarColor)
      );
    case 'clipboard':
      return (
        `<g transform="rotate(8 150 176)"><rect x="122" y="142" width="58" height="72" rx="6" ${c.f('caramel')}/><rect x="130" y="152" width="42" height="56" rx="2" ${c.f('paper')} stroke-width="3"/><rect x="140" y="136" width="22" height="12" rx="4" ${c.f('steel')} stroke-width="3.5"/><path d="M134 178 H144 L148 166 L154 190 L158 178 H168" fill="none" ${c.s('tomato')} stroke-width="3.5"/><path d="M136 198 H164" fill="none" stroke-width="3"/></g>`
      );
    case 'siren':
      return `<path d="M136 46 Q136 22 156 22 Q176 22 176 46 Z" ${c.f('tomato')}/><rect x="130" y="44" width="52" height="12" rx="4" ${c.f('steel')}/><path d="M146 38 Q148 30 154 28" fill="none" ${c.s('shine')} stroke-width="4"/>`;
    case 'bubbles':
      return (
        `<g>` +
        [
          [100, headTop - 6, 18],
          [80, headTop + 2, 14],
          [120, headTop + 2, 15],
          [92, headTop - 18, 12],
          [112, headTop - 16, 11],
        ]
          .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" ${c.f('paper')}/>`)
          .join('') +
        `<path d="M66 ${headTop + 8} H134" fill="none" ${c.s('paper')} stroke-width="8"/></g>` +
        bubble(c, 34, 60, 11) +
        bubble(c, 168, 40, 8) +
        bubble(c, 172, 76, 13) +
        bubble(c, 24, 98, 7)
      );
    case 'nightcap':
      return (
        `<path d="M62 ${headTop + 12} Q70 ${headTop - 34} 116 ${headTop - 40} Q150 ${headTop - 42} 164 ${headTop - 10} Q140 ${headTop - 24} 132 ${headTop + 4} Z" ${c.f(collarColor)}/>` +
        `<path d="M86 ${headTop - 20} L96 ${headTop + 8} M108 ${headTop - 28} L114 ${headTop + 6}" fill="none" ${c.s('paper')} stroke-width="5"/>` +
        `<path d="M58 ${headTop + 14} Q98 ${headTop - 6} 138 ${headTop + 6}" fill="none" ${c.s('paper')} stroke-width="11"/>` +
        `<circle cx="166" cy="${headTop - 8}" r="11" ${c.f('paper')}/>` +
        zzz(22, 36)
      );
    case 'bowl':
      return (
        `<path d="M54 176 H146 Q144 204 100 206 Q56 204 54 176 Z" ${c.f(collarColor)}/>` +
        `<path d="M64 176 Q72 164 82 172 Q90 162 100 170 Q110 162 118 172 Q128 164 136 176 Z" ${c.f('caramel')}/>` +
        `<path d="M72 192 H128" fill="none" ${c.s('paper')} stroke-width="4"/>`
      );
    case 'hearts':
      return heart(c, 34, 48, 16, 'tomato') + heart(c, 168, 34, 12, 'pink') + heart(c, 176, 76, 9, 'tomato');
    case 'bow':
      return `<g transform="rotate(-14 136 ${headTop + 6})"><path d="M136 ${headTop + 6} L112 ${headTop - 8} Q106 ${headTop + 6} 112 ${headTop + 20} Z" ${c.f(collarColor)}/><path d="M136 ${headTop + 6} L160 ${headTop - 8} Q166 ${headTop + 6} 160 ${headTop + 20} Z" ${c.f(collarColor)}/><circle cx="136" cy="${headTop + 6}" r="7" ${c.f(collarColor)}/></g>`;
    case 'glasses': {
      const y = species === 'cat' ? 102 : species === 'rabbit' ? 110 : species === 'bird' ? 82 : species === 'guinea-pig' ? 112 : 94;
      const dx = species === 'guinea-pig' ? 30 : 22;
      return `<circle cx="${100 - dx}" cy="${y}" r="14" ${c.f('glass')} fill-opacity=".45"/><circle cx="${100 + dx}" cy="${y}" r="14" ${c.f('glass')} fill-opacity=".45"/><path d="M${100 - dx + 14} ${y - 2} Q100 ${y - 8} ${100 + dx - 14} ${y - 2}" fill="none" stroke-width="4"/>`;
    }
    case 'book':
      return `<g transform="rotate(-6 100 186)"><path d="M48 168 Q74 160 100 172 Q126 160 152 168 V210 Q126 202 100 212 Q74 202 48 210 Z" ${c.f(collarColor)}/><path d="M100 172 V212" fill="none" stroke-width="4"/><path d="M60 180 Q74 176 88 182 M60 192 Q74 188 88 194 M112 182 Q126 176 140 180" fill="none" ${c.s('paper')} stroke-width="3.5"/></g>`;
    default:
      return '';
  }
}

function sparkle(c: Ctx, x: number, y: number, r: number): string {
  return `<path d="M${x} ${y - r} Q${x + r * 0.2} ${y - r * 0.2} ${x + r} ${y} Q${x + r * 0.2} ${y + r * 0.2} ${x} ${y + r} Q${x - r * 0.2} ${y + r * 0.2} ${x - r} ${y} Q${x - r * 0.2} ${y - r * 0.2} ${x} ${y - r} Z" ${c.f('sun')} stroke-width="3"/>`;
}

function bubble(c: Ctx, x: number, y: number, r: number): string {
  return `<circle cx="${x}" cy="${y}" r="${r}" ${c.f('glass')} stroke-width="3.5"/><path d="M${x - r * 0.5} ${y - r * 0.1} Q${x - r * 0.45} ${y - r * 0.5} ${x - r * 0.05} ${y - r * 0.55}" fill="none" ${c.s('shine')} stroke-width="2.5"/>`;
}

function heart(c: Ctx, x: number, y: number, size: number, color: Bright): string {
  const s = size / 16;
  return `<path transform="translate(${x} ${y}) scale(${s})" d="M0 6 C-2 -4 -16 -4 -16 6 C-16 14 -6 20 0 26 C6 20 16 14 16 6 C16 -4 2 -4 0 6 Z" ${c.f(color)} stroke-width="${(3.5 / s).toFixed(2)}"/>`;
}

function zzz(x: number, y: number): string {
  return `<path d="M${x} ${y} H${x + 14} L${x} ${y + 14} H${x + 14} M${x + 20} ${y - 18} H${x + 30} L${x + 20} ${y - 8} H${x + 30}" fill="none" stroke-width="4"/>`;
}

/* ---------------------------------------------------------------------------
   Public API
   ------------------------------------------------------------------------ */

const defaults: Record<Species, { breed: Breed; coat: Fill; accent: Fill; muzzle: Fill }> = {
  dog: { breed: 'floppy', coat: 'caramel', accent: 'chocolate', muzzle: 'cream' },
  cat: { breed: 'tabby', coat: 'ginger', accent: 'charcoal', muzzle: 'cream' },
  rabbit: { breed: 'upright', coat: 'grey', accent: 'charcoal', muzzle: 'white' },
  bird: { breed: 'budgie', coat: 'grass', accent: 'leaf', muzzle: 'golden' },
  tortoise: { breed: 'upright', coat: 'grass', accent: 'leaf', muzzle: 'leaf' },
  'guinea-pig': { breed: 'upright', coat: 'caramel', accent: 'charcoal', muzzle: 'white' },
};

/** Fill the gaps in a partial description with sensible defaults per species. */
export function resolvePet(options: PetOptions): Required<Omit<PetOptions, 'breed'>> & { breed: Breed } {
  const d = defaults[options.species];
  return {
    species: options.species,
    breed: options.breed ?? d.breed,
    coat: options.coat ?? d.coat,
    accent: options.accent ?? d.accent,
    muzzle: options.muzzle ?? d.muzzle,
    mood: options.mood ?? 'smile',
    prop: options.prop ?? 'none',
    collar: options.collar ?? 'tomato',
    markings: options.markings ?? false,
  };
}

/**
 * Inner SVG markup (no <svg> wrapper) for an animal on a 200 × 200 canvas.
 * Wrap it in an element with `stroke-linejoin="round"` etc. — see `petGroup()`.
 */
export function petMarkup(options: PetOptions, mode: RenderMode = 'css', uid = 'pet'): string {
  const o = resolvePet(options);
  const c = ctxFor(mode, uid);
  const draw = { dog, cat, rabbit, bird, tortoise, 'guinea-pig': guineaPig }[o.species];
  darkFace = (o.coat === 'black' || o.coat === 'charcoal') && (o.species === 'cat' || o.species === 'rabbit');
  const animal = draw(c, o);
  darkFace = false;
  return propBehind(c, o.prop, o.species) + animal + propFront(c, o.prop, o.species, o.collar);
}

/** A <g> with the shared outline style around an animal. */
export function petGroup(options: PetOptions, mode: RenderMode = 'css', uid = 'pet', transform = ''): string {
  // CSS mode: stroke colour, width, caps and joins come from `.pet-line.pg` in global.css.
  const line = mode === 'css' ? 'class="pet-line pg"' : `stroke="${petHex.ink}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
  const t = transform ? ` transform="${transform}"` : '';
  return `<g ${line}${t}>${petMarkup(options, mode, uid)}</g>`;
}

/** A complete standalone SVG document (used for OG images). */
export function petSvgDocument(options: PetOptions, size = 400): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="-10 -10 220 220">${petGroup(options, 'hex', 'og')}</svg>`;
}

/** Small, stable hash so generated art varies per item but never between builds. */
export function hash(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function pick<T>(list: readonly T[], seed: string): T {
  return list[hash(seed) % list.length];
}

/* ---------------------------------------------------------------------------
   Sticker tiles — the coloured shape behind an animal. The head is allowed to
   pop out above the shape while the shoulders are cropped by its lower edge,
   whose outline is redrawn in front of the animal.
   ------------------------------------------------------------------------ */

export const tileShapes = ['circle', 'squircle', 'arch', 'scallop', 'blob', 'none'] as const;
export type TileShape = (typeof tileShapes)[number];

function scallopPath(cx: number, cy: number, r: number, bumps: number, depth: number): string {
  const pts: string[] = [];
  const step = (Math.PI * 2) / bumps;
  for (let i = 0; i < bumps; i++) {
    const a0 = i * step - Math.PI / 2;
    const a1 = a0 + step;
    const am = a0 + step / 2;
    const p0 = [cx + Math.cos(a0) * r, cy + Math.sin(a0) * r];
    const p1 = [cx + Math.cos(a1) * r, cy + Math.sin(a1) * r];
    const pc = [cx + Math.cos(am) * (r + depth * 2), cy + Math.sin(am) * (r + depth * 2)];
    if (i === 0) pts.push(`M${p0[0].toFixed(1)} ${p0[1].toFixed(1)}`);
    pts.push(`Q${pc[0].toFixed(1)} ${pc[1].toFixed(1)} ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}`);
  }
  return pts.join(' ') + ' Z';
}

export function tilePath(shape: TileShape): string {
  switch (shape) {
    case 'circle':
      return 'M100 26 A86 86 0 1 1 99.9 26 Z';
    case 'squircle':
      return 'M60 28 H140 Q184 28 184 72 V152 Q184 196 140 196 H60 Q16 196 16 152 V72 Q16 28 60 28 Z';
    case 'arch':
      return 'M16 198 V112 A84 84 0 0 1 184 112 V198 Z';
    case 'scallop':
      return scallopPath(100, 112, 78, 14, 5);
    case 'blob':
      return 'M104 28 C150 26 186 56 188 104 C190 154 160 196 108 198 C58 200 16 170 14 118 C12 68 52 30 104 28 Z';
    default:
      return '';
  }
}

export interface TileOptions {
  pet: PetOptions;
  shape?: TileShape;
  tile?: Bright | Coat;
  mode?: RenderMode;
  uid?: string;
  /** Scatter a few sparkles and dots around the tile. */
  confetti?: boolean;
  /** Accessible description; omit for decorative art. */
  label?: string;
}

const confettiSpots: [number, number][] = [
  [8, 40],
  [196, 30],
  [204, 150],
  [-2, 168],
  [178, 6],
];

export function tileSvg({ pet, shape = 'circle', tile = 'sky', mode = 'css', uid = 'tile', confetti = false, label }: TileOptions): string {
  const c = ctxFor(mode, uid);
  const line = mode === 'css' ? 'class="pet-line"' : `stroke="${petHex.ink}"`;
  /** Fill + outline on one element (merging classes in CSS mode). */
  const filled = (key: ColorKey) => (mode === 'css' ? `class="pf-${key} pet-line"` : `fill="${petHex[key]}" stroke="${petHex.ink}"`);
  const d = tilePath(shape);
  const a11y = label ? `role="img" aria-label="${label.replace(/"/g, '&quot;')}"` : 'aria-hidden="true"';
  const xmlns = mode === 'hex' ? ' xmlns="http://www.w3.org/2000/svg"' : '';
  const parts: string[] = [];
  if (shape === 'none') {
    parts.push(petGroup(pet, mode, uid));
  } else if (mode === 'css') {
    // Define the tile shape once and reuse it for the clip, the fill and the front outline.
    const split = 112;
    parts.push(
      `<defs><path id="${uid}-s" d="${d}"/><clipPath id="${uid}-in"><use href="#${uid}-s"/><rect x="-20" y="-20" width="240" height="${split + 20}"/></clipPath><clipPath id="${uid}-low"><rect x="-20" y="${split}" width="240" height="140"/></clipPath></defs>`,
      `<use href="#${uid}-s" class="pf-${tile} pet-line pg"/>`,
      `<g clip-path="url(#${uid}-in)">${petGroup(pet, mode, uid)}</g>`,
      `<use href="#${uid}-s" fill="none" class="pet-line pg" clip-path="url(#${uid}-low)"/>`,
    );
  } else {
    const split = 112;
    parts.push(
      `<defs><clipPath id="${uid}-in"><path d="${d}"/><rect x="-20" y="-20" width="240" height="${split + 20}"/></clipPath><clipPath id="${uid}-low"><rect x="-20" y="${split}" width="240" height="140"/></clipPath></defs>`,
      `<path d="${d}" ${filled(tile as ColorKey)} stroke-width="5"/>`,
      `<g clip-path="url(#${uid}-in)">${petGroup(pet, mode, uid)}</g>`,
      `<path d="${d}" fill="none" ${line} stroke-width="5" clip-path="url(#${uid}-low)"/>`,
    );
  }
  if (confetti) {
    const colours: Bright[] = ['sun', 'tomato', 'grass', 'sky', 'pink'];
    const h = hash(uid + (pet.species ?? ''));
    confettiSpots.forEach(([x, y], i) => {
      const colour = colours[(h + i) % colours.length];
      const kind = (h >> i) % 3;
      if (kind === 0) parts.push(`<g ${line} stroke-width="3" stroke-linejoin="round">${sparkle(c, x, y, 8).replace(c.f('sun'), c.f(colour))}</g>`);
      else if (kind === 1) parts.push(`<circle cx="${x}" cy="${y}" r="5" ${filled(colour)} stroke-width="3"/>`);
      else parts.push(`<path d="M${x - 6} ${y} H${x + 6} M${x} ${y - 6} V${y + 6}" fill="none" ${c.s(colour)} stroke-width="4" stroke-linecap="round"/>`);
    });
  }
  return `<svg${xmlns} viewBox="-14 -14 228 228" ${a11y}>${parts.join('')}</svg>`;
}

let uidCounter = 0;
/** Unique id prefix for clip paths (several illustrations can share a page). */
export function nextUid(prefix = 'pet'): string {
  uidCounter += 1;
  return `${prefix}${uidCounter.toString(36)}`;
}
