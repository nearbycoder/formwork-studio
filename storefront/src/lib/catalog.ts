/**
 * Prices and products come from catalog/catalog.json at the repo root — the same
 * file the checkout service charges from, so the store can never show a price
 * that differs from what the buyer pays.
 */
import catalogJson from '../../../catalog/catalog.json';

export type LicenseTier = 'single' | 'unlimited';

export interface CatalogItem {
  id: string;
  kind: 'template' | 'bundle';
  name: string;
  niche: string;
  version: string;
  includes?: string[];
  prices: Record<LicenseTier, number>;
}

export const catalog = catalogJson as unknown as {
  store: string;
  currency: string;
  licenses: Record<LicenseTier, { name: string; summary: string }>;
  items: CatalogItem[];
};

export const templatesInCatalog = catalog.items.filter((i) => i.kind === 'template');
export const collection = catalog.items.find((i) => i.kind === 'bundle')!;

export function getItem(id: string): CatalogItem {
  const item = catalog.items.find((i) => i.id === id);
  if (!item) throw new Error(`Unknown catalog item "${id}" — add it to catalog/catalog.json`);
  return item;
}

const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen'];
/** "twelve" for 12 — used in copy such as "All twelve". */
export const countWord = (n: number) => WORDS[n] ?? String(n);
export const templateCount = templatesInCatalog.length;

export function money(cents: number, opts: { cents?: boolean } = {}): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: catalog.currency.toUpperCase(),
    minimumFractionDigits: opts.cents ? 2 : 0,
    maximumFractionDigits: opts.cents ? 2 : 0,
  }).format(cents / 100);
}

/** Total of buying every template separately, and the collection saving. */
export function collectionSaving(tier: LicenseTier) {
  const separate = templatesInCatalog.reduce((sum, t) => sum + t.prices[tier], 0);
  const price = collection.prices[tier];
  return { separate, price, saving: separate - price, percent: Math.round(((separate - price) / separate) * 100) };
}

export function checkoutHref(base: (p: string) => string, item: string, tier: LicenseTier = 'single') {
  return base(`/checkout/?item=${encodeURIComponent(item)}&license=${tier}`);
}
