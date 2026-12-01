/**
 * Docs navigation: the sidebar groups, the reading order (for previous/next
 * links) and URLs. The order comes from `docs.sections` in site.config.ts and
 * each page's `order` frontmatter.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { site } from '../site.config';

export type DocEntry = CollectionEntry<'docs'>;

export const docHref = (doc: DocEntry) => `/docs/${doc.id}/`;
export const docLabel = (doc: DocEntry) => doc.data.sidebarLabel ?? doc.data.title;

/** All docs pages in reading order: by section, then `order`, then title. */
export async function getDocsInOrder(): Promise<DocEntry[]> {
  const sections: readonly string[] = site.docs.sections;
  const docs = await getCollection('docs');
  return docs.sort(
    (a, b) =>
      sections.indexOf(a.data.section) - sections.indexOf(b.data.section) ||
      a.data.order - b.data.order ||
      a.data.title.localeCompare(b.data.title),
  );
}

/** Sidebar groups, in the configured section order (empty sections are skipped). */
export async function getDocsSidebar(): Promise<{ section: string; items: DocEntry[] }[]> {
  const docs = await getDocsInOrder();
  return site.docs.sections
    .map((section) => ({ section: section as string, items: docs.filter((d) => d.data.section === section) }))
    .filter((group) => group.items.length > 0);
}

/** Previous and next pages around `id` in reading order. */
export async function getPrevNext(id: string): Promise<{ prev?: DocEntry; next?: DocEntry }> {
  const docs = await getDocsInOrder();
  const i = docs.findIndex((d) => d.id === id);
  return { prev: i > 0 ? docs[i - 1] : undefined, next: i >= 0 && i < docs.length - 1 ? docs[i + 1] : undefined };
}
