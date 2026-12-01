/**
 * Measured Lighthouse results written by `node scripts/lighthouse.mjs` to qa/results/<slug>.json.
 * The gallery only shows numbers that were actually measured.
 */
interface QaResult {
  measuredAt: string;
  formFactor: string;
  pages: { path: string; performance: number; accessibility: number; bestPractices: number; seo: number }[];
}
const files = import.meta.glob<QaResult>('../../../qa/results/*.json', { eager: true, import: 'default' });

export function lighthouseFor(slug: string) {
  const result = Object.entries(files).find(([file]) => file.endsWith(`/${slug}.json`))?.[1];
  if (!result || result.pages.length === 0) return null;
  const min = (key: 'performance' | 'accessibility' | 'bestPractices' | 'seo') => Math.min(...result.pages.map((p) => p[key]));
  return {
    performance: min('performance'),
    accessibility: min('accessibility'),
    bestPractices: min('bestPractices'),
    seo: min('seo'),
    pages: result.pages.length,
    measuredAt: result.measuredAt,
    formFactor: result.formFactor,
  };
}
