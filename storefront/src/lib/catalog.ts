/**
 * Single source of truth for the Formwork open-source template catalog — read
 * from catalog/catalog.json at the repo root by both the gallery and release scripts.
 */
import catalogJson from '../../../catalog/catalog.json';

export interface CatalogItem {
  id: string;
  kind: 'template' | 'bundle';
  name: string;
  niche: string;
  version: string;
  includes?: string[];
}

export const catalog = catalogJson as unknown as {
  name: string;
  repo: string;
  license: string;
  items: CatalogItem[];
};

export const REPO = catalog.repo;
export const REPO_URL = `https://github.com/${REPO}`;
export const RELEASES_LATEST_BASE = `${REPO_URL}/releases/latest/download`;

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

/** Stable GitHub Release asset URL for a single template zip. */
export const zipUrl = (slug: string) => `${RELEASES_LATEST_BASE}/${slug}.zip`;

/** Stable GitHub Release asset URL for the archive containing all twelve templates. */
export const allTemplatesZipUrl = `${RELEASES_LATEST_BASE}/formwork-all-templates.zip`;

/** SHA-256 checksums for the latest release archives. */
export const checksumsUrl = `${RELEASES_LATEST_BASE}/SHA256SUMS.txt`;

/** Direct GitHub source tree URL for a template subfolder. */
export const sourceUrl = (slug: string) => `${REPO_URL}/tree/main/templates/${slug}`;

/** One-line CLI scaffold command for developers. */
export const degitCommand = (slug: string) => `npx degit ${REPO}/templates/${slug} my-site`;

/** One-click deploy URLs for hosts that natively support monorepo subfolders. */
export function deployUrls(slug: string) {
  const treeUrl = sourceUrl(slug);
  return {
    vercel: `https://vercel.com/new/clone?repository-url=${encodeURIComponent(treeUrl)}&project-name=formwork-${slug}&repository-name=formwork-${slug}`,
    netlify: `https://app.netlify.com/start/deploy?repository=${REPO_URL}&create_from_path=templates/${slug}`,
    cloudflare: `https://deploy.workers.cloudflare.com/?url=${treeUrl}`,
  };
}

/** Short visual-style tags used in the gallery index and comparison table. */
export const STYLE_LABELS: Record<string, string> = {
  precedent: 'Broadsheet editorial',
  pearl: 'Glossy consumer health',
  datum: 'Architectural drawing sheets',
  hearth: 'Warm organic illustration',
  compound: 'Swiss private bank',
  fetch: 'Playful flat-bold stickers',
  postcard: 'Mid-century travel poster',
  satin: 'Quiet luxury & silk',
  mise: 'Risograph zine',
  kernel: 'Dark terminal & docs',
  gilded: 'Art deco & gold',
  grist: 'Vintage label & letterpress',
};
