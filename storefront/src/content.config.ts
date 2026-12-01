import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const templates = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/templates' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      order: z.number(),
      niche: z.string(),
      audience: z.string(),
      tagline: z.string(),
      pitch: z.string(),
      demoBusiness: z.string(),
      /** Colours of the template itself, used for its showcase "room". */
      /** accentText: a darker accent for text when the accent itself is too light (WCAG AA). */
      room: z.object({ bg: z.string(), ink: z.string(), muted: z.string(), accent: z.string(), accentText: z.string().optional() }),
      pages: z.array(z.string()),
      collections: z.array(z.string()),
      features: z.array(z.string()),
      nicheFeatures: z.array(z.object({ title: z.string(), text: z.string() })),
      presets: z.array(z.string()),
      fonts: z.array(z.string()),
      /** True for templates whose default theme is dark (the alternate screenshot is then light). */
      darkFirst: z.boolean().default(false),
      screens: z.object({ desktop: image(), desktopDark: image(), tablet: image(), phone: image() }),
    }),
});

const faq = defineCollection({
  loader: file('./src/content/faq.yaml'),
  schema: z.object({ group: z.string(), q: z.string(), a: z.string() }),
});

const legal = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/legal' }),
  schema: z.object({ title: z.string(), description: z.string(), order: z.number().default(10) }),
});

/** The licence terms live once, at the repo root, and ship inside every zip. */
const licenseTerms = defineCollection({
  loader: glob({ pattern: 'LICENSE-TERMS.md', base: '..' }),
});

export const collections = { templates, faq, legal, licenseTerms };
