/**
 * Content collections.
 *
 * Each folder (or YAML file) in src/content/ is a collection with typed
 * frontmatter. The schemas below validate every entry at build time, so a typo
 * in a year or a reference to a missing team member fails loudly instead of
 * shipping a broken page. See CUSTOMIZING.md → "Editing content".
 */
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

/** Square metres → square feet. */
const SQFT_PER_SQM = 10.7639;

const credit = z.object({ role: z.string(), name: z.string() });

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Drawing-set reference shown in the index, e.g. "HI-027". Optional. */
      code: z.string().optional(),
      /** Town or city, region — e.g. "Astoria, Oregon". */
      location: z.string(),
      /** Year of completion (or of the competition / expected completion). */
      year: z.number().int(),
      status: z.enum(['completed', 'in-progress', 'competition']),
      typology: z.enum(['residential', 'cultural', 'workplace', 'hospitality', 'interiors']),
      /** Gross internal area. Give square metres; square feet are calculated unless you set them. */
      area: z
        .object({ sqm: z.number().positive(), sqft: z.number().positive().optional() })
        .transform((a) => ({ sqm: a.sqm, sqft: a.sqft ?? Math.round(a.sqm * SQFT_PER_SQM) })),
      client: z.string(),
      collaborators: z.array(credit).default([]),
      credits: z.array(credit).default([]),
      awards: z.array(z.object({ year: z.number().int(), title: z.string() })).default([]),
      /** Cover image: a generated drawing (SVG) or a photograph (JPG/PNG/WebP/AVIF). */
      cover: image(),
      coverAlt: z.string(),
      /** Short caption under the cover, e.g. "Axonometric, 1:500". */
      coverCaption: z.string().optional(),
      gallery: z
        .array(
          z.object({
            image: image(),
            alt: z.string(),
            caption: z.string(),
            /** Span the full width of the gallery (good for sections and elevations). */
            wide: z.boolean().default(false),
          }),
        )
        .default([]),
      /** One or two sentences for cards, the index and meta descriptions. */
      summary: z.string(),
      /** Featured projects appear in the home-page strip. */
      featured: z.boolean().default(false),
      /** Display order (lowest first). */
      order: z.number().default(100),
    }),
});

const journal = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/journal' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      author: reference('team'),
      category: z.enum(['Essay', 'Practice', 'Guide', 'Project notes', 'Research']),
      /** Link the post to a project (optional). */
      project: reference('projects').optional(),
      tags: z.array(z.string()).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      featured: z.boolean().default(false),
      /** Drafts are visible in `astro dev` but excluded from production builds. */
      draft: z.boolean().default(false),
    }),
});

const team = defineCollection({
  loader: file('./src/content/team.yaml'),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      role: z.string(),
      bio: z.string(),
      order: z.number().default(100),
      /** e.g. "AIA, LEED AP" — optional. */
      credentials: z.string().optional(),
      /** Optional portrait. Without one, a drawn monogram is generated. */
      portrait: image().optional(),
      portraitAlt: z.string().optional(),
    }),
});

const services = defineCollection({
  loader: file('./src/content/services.yaml'),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    items: z.array(z.string()).default([]),
    order: z.number().default(100),
  }),
});

const process = defineCollection({
  loader: file('./src/content/process.yaml'),
  schema: z.object({
    step: z.number().int(),
    title: z.string(),
    duration: z.string(),
    summary: z.string(),
  }),
});

const recognition = defineCollection({
  loader: file('./src/content/recognition.yaml'),
  schema: z.object({
    year: z.number().int(),
    kind: z.enum(['award', 'press', 'exhibition']),
    title: z.string(),
    /** Awarding body or publication. */
    source: z.string(),
    project: reference('projects').optional(),
    result: z.string().optional(),
  }),
});

const clients = defineCollection({
  loader: file('./src/content/clients.yaml'),
  schema: z.object({
    name: z.string(),
    sector: z.string(),
  }),
});

/** Free-form pages such as the privacy policy. */
const pages = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    updated: z.coerce.date().optional(),
  }),
});

export const collections = { projects, journal, team, services, process, recognition, clients, pages };
