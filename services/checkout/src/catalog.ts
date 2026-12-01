/**
 * Product catalog — the single source of truth shared with the storefront.
 * Prices are charged from here; the client never sends an amount.
 */
import catalogJson from '../../../catalog/catalog.json' with { type: 'json' };

export type LicenseTier = 'single' | 'unlimited';
export const LICENSE_TIERS: readonly LicenseTier[] = ['single', 'unlimited'];

export interface CatalogItem {
  id: string;
  kind: 'template' | 'bundle';
  name: string;
  niche: string;
  version: string;
  includes?: string[];
  prices: Record<LicenseTier, number>;
}

export interface Catalog {
  store: string;
  currency: string;
  licenses: Record<LicenseTier, { name: string; summary: string }>;
  items: CatalogItem[];
}

export interface DeliverableFile {
  /** Template id, used in download tokens. */
  id: string;
  name: string;
  version: string;
  /** Release asset file name, e.g. formwork-precedent-1.0.0.zip */
  fileName: string;
}

export const catalog = catalogJson as unknown as Catalog;

export function isLicenseTier(value: unknown): value is LicenseTier {
  return typeof value === 'string' && (LICENSE_TIERS as readonly string[]).includes(value);
}

export function getItem(id: string): CatalogItem | undefined {
  return catalog.items.find((item) => item.id === id);
}

export function priceFor(itemId: string, tier: LicenseTier): number | undefined {
  return getItem(itemId)?.prices[tier];
}

export function fileName(template: CatalogItem): string {
  return `formwork-${template.id}-${template.version}.zip`;
}

/** The files a purchase of `itemId` delivers (one per template; bundles expand). */
export function deliverablesFor(itemId: string): DeliverableFile[] {
  const item = getItem(itemId);
  if (!item) return [];
  const templates = item.kind === 'bundle' ? (item.includes ?? []).map(getItem).filter((t): t is CatalogItem => !!t) : [item];
  return templates.map((t) => ({ id: t.id, name: t.name, version: t.version, fileName: fileName(t) }));
}

export function describePurchase(itemId: string, tier: LicenseTier): string {
  const item = getItem(itemId);
  const license = catalog.licenses[tier]?.name ?? tier;
  return `${catalog.store} — ${item?.name ?? itemId} (${license} licence)`;
}

/** Public view of the catalog for the storefront or other clients. */
export function publicCatalog() {
  return {
    currency: catalog.currency,
    licenses: catalog.licenses,
    items: catalog.items.map(({ id, kind, name, niche, version, includes, prices }) => ({ id, kind, name, niche, version, includes, prices })),
  };
}
