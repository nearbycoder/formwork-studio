/**
 * Content collections.
 *
 * Each folder in src/content/ is a collection of Markdown (or MDX) files with
 * typed frontmatter; short lists (designations, offices, FAQs, the process,
 * model allocations…) are YAML files. The schemas below validate every entry at
 * build time, so a typo in a fee or a reference to a missing adviser fails
 * loudly instead of shipping a broken page. See CUSTOMIZING.md → "Editing content".
 */
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { glyphs } from './lib/glyphs';
import { smartQuotes } from './lib/text';

/** Plain text with typographic quotes ("don't" → “don’t”). */
const text = z.string().transform(smartQuotes);
const faq = z.object({ q: text, a: text });
const glyph = z.enum(glyphs);

/**
 * A small chart described in frontmatter — the "figure" at the top of an article.
 *  - bars:  one bar per label (several series → grouped bars)
 *  - lines: one line per series across the labels (e.g. years)
 *  - donut: one slice per label (first series only)
 */
const figure = z
  .object({
    kind: z.enum(['bars', 'lines', 'donut']),
    /** Short title, also used as the chart's accessible name. */
    title: text,
    /** Note shown under the chart (assumptions, sources). */
    caption: text.optional(),
    /** How values are written: $1.2m, 4.5%, 1,200 or 12 yrs. */
    format: z.enum(['currency', 'percent', 'number', 'years']).default('number'),
    labels: z.array(z.string()).min(1),
    series: z.array(z.object({ name: z.string(), values: z.array(z.number()) })).min(1),
    /** Adds the hypothetical-illustration notice under the chart. */
    hypothetical: z.boolean().default(true),
  })
  .refine((f) => f.series.every((s) => s.values.length === f.labels.length), {
    message: 'Each figure series needs exactly one value per label.',
  });

/** What the firm does — one page per service. */
const services = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/services' }),
  schema: z.object({
    title: text,
    /** One or two sentences for cards, the index and meta descriptions. */
    summary: text,
    /** Display order (lowest first). */
    order: z.number().default(100),
    /** The small data illustration drawn for this service. */
    glyph: glyph.default('allocation'),
    /** "What's included" — short phrases. */
    includes: z.array(text).default([]),
    /** How the service is offered, e.g. "Included in wealth management · Also available for a flat fee". */
    engagement: text.optional(),
    faqs: z.array(faq).default([]),
  }),
});

/** Who the firm serves — one page per client segment. */
const segments = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/segments' }),
  schema: z.object({
    title: text,
    /** Short label for menus, the matrix and cards, e.g. "Executives". */
    shortTitle: text,
    summary: text,
    order: z.number().default(100),
    glyph: glyph.default('executive'),
    /** "Questions we often hear" — in the client's own words. */
    questions: z.array(text).default([]),
    /** Services these clients most often use (file names from services/). */
    services: z.array(reference('services')).default([]),
  }),
});

/** Professional designations, explained once and referenced by advisers. */
const designations = defineCollection({
  loader: file('./src/content/designations.yaml'),
  schema: z.object({
    /** As written after a name, e.g. "CFP®". */
    short: z.string(),
    /** Full name, e.g. "CERTIFIED FINANCIAL PLANNER®". */
    name: z.string(),
    issuer: text,
    description: text,
    /** Public look-up page where clients can verify the designation. */
    verifyUrl: z.url().optional(),
    order: z.number().default(100),
  }),
});

/** Advisers and staff. */
const team = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/team' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      /** Designations shown after the name (file ids from designations.yaml). */
      designations: z.array(reference('designations')).default([]),
      role: text,
      partner: z.boolean().default(false),
      order: z.number().default(100),
      /** Individual CRD number (FINRA's Central Registration Depository). Shown with look-up links. */
      crd: z.string().optional(),
      email: z.email(),
      phone: z.string().optional(),
      /** Optional portrait. Without one, an engraved guilloché plate with initials is generated. */
      photo: image().optional(),
      photoAlt: z.string().optional(),
      summary: text,
      services: z.array(reference('services')).default([]),
      segments: z.array(reference('segments')).default([]),
      education: z.array(z.string()).default([]),
      /** Licences and exams, e.g. "Series 65". */
      licenses: z.array(z.string()).default([]),
      languages: z.array(z.string()).default([]),
      /** Year the adviser joined the firm. */
      joined: z.number().int().optional(),
    }),
});

const insights = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/insights' }),
  schema: ({ image }) =>
    z.object({
      title: text,
      description: text,
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      author: reference('team'),
      service: reference('services').optional(),
      tags: z.array(z.string()).default([]),
      featured: z.boolean().default(false),
      /** A chart drawn from data in frontmatter — the article's illustration. */
      figure: figure.optional(),
      /** Or a photo/illustration of your own (used instead of the figure on cards). */
      cover: image().optional(),
      coverAlt: z.string().optional(),
      /** Drafts are visible in `astro dev` but excluded from production builds. */
      draft: z.boolean().default(false),
    }),
});

/** Sections of the fees page below the fee schedule. */
const feeNotes = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/fee-notes' }),
  schema: z.object({
    title: z.string(),
    order: z.number().default(100),
  }),
});

/** Flat-fee planning engagements. */
const planning = defineCollection({
  loader: file('./src/content/planning.yaml'),
  schema: z.object({
    title: text,
    /** Whole dollars. */
    price: z.number().nonnegative(),
    /** e.g. "one-time" or "a year". */
    unit: z.string(),
    /** Show "from" before the price. */
    from: z.boolean().default(false),
    summary: text,
    includes: z.array(text).default([]),
    order: z.number().default(100),
  }),
});

/** The steps of working together, shown on the approach and home pages. */
const steps = defineCollection({
  loader: file('./src/content/process.yaml'),
  schema: z.object({
    title: text,
    /** e.g. "Week 1" or "Every quarter". */
    timing: z.string(),
    summary: text,
    youBring: z.array(text).default([]),
    youReceive: z.array(text).default([]),
    order: z.number(),
  }),
});

/** Investment principles on the approach page. */
const principles = defineCollection({
  loader: file('./src/content/principles.yaml'),
  schema: z.object({
    title: text,
    body: text,
    order: z.number(),
  }),
});

/** Illustrative model allocations, drawn as donut charts. */
const allocations = defineCollection({
  loader: file('./src/content/allocations.yaml'),
  schema: z.object({
    name: text,
    summary: text,
    order: z.number(),
    /** Slices in percent; they should add up to 100. */
    slices: z
      .array(z.object({ label: z.string(), value: z.number().nonnegative() }))
      .min(1)
      .refine((s) => Math.abs(s.reduce((sum, x) => sum + x.value, 0) - 100) < 0.01, {
        message: 'Allocation slices must add up to 100.',
      }),
  }),
});

const faqs = defineCollection({
  loader: file('./src/content/faqs.yaml'),
  schema: z.object({
    q: text,
    a: text,
    /** Where the question appears. */
    topic: z.enum(['fees', 'working-together', 'investing']),
    order: z.number().default(100),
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
    note: text.optional(),
    primary: z.boolean().default(false),
  }),
});

/**
 * Testimonials — hidden unless `testimonials.enabled` is true in site.config.ts.
 * The SEC Marketing Rule requires the three disclosure fields below.
 */
const testimonials = defineCollection({
  loader: file('./src/content/testimonials.yaml'),
  schema: z.object({
    quote: text,
    attribution: text,
    /** Is the person a current client? */
    client: z.boolean(),
    /** Was any cash or non-cash compensation provided for the statement? */
    compensated: z.boolean(),
    /** Material conflicts of interest, if any. */
    conflicts: z.string().optional(),
  }),
});

/** Free-form pages: important disclosures, privacy policy, accessibility statement. */
const pages = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/pages' }),
  schema: z.object({
    title: text,
    description: text,
    updated: z.coerce.date().optional(),
    order: z.number().default(100),
  }),
});

export const collections = {
  services,
  segments,
  designations,
  team,
  insights,
  feeNotes,
  planning,
  steps,
  principles,
  allocations,
  faqs,
  offices,
  testimonials,
  pages,
};
