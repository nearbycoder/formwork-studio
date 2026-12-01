/**
 * Markdown plugin (for Astro's Sätteri processor): prefixes root-relative
 * links and images in Markdown/MDX content ("/fees/", "/documents/form-crs.pdf")
 * with the site's base path, so links written in content keep working when the
 * site is served from a sub-path (BASE_PATH, e.g. a GitHub Pages project site).
 * It does for content what `url()` in src/lib/url.ts does for components.
 *
 * @param {string} base The configured base path, e.g. "/" or "/my-repo/".
 */
export function baseLinks(base = '/') {
  const prefix = base.endsWith('/') ? base : `${base}/`;
  return {
    name: 'compound-base-links',
    element: {
      filter: ['a', 'img'],
      /** @param {any} node @param {any} ctx */
      visit(node, ctx) {
        for (const key of ['href', 'src']) {
          const value = node.properties?.[key];
          if (typeof value === 'string' && value.startsWith('/') && !value.startsWith('//') && !value.startsWith(prefix)) {
            ctx.setProperty(node, key, prefix + value.replace(/^\/+/, ''));
          }
        }
      },
    },
  };
}
