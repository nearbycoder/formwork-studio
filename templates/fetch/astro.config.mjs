// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import { baseLinks } from './src/lib/base-links.mjs';

/**
 * Deployment settings.
 *
 * SITE_URL  – the public origin of your site, e.g. https://www.yourclinic.com
 * BASE_PATH – a sub-path if the site is not served from the domain root,
 *             e.g. /my-repo/ for a GitHub Pages project site. Defaults to "/".
 *
 * Set them as environment variables in your host, or edit the defaults below.
 */
const site = process.env.SITE_URL || 'https://www.puddlelane.example';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  // Lossless whitespace compression (Astro 7 defaults to JSX-style whitespace).
  compressHTML: true,
  // Scope component styles with a short class instead of a data attribute (smaller HTML).
  scopedStyleStrategy: 'class',
  // Root-relative links written in Markdown/MDX content get the base path too.
  markdown: {
    processor: satteri({ hastPlugins: [baseLinks(base)] }),
  },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes('/og/'),
    }),
  ],
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Fredoka',
      cssVariable: '--font-fredoka',
      fallbacks: ['ui-rounded', 'Arial Rounded MT Bold', 'Arial', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['@fontsource-variable/fredoka/files/fredoka-latin-wght-normal.woff2'],
            weight: '300 700',
            style: 'normal',
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Nunito Sans',
      cssVariable: '--font-nunito-sans',
      fallbacks: ['Arial', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['@fontsource-variable/nunito-sans/files/nunito-sans-latin-wght-normal.woff2'],
            weight: '200 1000',
            style: 'normal',
          },
          {
            src: ['@fontsource-variable/nunito-sans/files/nunito-sans-latin-wght-italic.woff2'],
            weight: '200 1000',
            style: 'italic',
          },
        ],
      },
    },
  ],
});
