/**
 * Content collections.
 *
 * Each folder in src/content/ is a collection of Markdown (or MDX) files with
 * typed frontmatter. The schemas below validate every file at build time, so a
 * typo in a date or a reference to a missing attorney fails loudly instead of
 * shipping a broken page. See CUSTOMIZING.md → "Editing content".
 */
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const faq = z.object({ q: z.string(), a: z.string() });

const practiceAreas = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/practice-areas' }),
  schema: z.object({
    title: z.string(),
    /** One sentence used on cards and in meta descriptions. */
    summary: z.string(),
    /** Display order (lowest first). */
    order: z.number().default(100),
    /** Short list of matter types shown on the practice page. */
    matters: z.array(z.string()).default([]),
    faqs: z.array(faq).default([]),
  }),
});

const attorneys = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/attorneys' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      role: z.enum(['Founding Partner', 'Partner', 'Of Counsel', 'Senior Associate', 'Associate']),
      order: z.number().default(100),
      email: z.email(),
      phone: z.string().optional(),
      /** Optional portrait. Without one, an engraved monogram is generated. */
      photo: image().optional(),
      photoAlt: z.string().optional(),
      summary: z.string(),
      practiceAreas: z.array(reference('practiceAreas')).default([]),
      education: z.array(z.string()).default([]),
      admissions: z.array(z.string()).default([]),
      recognition: z.array(z.string()).default([]),
      languages: z.array(z.string()).default([]),
    }),
});

const results = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/results' }),
  schema: z.object({
    title: z.string(),
    /** Headline figure, e.g. "$48.2M" or "Dismissed". */
    figure: z.string(),
    outcome: z.enum(['Jury verdict', 'Bench verdict', 'Settlement', 'Dismissal', 'Appellate win', 'Acquittal', 'Arbitration award']),
    year: z.number().int(),
    practiceArea: reference('practiceAreas'),
    order: z.number().default(100),
    featured: z.boolean().default(false),
  }),
});

const insights = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/insights' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: reference('attorneys'),
    practiceArea: reference('practiceAreas').optional(),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    /** Drafts are visible in `astro dev` but excluded from production builds. */
    draft: z.boolean().default(false),
  }),
});

/** Free-form pages such as the legal disclaimer and privacy policy. */
const pages = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    updated: z.coerce.date().optional(),
  }),
});

const offices = defineCollection({
  loader: file('./src/content/offices.yaml'),
  schema: z.object({
    city: z.string(),
    street: z.string(),
    locality: z.string(),
    region: z.string(),
    postalCode: z.string(),
    country: z.string().default('US'),
    phone: z.string(),
    hours: z.string(),
    mapUrl: z.url(),
    primary: z.boolean().default(false),
  }),
});

const testimonials = defineCollection({
  loader: file('./src/content/testimonials.yaml'),
  schema: z.object({
    quote: z.string(),
    attribution: z.string(),
    context: z.string(),
  }),
});

export const collections = { practiceAreas, attorneys, results, insights, pages, offices, testimonials };
