/**
 * Names of the small data "glyphs" drawn for services and client segments
 * (see src/components/Glyph.astro). Content files pick one by name.
 */
export const glyphs = [
  'allocation', // a portfolio split into asset classes
  'planning', // a cash-flow plan, year by year
  'income', // a balance drawn down into a steady paycheck
  'tax', // gains harvested and offset
  'legacy', // wealth passing across generations
  'equity', // vesting tranches of company stock
  'executive', // a rising salary with bonus steps
  'owner', // a business valuation curve to an exit
  'retiree', // the glide path into retirement
  'transition', // a break in the line, re-plotted
  'family', // a family tree of accounts
] as const;

export type GlyphName = (typeof glyphs)[number];
