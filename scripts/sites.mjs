/**
 * Registry of every site in the repo: the templates and the storefront.
 * QA scripts (links, Lighthouse, Playwright) and the Pages build read this.
 */
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export const PAGES_ORIGIN = 'https://nearbycoder.github.io';
export const PAGES_BASE = '/formwork/';

const TEMPLATE_META = [
  { slug: 'precedent', name: 'Precedent', niche: 'Law firms' },
  { slug: 'pearl', name: 'Pearl', niche: 'Dental & specialty clinics' },
  { slug: 'datum', name: 'Datum', niche: 'Architects & interior designers' },
  { slug: 'hearth', name: 'Hearth', niche: 'Therapists & coaches' },
  { slug: 'compound', name: 'Compound', niche: 'Wealth & financial advisors' },
  { slug: 'fetch', name: 'Fetch', niche: 'Veterinary & pet care' },
  { slug: 'postcard', name: 'Postcard', niche: 'Boutique hotels & inns' },
  { slug: 'satin', name: 'Satin', niche: 'Med spas & aesthetic clinics' },
  { slug: 'mise', name: 'Mise', niche: 'Restaurants, wine bars & cafés' },
  { slug: 'kernel', name: 'Kernel', niche: 'Developer tools & AI startups' },
  { slug: 'gilded', name: 'Gilded', niche: 'Wedding & event venues' },
  { slug: 'grist', name: 'Grist', niche: 'Breweries, distilleries & wineries' },
];

/**
 * Pages to test for each template come from qa/<slug>.json:
 *   { "pages": [...visual/a11y checks], "lighthouse": [...Lighthouse CI] }
 */
function loadQa(slug) {
  const file = path.join(ROOT, 'qa', `${slug}.json`);
  if (!existsSync(file)) return { pages: ['/'], lighthouse: ['/'], base: '/' };
  const qa = JSON.parse(readFileSync(file, 'utf8'));
  return { pages: qa.pages ?? ['/'], lighthouse: qa.lighthouse ?? ['/'], base: qa.base ?? '/', linkIgnore: qa.linkIgnore ?? [] };
}

export const templates = TEMPLATE_META.map((t) => ({ ...t, dir: `templates/${t.slug}`, ...loadQa(t.slug) }));

export const storefront = { slug: 'storefront', name: 'Formwork storefront', dir: 'storefront', ...loadQa('storefront') };

/** Base path a template demo is published under on GitHub Pages. */
export const demoBase = (slug) => `${PAGES_BASE}demos/${slug}/`;
