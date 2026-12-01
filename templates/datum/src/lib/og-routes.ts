/**
 * The list of pages that get a generated Open Graph image.
 * Static pages are declared here; collection pages are added automatically.
 * When you add a new top-level page, add an entry to `staticPages`.
 */
import { getCollection } from 'astro:content';
import { site } from '../site.config';
import type { OgCardOptions } from './og';
import { withoutBase } from './url';
import { getProjects, TYPOLOGY_LABELS, STATUS_LABELS, projectCode } from './projects';

/** Raw SVG source of every drawing in src/assets, keyed by file name (without extension). */
const rawDrawings = Object.fromEntries(
  Object.entries(import.meta.glob<string>('../assets/**/*.svg', { query: '?raw', import: 'default', eager: true })).map(([file, svg]) => [
    file.split('/').pop()!.replace(/\.svg$/, ''),
    svg,
  ]),
);

/**
 * Find the source of an imported drawing. Works for content images (their
 * built `src` is `/_astro/<name>.<hash>.svg`) and returns undefined for photos.
 */
export function drawingSource(image: { src: string; format?: string } | undefined): string | undefined {
  if (!image || image.format !== 'svg') return undefined;
  const file = decodeURIComponent(image.src.split('?')[0].split('/').pop() ?? '');
  const name = file.replace(/\.svg$/, '');
  return rawDrawings[name] ?? rawDrawings[name.replace(/\.[\w-]+$/, '')];
}

const named = (name: string) => rawDrawings[name];

export const staticPages: Record<string, OgCardOptions> = {
  index: { title: 'Quiet buildings, precisely made.', kicker: 'Architecture + Interiors', subtitle: site.tagline, drawing: named('tidewater-library--axo'), sheet: 'A-000' },
  projects: { title: 'Projects', kicker: 'Index of works', subtitle: 'Buildings, rooms and competitions, 2022–2027.', drawing: named('kiln-yard--axo'), sheet: 'A-100' },
  studio: { title: 'The studio', kicker: 'Practice', subtitle: 'Fourteen architects and designers in a former ropewalk in Portland.', drawing: named('massing-studies'), sheet: 'A-200' },
  journal: { title: 'Journal', kicker: 'Notes from the studio', subtitle: 'Essays, guides and project notes.', drawing: named('sun-path'), sheet: 'A-300' },
  contact: { title: 'Start a project', kicker: 'Contact', subtitle: `${site.address.building}, ${site.address.street}, ${site.address.locality}`, drawing: named('location-map'), sheet: 'A-400' },
  'legal/privacy': { title: 'Privacy policy', kicker: 'Legal', sheet: 'A-900' },
};

export async function getOgEntries(): Promise<{ key: string; card: OgCardOptions }[]> {
  const entries = Object.entries(staticPages).map(([key, card]) => ({ key, card }));

  const projects = await getProjects();
  projects.forEach((p, i) => {
    entries.push({
      key: `projects/${p.id}`,
      card: {
        title: p.data.title,
        kicker: `${TYPOLOGY_LABELS[p.data.typology]} · ${STATUS_LABELS[p.data.status]}`,
        subtitle: `${p.data.location}, ${p.data.year}`,
        drawing: drawingSource(p.data.cover),
        sheet: projectCode(p, i),
      },
    });
  });
  const posts = (await getCollection('journal', ({ data }) => import.meta.env.DEV || !data.draft)).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  posts.forEach((post, i) => {
    entries.push({
      key: `journal/${post.id}`,
      card: { title: post.data.title, kicker: `Journal · ${post.data.category}`, drawing: drawingSource(post.data.cover), sheet: `A-3${String(posts.length - i).padStart(2, '0')}` },
    });
  });
  return entries;
}

/** Map a page path to its OG image key: "/projects/larch-house/" → "projects/larch-house", "/" → "index". */
export function ogKeyFromPath(pathname: string): string {
  const trimmed = withoutBase(pathname).replace(/^\/+|\/+$/g, '');
  return trimmed || 'index';
}
