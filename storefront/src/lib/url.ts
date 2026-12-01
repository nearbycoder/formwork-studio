const BASE = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`;
const EXTERNAL = /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i;

/** Prefix an internal path with the base path (the gallery lives at /formwork/ on GitHub Pages). */
export function url(path = '/'): string {
  if (EXTERNAL.test(path)) return path;
  return BASE + path.replace(/^\/+/, '');
}

export function absoluteUrl(path: string, site: URL | undefined): string {
  return new URL(url(path), site ?? 'https://example.com').toString();
}

export function withoutBase(pathname: string): string {
  return pathname.startsWith(BASE) ? `/${pathname.slice(BASE.length)}` : pathname;
}

export function isActive(currentPath: string, href: string): boolean {
  const current = withoutBase(currentPath);
  return href !== '/' && (current === href || current.startsWith(href));
}

/** Live demo of a template, published next to the gallery. */
export const demoUrl = (slug: string) => url(`/demos/${slug}/`);
