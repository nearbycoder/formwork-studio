/**
 * Markdown plugin (for Astro's Sätteri processor): prefixes root-relative links
 * and images written in Markdown/MDX content — e.g. `[plans](/wellness-plans/)` —
 * with the configured base path, so content links keep working when the site
 * is deployed to a sub-folder. It does for content what `url()` in
 * src/lib/url.ts does for components.
 */
export function baseLinks(base = '/') {
  const prefix = base.endsWith('/') ? base : `${base}/`;
  if (prefix === '/') return null;
  return {
    name: 'fetch-base-links',
    element: {
      filter: ['a', 'img'],
      visit(node, ctx) {
        for (const attr of ['href', 'src']) {
          const value = node.properties?.[attr];
          if (typeof value === 'string' && value.startsWith('/') && !value.startsWith('//') && !value.startsWith(prefix)) {
            ctx.setProperty(node, attr, prefix + value.slice(1));
          }
        }
      },
    },
  };
}
