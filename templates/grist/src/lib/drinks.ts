/**
 * Helpers shared by the drink pages, cards, the tap board and the labels.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { site } from '../site.config';
import type { LabelSpec } from './art';
import { formatAbv } from './format';

export type Drink = CollectionEntry<'drinks'>;
export type DrinkType = Drink['data']['type'];

export const typeLabels: Record<DrinkType, { one: string; many: string; maker: string }> = {
  beer: { one: 'Beer', many: 'Beers', maker: 'Brewery' },
  cider: { one: 'Cider', many: 'Ciders', maker: 'Cider house' },
  wine: { one: 'Wine', many: 'Wines', maker: 'Cellars' },
  spirit: { one: 'Spirit', many: 'Spirits', maker: 'Distillery' },
};

export const availabilityLabels: Record<Drink['data']['availability'], string> = {
  'year-round': 'Year-round',
  seasonal: 'Seasonal',
  limited: 'Limited release',
};

export const typeOrder: DrinkType[] = ['beer', 'cider', 'wine', 'spirit'];

export async function getDrinks(): Promise<Drink[]> {
  return (await getCollection('drinks')).sort(
    (a, b) => typeOrder.indexOf(a.data.type) - typeOrder.indexOf(b.data.type) || a.data.order - b.data.order,
  );
}

/** "ABV 6.8%", "IBU 62" / "Aged 4 years" — the numbers printed on a label. */
export function drinkStats(d: Drink['data']): string[] {
  const stats = [`ABV ${formatAbv(d.abv)}`];
  if (d.ibu !== undefined) stats.push(`IBU ${d.ibu}`);
  else if (d.age) stats.push(`Aged ${d.age}`);
  else if (d.since) stats.push(`Since ${d.since}`);
  return stats;
}

/** Everything the label generator needs for one drink. */
export function labelSpec(drink: Drink): LabelSpec {
  const d = drink.data;
  return {
    title: d.label.title ?? d.name,
    subtitle: d.label.subtitle ?? d.style,
    motif: d.label.motif,
    shape: d.label.shape,
    stock: d.label.stock,
    accent: d.label.accent,
    brand: site.name,
    maker: `${typeLabels[d.type].maker} · Est. ${site.founded}`,
    stats: drinkStats(d),
    place: `${site.address.locality} · ${site.address.regionName}`,
    number: d.label.number,
  };
}

/** Plain-language description of a label for screen readers. */
export function labelAlt(drink: Drink): string {
  const d = drink.data;
  return `The ${d.name} label: an engraved ${d.label.motif} in a medallion above a ribbon reading “${(d.label.title ?? d.name).toUpperCase()}”, ${d.style}, ${formatAbv(d.abv)} ABV.`;
}
