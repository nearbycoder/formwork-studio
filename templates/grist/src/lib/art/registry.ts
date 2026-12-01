/**
 * The motif library: every engraving the template can draw, by name.
 * Content files refer to these names (e.g. `motif: hops`), and the zod schemas
 * in src/content.config.ts only accept names listed here.
 */
import type { Ctx } from './kit.ts';
import { barley, hops, wheat, waterwheel, barrel, still } from './motifs-a.ts';
import { millstone, apple, pear, grapes, juniper, oak } from './motifs-b.ts';
import { kettle, mashtun, fermenter, glass, bottle, press, rye } from './motifs-c.ts';

export const drawers = {
  hops,
  barley,
  wheat,
  rye,
  millstone,
  waterwheel,
  barrel,
  still,
  apple,
  pear,
  grapes,
  juniper,
  oak,
  kettle,
  mashtun,
  fermenter,
  glass,
  bottle,
  press,
} satisfies Record<string, (ctx: Ctx) => string>;

export type Motif = keyof typeof drawers;
export const motifs = Object.keys(drawers) as [Motif, ...Motif[]];
