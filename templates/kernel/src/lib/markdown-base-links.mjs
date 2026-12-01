/**
 * Markdown plugin for Astro's Sätteri processor.
 *
 * Root-relative links and images written in Markdown/MDX content — for example
 * `[Branching](/docs/concepts/branching/)` — get the configured base path, so
 * content keeps working when the site is deployed to a sub-folder such as a
 * GitHub Pages project site. It does for content what `url()` in
 * src/lib/url.ts does for components. Registered in astro.config.mjs.
 *
 * @param {string} base  The site's base path, e.g. "/" or "/my-repo/".
 * @returns {NonNullable<import('@astrojs/markdown-satteri').SatteriProcessorOptions['hastPlugins']>[number]}
 */
export function baseLinks(base = '/') {
  const prefix = base.endsWith('/') ? base : `${base}/`;
  return {
    name: 'kernel-base-links',
    element: {
      filter: ['a', 'img'],
      visit(node, ctx) {
        if (prefix === '/') return;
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
