import { existsSync } from 'node:fs';
import path from 'node:path';
// @ts-expect-error — plain ESM module shared with the Node scripts
import { templates, storefront } from '../scripts/sites.mjs';

export interface SiteUnderTest {
  slug: string;
  name: string;
  dir: string;
  pages: string[];
  port: number;
  /** Base path the build expects (the storefront lives under /formwork/). */
  base: string;
}

export const VISUAL_PORT_BASE = 4980;

/** Optional filter: SITES=pearl,datum npx playwright test --project=visual */
const only = (process.env.SITES ?? '').split(',').map((s) => s.trim()).filter(Boolean);

/** Built sites (those with a dist/ folder), each with a fixed local port (4980 + registry index). */
export const builtSites: SiteUnderTest[] = [...templates, storefront]
  .map((s: Omit<SiteUnderTest, 'port'>, i: number) => ({ ...s, port: VISUAL_PORT_BASE + i }))
  .filter((s: SiteUnderTest) => only.length === 0 || only.includes(s.slug))
  .filter((s: SiteUnderTest) => existsSync(path.join(s.dir, 'dist', 'index.html')));
