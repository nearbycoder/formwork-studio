/**
 * Project helpers: labels for the typology and status enums, ordering and
 * formatting shared by the index, cards and project pages.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { formatNumber } from './format';

export type Project = CollectionEntry<'projects'>;
export type Typology = Project['data']['typology'];
export type Status = Project['data']['status'];

export const TYPOLOGY_LABELS: Record<Typology, string> = {
  residential: 'Residential',
  cultural: 'Cultural',
  workplace: 'Workplace',
  hospitality: 'Hospitality',
  interiors: 'Interiors',
};

export const STATUS_LABELS: Record<Status, string> = {
  completed: 'Completed',
  'in-progress': 'In progress',
  competition: 'Competition',
};

/** All projects, in display order. */
export async function getProjects(): Promise<Project[]> {
  return (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order || b.data.year - a.data.year);
}

/** "2,850 m²" */
export function sqm(p: Project): string {
  return `${formatNumber(p.data.area.sqm)} m²`;
}
/** "30,677 ft²" */
export function sqft(p: Project): string {
  return `${formatNumber(p.data.area.sqft)} ft²`;
}

/** The drawing-set code, falling back to the position in the index. */
export function projectCode(p: Project, index: number): string {
  return p.data.code ?? `P-${String(index + 1).padStart(3, '0')}`;
}

/** Earliest and latest years across the portfolio, e.g. "2022–2027". */
export function yearSpan(projects: Project[]): string {
  const years = projects.map((p) => p.data.year);
  const lo = Math.min(...years);
  const hi = Math.max(...years);
  return lo === hi ? String(lo) : `${lo}–${hi}`;
}
