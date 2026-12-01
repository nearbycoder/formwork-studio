/**
 * Label generator — draws a printed bottle/can label for every drink.
 *
 * A label is composed from the drink's frontmatter (`label:` block): a die-cut
 * shape, a paper stock, an accent ink, an engraved motif, and the drink's name,
 * style and numbers. Text is fitted to the ribbon using the real font metrics
 * (see metrics.ts), so long names shrink instead of overflowing.
 *
 * The canvas is 300 × 400. `renderLabel()` returns the inner SVG markup; the
 * DrinkLabel component wraps it in an accessible <svg role="img">, and the
 * Open Graph renderer rasterises a text-free version (`text: false`) and
 * typesets the words itself.
 */
import { n, circle, ellipse, poly, makeCtx, assemble, hash, deg } from './kit.ts';
import { fitSize } from './metrics.ts';
import { drawers, type Motif } from './registry.ts';

export const labelShapes = ['notched', 'shield', 'oval', 'arch', 'round'] as const;
export type LabelShape = (typeof labelShapes)[number];

export const labelStocks = ['cream', 'kraft', 'green', 'black', 'rose', 'slate'] as const;
export type LabelStock = (typeof labelStocks)[number];

export const labelAccents = ['green', 'rust', 'gold', 'rose', 'slate', 'ink'] as const;
export type LabelAccent = (typeof labelAccents)[number];

interface Stock {
  paper: string;
  ink: string;
  tint: string;
  dark: boolean;
}

/** Paper stocks: the label's background, printing ink and a tint for the medallion. */
export const STOCKS: Record<LabelStock, Stock> = {
  cream: { paper: '#f3e8cf', ink: '#2a2017', tint: '#e6d5b0', dark: false },
  kraft: { paper: '#d9bf93', ink: '#2a2017', tint: '#caad7c', dark: false },
  green: { paper: '#1f4a35', ink: '#efe2c0', tint: '#2a5a42', dark: true },
  black: { paper: '#1d1a16', ink: '#e8d5a8', tint: '#2e2821', dark: true },
  rose: { paper: '#f2ddd6', ink: '#3d1c25', tint: '#e7c7be', dark: false },
  slate: { paper: '#2b3d4b', ink: '#eee2c6', tint: '#3a5062', dark: true },
};

/** Accent inks: the ribbon colour, its lettering and the "spot" colour inside the engraving. */
const ACCENTS: Record<Exclude<LabelAccent, 'ink'>, { fill: string; text: string; spot: string }> = {
  green: { fill: '#2f6b4c', text: '#f6ecd6', spot: '#7da783' },
  rust: { fill: '#a8481f', text: '#f6ecd6', spot: '#cf8350' },
  gold: { fill: '#c69c45', text: '#2a2017', spot: '#d6b064' },
  rose: { fill: '#a8475f', text: '#f6ecd6', spot: '#cf8c9c' },
  slate: { fill: '#3e5a70', text: '#f6ecd6', spot: '#8aa3b6' },
};

export interface LabelSpec {
  /** Word(s) on the ribbon, e.g. "Overshot". */
  title: string;
  /** Line under the ribbon, e.g. "West Coast IPA". */
  subtitle: string;
  motif: Motif;
  shape: LabelShape;
  stock: LabelStock;
  accent: LabelAccent;
  /** Brand name across the top, e.g. "Millrace". */
  brand: string;
  /** Second line, e.g. "Brewery · Est. 2013". */
  maker: string;
  /** Bottom stats, e.g. ["ABV 6.8%", "IBU 62"]. */
  stats: string[];
  /** Small place line at the foot, e.g. "Alder Ford · Vermont". */
  place: string;
  /** Batch or series number shown in the medallion ring. */
  number?: number;
}

export interface LabelColours {
  paper: string;
  ink: string;
  tint: string;
  ribbon: string;
  ribbonText: string;
  spot: string;
}

/** Mix a hex colour towards black (amount 0–1). */
function darken(hex: string, amount: number): string {
  const v = parseInt(hex.slice(1), 16);
  const ch = (shift: number) => Math.round(((v >> shift) & 255) * (1 - amount));
  return `#${[16, 8, 0].map((s) => ch(s).toString(16).padStart(2, '0')).join('')}`;
}

export function labelColours(spec: Pick<LabelSpec, 'stock' | 'accent'>): LabelColours {
  const stock = STOCKS[spec.stock];
  if (spec.accent === 'ink') {
    return { paper: stock.paper, ink: stock.ink, tint: stock.tint, ribbon: stock.ink, ribbonText: stock.paper, spot: stock.dark ? '#c69c45' : stock.tint };
  }
  const a = ACCENTS[spec.accent];
  // On dark stocks a gold spot reads like foil; on light stocks use the accent's own spot.
  const spot = stock.dark ? (spec.accent === 'gold' ? a.spot : '#c69c45') : a.spot;
  return { paper: stock.paper, ink: stock.ink, tint: stock.tint, ribbon: a.fill, ribbonText: a.text, spot };
}

/* Shapes --------------------------------------------------------------------- */
const W = 300;
const H = 400;

function shapePath(shape: LabelShape, i: number): string {
  const x0 = 6 + i;
  const y0 = 6 + i;
  const x1 = W - 6 - i;
  const y1 = H - 6 - i;
  const cx = W / 2;
  switch (shape) {
    case 'notched': {
      const r = Math.max(6, 28 - i * 0.7);
      return `M${n(x0 + r)} ${n(y0)}H${n(x1 - r)}A${n(r)} ${n(r)} 0 0 0 ${n(x1)} ${n(y0 + r)}V${n(y1 - r)}A${n(r)} ${n(r)} 0 0 0 ${n(x1 - r)} ${n(y1)}H${n(x0 + r)}A${n(r)} ${n(r)} 0 0 0 ${n(x0)} ${n(y1 - r)}V${n(y0 + r)}A${n(r)} ${n(r)} 0 0 0 ${n(x0 + r)} ${n(y0)}Z`;
    }
    case 'arch': {
      const R = (x1 - x0) / 2;
      const r = Math.max(4, 14 - i * 0.5);
      return `M${n(x0)} ${n(y1 - r)}V${n(y0 + R)}A${n(R)} ${n(R)} 0 0 1 ${n(x1)} ${n(y0 + R)}V${n(y1 - r)}A${n(r)} ${n(r)} 0 0 0 ${n(x1 - r)} ${n(y1)}H${n(x0 + r)}A${n(r)} ${n(r)} 0 0 0 ${n(x0)} ${n(y1 - r)}Z`;
    }
    case 'shield': {
      const w = x1 - x0;
      const h = y1 - y0;
      return `M${n(x0)} ${n(y0 + 22)}Q${n(x0 + w * 0.25)} ${n(y0 + 4)} ${n(cx)} ${n(y0)}Q${n(x1 - w * 0.25)} ${n(y0 + 4)} ${n(x1)} ${n(y0 + 22)}V${n(y0 + h * 0.56)}C${n(x1)} ${n(y0 + h * 0.8)} ${n(cx + w * 0.22)} ${n(y1 - 20)} ${n(cx)} ${n(y1)}C${n(cx - w * 0.22)} ${n(y1 - 20)} ${n(x0)} ${n(y0 + h * 0.8)} ${n(x0)} ${n(y0 + h * 0.56)}Z`;
    }
    case 'oval':
      return ellipse(cx, H / 2, (x1 - x0) / 2, (y1 - y0) / 2);
    case 'round':
      return circle(cx, H / 2, 143 - i);
  }
}

/* Small ornaments --------------------------------------------------------------- */
function star(cx: number, cy: number, r: number): string {
  const pts: [number, number][] = [];
  for (let k = 0; k < 10; k++) {
    const a = deg(-90 + k * 36);
    const rr = k % 2 ? r * 0.42 : r;
    pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
  }
  return poly(pts, true);
}

function diamond(cx: number, cy: number, r: number): string {
  return poly(
    [
      [cx, cy - r],
      [cx + r * 0.7, cy],
      [cx, cy + r],
      [cx - r * 0.7, cy],
    ],
    true,
  );
}

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/* Layout ------------------------------------------------------------------------- */
interface Layout {
  brandY: number;
  brandArc?: string; // path for textPath
  makerY: number;
  medal: { cx: number; cy: number; r: number };
  ribbonY: number;
  ribbonX: [number, number];
  subtitleY: number;
  subtitleW: number;
  statsY: number;
  statsW: number;
  placeY: number;
  placeW: number;
  placeArc?: string;
}

function layoutFor(shape: LabelShape): Layout {
  switch (shape) {
    case 'round':
      return {
        brandY: 0,
        brandArc: `M${150 - 112} 200A112 112 0 0 1 ${150 + 112} 200`,
        makerY: 112,
        medal: { cx: 150, cy: 166, r: 46 },
        ribbonY: 246,
        ribbonX: [40, 260],
        subtitleY: 288,
        subtitleW: 172,
        statsY: 309,
        statsW: 140,
        placeY: 0,
        placeW: 150,
        placeArc: `M${150 - 121} 200A121 121 0 0 0 ${150 + 121} 200`,
      };
    case 'oval':
      return {
        brandY: 0,
        brandArc: `M38 200A112 168 0 0 1 262 200`,
        makerY: 96,
        medal: { cx: 150, cy: 172, r: 62 },
        ribbonY: 260,
        ribbonX: [42, 258],
        subtitleY: 306,
        subtitleW: 200,
        statsY: 329,
        statsW: 168,
        placeY: 349,
        placeW: 128,
      };
    case 'arch':
      return {
        brandY: 0,
        brandArc: `M52 150A98 98 0 0 1 248 150`,
        makerY: 98,
        medal: { cx: 150, cy: 182, r: 66 },
        ribbonY: 274,
        ribbonX: [44, 256],
        subtitleY: 324,
        subtitleW: 220,
        statsY: 350,
        statsW: 190,
        placeY: 372,
        placeW: 170,
      };
    case 'shield':
      return {
        brandY: 66,
        makerY: 88,
        medal: { cx: 150, cy: 160, r: 58 },
        ribbonY: 244,
        ribbonX: [44, 256],
        subtitleY: 290,
        subtitleW: 200,
        statsY: 313,
        statsW: 170,
        placeY: 333,
        placeW: 118,
      };
    default:
      return {
        brandY: 68,
        makerY: 90,
        medal: { cx: 150, cy: 174, r: 64 },
        ribbonY: 270,
        ribbonX: [44, 256],
        subtitleY: 320,
        subtitleW: 220,
        statsY: 346,
        statsW: 190,
        placeY: 368,
        placeW: 170,
      };
  }
}

let counter = 0;

export interface RenderedLabel {
  /** Inner SVG markup (no outer <svg>). */
  markup: string;
  viewBox: string;
  colours: LabelColours;
}

/**
 * Render a label. Pass `text: false` for a version without lettering (used by
 * the Open Graph renderer, which can't load web fonts into SVG).
 */
export function renderLabel(spec: LabelSpec, opts: { id?: string; text?: boolean; fonts?: { display: string; text: string } } = {}): RenderedLabel {
  const { text = true } = opts;
  const fonts = opts.fonts ?? { display: 'var(--font-display)', text: 'var(--font-text)' };
  const id = opts.id ?? `lb${(++counter).toString(36)}`;
  const c = labelColours(spec);
  const L = layoutFor(spec.shape);
  const ink = c.ink;
  let out = '';
  const defs: string[] = [];

  // Card, beaded border and rules.
  out += `<path d="${shapePath(spec.shape, 0)}" fill="${c.paper}" stroke="${ink}" stroke-width="2.6"/>`;
  out += `<path d="${shapePath(spec.shape, 8)}" fill="none" stroke="${ink}" stroke-width="2.8" stroke-dasharray="0 6.4" stroke-linecap="round"/>`;
  out += `<path d="${shapePath(spec.shape, 15)}" fill="none" stroke="${ink}" stroke-width="1.1"/>`;
  out += `<path d="${shapePath(spec.shape, 19)}" fill="none" stroke="${ink}" stroke-width="0.6"/>`;

  // Corner ornaments for rectangular stock.
  if (spec.shape === 'notched') {
    for (const [x, y] of [
      [42, 42],
      [258, 42],
      [42, 358],
      [258, 358],
    ]) {
      out += `<path d="${diamond(x, y, 6)}" fill="${c.ribbon}" stroke="${ink}" stroke-width="0.8"/>`;
    }
  }

  // Medallion with the engraving.
  const m = L.medal;
  out += `<circle cx="${m.cx}" cy="${m.cy}" r="${m.r + 6}" fill="${c.tint}" stroke="${ink}" stroke-width="1.6"/>`;
  out += `<circle cx="${m.cx}" cy="${m.cy}" r="${m.r + 3}" fill="none" stroke="${ink}" stroke-width="1.8" stroke-dasharray="0 4.6" stroke-linecap="round"/>`;
  out += `<circle cx="${m.cx}" cy="${m.cy}" r="${m.r}" fill="${c.paper}" stroke="${ink}" stroke-width="1"/>`;
  defs.push(`<clipPath id="${id}-medal"><circle cx="${m.cx}" cy="${m.cy}" r="${m.r - 1}"/></clipPath>`);
  const ctx = makeCtx(`${id}-m`, hash(spec.motif));
  const art = assemble(ctx, drawers[spec.motif](ctx), 1.15);
  const scale = ((m.r - 4) * 2) / 200;
  out += `<g clip-path="url(#${id}-medal)"><g class="art" transform="translate(${n(m.cx - 100 * scale)} ${n(m.cy - 100 * scale)}) scale(${scale.toFixed(4)})" style="--art-ink:${ink};--art-paper:${c.paper};--art-accent:${c.spot};--art-tint:${c.tint};--art-foil:${c.spot}">${art}</g></g>`;

  // Ribbon with folded tails.
  const [bx0, bx1] = L.ribbonX;
  const cy = L.ribbonY;
  const hh = 23;
  const drop = 11;
  const tailW = 34;
  const tail = darken(c.ribbon, 0.22);
  const fold = darken(c.ribbon, 0.45);
  const tailL = poly([
    [bx0 + 12, cy - hh + drop],
    [bx0 - tailW, cy - hh + drop],
    [bx0 - tailW + 14, cy + drop],
    [bx0 - tailW, cy + hh + drop],
    [bx0 + 12, cy + hh + drop],
  ], true);
  const tailR = poly([
    [bx1 - 12, cy - hh + drop],
    [bx1 + tailW, cy - hh + drop],
    [bx1 + tailW - 14, cy + drop],
    [bx1 + tailW, cy + hh + drop],
    [bx1 - 12, cy + hh + drop],
  ], true);
  out += `<path d="${tailL}${tailR}" fill="${tail}" stroke="${ink}" stroke-width="1.4" stroke-linejoin="round"/>`;
  out += `<path d="${poly([[bx0, cy + hh], [bx0 + 12, cy + hh], [bx0 + 12, cy + hh + drop]], true)}${poly([[bx1, cy + hh], [bx1 - 12, cy + hh], [bx1 - 12, cy + hh + drop]], true)}" fill="${fold}" stroke="${ink}" stroke-width="1.2" stroke-linejoin="round"/>`;
  out += `<rect x="${bx0}" y="${cy - hh}" width="${bx1 - bx0}" height="${hh * 2}" fill="${c.ribbon}" stroke="${ink}" stroke-width="1.6"/>`;
  out += `<path d="M${bx0 + 6} ${cy - hh + 5}H${bx1 - 6}M${bx0 + 6} ${cy + hh - 5}H${bx1 - 6}" stroke="${c.ribbonText}" stroke-opacity="0.55" stroke-width="0.8"/>`;

  if (text) {
    const brand = spec.brand.toUpperCase();
    const display = `font-family:${fonts.display}`;
    const body = `font-family:${fonts.text}`;
    // Brand line.
    if (L.brandArc) {
      defs.push(`<path id="${id}-arc" d="${L.brandArc}"/>`);
      const size = fitSize(brand, 'alfa', spec.shape === 'round' ? 180 : 170, 30, 0.12);
      out += `<text style="${display}" font-size="${n(size)}" letter-spacing="${n(size * 0.12)}" fill="${ink}" text-anchor="middle"><textPath href="#${id}-arc" startOffset="50%">${esc(brand)}</textPath></text>`;
    } else {
      const size = fitSize(brand, 'alfa', 176, 30, 0.12);
      out += `<text style="${display}" x="150" y="${L.brandY}" font-size="${n(size)}" letter-spacing="${n(size * 0.12)}" fill="${ink}" text-anchor="middle">${esc(brand)}</text>`;
      out += `<path d="${star(56, L.brandY - size * 0.36, 7)}${star(244, L.brandY - size * 0.36, 7)}" fill="${c.ribbon}" stroke="${ink}" stroke-width="0.8"/>`;
    }
    // Maker line, flanked by rules.
    const maker = spec.maker.toUpperCase();
    const ms = fitSize(maker, 'semibold', 150, 11.5, 0.28);
    out += `<text style="${body}" x="150" y="${L.makerY}" font-size="${n(ms)}" font-weight="650" letter-spacing="${n(ms * 0.28)}" fill="${ink}" text-anchor="middle">${esc(maker)}</text>`;
    // Ribbon title.
    const title = spec.title.toUpperCase();
    const ts = fitSize(title, 'alfa', bx1 - bx0 - 30, 34, 0.06);
    out += `<text style="${display}" x="150" y="${n(cy + ts * 0.36)}" font-size="${n(ts)}" letter-spacing="${n(ts * 0.06)}" fill="${c.ribbonText}" text-anchor="middle">${esc(title)}</text>`;
    // Subtitle (style), in italic.
    const ss = fitSize(spec.subtitle, 'italic', L.subtitleW, 19);
    out += `<text style="${body}" x="150" y="${L.subtitleY}" font-size="${n(ss)}" font-style="italic" font-weight="500" fill="${ink}" text-anchor="middle">${esc(spec.subtitle)}</text>`;
    // Stats line.
    const stats = spec.stats.map((s) => s.toUpperCase()).join('   ·   ');
    const st = fitSize(stats, 'semibold', L.statsW, 12.5, 0.14);
    out += `<text style="${body}" x="150" y="${L.statsY}" font-size="${n(st)}" font-weight="700" letter-spacing="${n(st * 0.14)}" fill="${ink}" text-anchor="middle" xml:space="preserve">${esc(stats)}</text>`;
    // Place line.
    const place = (spec.number !== undefined ? `No. ${String(spec.number).padStart(2, '0')} · ${spec.place}` : spec.place).toUpperCase();
    if (L.placeArc) {
      defs.push(`<path id="${id}-parc" d="${L.placeArc}"/>`);
      const ps = fitSize(place, 'semibold', L.placeW, 10, 0.3);
      out += `<text style="${body}" font-size="${n(ps)}" font-weight="650" letter-spacing="${n(ps * 0.3)}" fill="${ink}" text-anchor="middle"><textPath href="#${id}-parc" startOffset="50%">${esc(place)}</textPath></text>`;
    } else {
      const ps = fitSize(place, 'semibold', L.placeW, 9.5, 0.3);
      out += `<text style="${body}" x="150" y="${L.placeY}" font-size="${n(ps)}" font-weight="650" letter-spacing="${n(ps * 0.3)}" fill="${ink}" text-anchor="middle">${esc(place)}</text>`;
    }
  }

  return { markup: `<defs>${defs.join('')}</defs>${out}`, viewBox: `0 0 ${W} ${H}`, colours: c };
}
