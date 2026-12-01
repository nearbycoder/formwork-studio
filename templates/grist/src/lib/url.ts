/**
 * Base-path aware URLs.
 *
 * The template can be served from a domain root ("/") or from a sub-path such as
 * a GitHub Pages project site ("/my-repo/"). Always build internal links with
 * `url()` so they keep working wherever the site is deployed.
 */
const BASE = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

const EXTERNAL = /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i;

/** Prefix an internal path with the configured base path. External URLs pass through. */
export function url(path = '/'): string {
  if (EXTERNAL.test(path)) return path;
  return BASE + path.replace(/^\/+/, '');
}

/** Absolute URL (origin + base + path) — for canonical links, Open Graph and JSON-LD. */
export function absoluteUrl(path: string, site: URL | undefined): string {
  const origin = site ?? new URL('https://example.com');
  if (/^https?:/i.test(path)) return path;
  return new URL(url(path), origin).toString();
}

/** Strip the base path from a pathname, returning a root-relative path. */
export function withoutBase(pathname: string): string {
  if (pathname.startsWith(BASE)) return `/${pathname.slice(BASE.length)}`;
  return pathname;
}

/** True when `href` is the current page or one of its ancestors (but not the home page). */
export function isActive(currentPath: string, href: string): boolean {
  const current = withoutBase(currentPath);
  if (href === '/') return current === '/';
  return current === href || current.startsWith(href);
}
