/**
 * Content collections.
 *
 * Each folder (or YAML file) in src/content/ is a collection with typed
 * frontmatter. The schemas below validate every entry at build time, so a typo
 * in a date, an unknown docs section or a reference to a missing author fails
 * loudly instead of shipping a broken page. See CUSTOMIZING.md → "Content".
 */
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { site } from './site.config';
import { coverMotifs, glyphs } from './lib/art';

/** Documentation pages — src/content/docs/**. Folders become URL segments. */
const docs = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/docs' }),
  schema: z.object({
    title: z.string(),
    /** One sentence for the page intro, search results and cards. */
    description: z.string(),
    /** Sidebar group — one of `docs.sections` in site.config.ts. */
    section: z.enum(site.docs.sections),
    /** Position inside the section (lowest first). */
    order: z.number().default(100),
    /** Shorter label for the sidebar (defaults to the title). */
    sidebarLabel: z.string().optional(),
    /** Small badge next to the sidebar link. */
    badge: z.enum(['New', 'Beta', 'Updated']).optional(),
    updated: z.coerce.date().optional(),
  }),
});

/** Release notes — src/content/changelog/*.mdx. Newest first; published as RSS. */
const changelog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/changelog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Summary used in the RSS feed, social cards and search results. */
      description: z.string(),
      date: z.coerce.date(),
      version: z.string(),
      tags: z.array(z.enum(['feature', 'improvement', 'fix'])).min(1),
      /** Optional screenshot or illustration shown above the notes. */
      image: image().optional(),
      imageAlt: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

/** Blog posts — src/content/blog/*.mdx. Published as RSS at /rss.xml. */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      author: reference('team'),
      category: z.enum(['Engineering', 'Product', 'Guides', 'Company']),
      tags: z.array(z.string()).default([]),
      /** Optional cover photo. Without one, a cover is generated from `art`. */
      cover: image().optional(),
      coverAlt: z.string().optional(),
      art: z.enum(coverMotifs).default('signal'),
      featured: z.boolean().default(false),
      /** Drafts are visible in `astro dev` but excluded from production builds. */
      draft: z.boolean().default(false),
    }),
});

/** Customer stories — src/content/customers/*.md. */
const customers = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/customers' }),
  schema: ({ image }) =>
    z.object({
      company: z.string(),
      /** Headline of the case study. */
      title: z.string(),
      summary: z.string(),
      industry: z.string(),
      location: z.string(),
      size: z.string(),
      customerSince: z.number().int(),
      /** Generated wordmark: a glyph from src/lib/art.ts. Replace with `logoImage` for a real logo. */
      logo: z.object({ glyph: z.enum(glyphs), weight: z.number().default(600), lowercase: z.boolean().default(false) }),
      logoImage: image().optional(),
      stats: z.array(z.object({ value: z.string(), label: z.string() })).min(1).max(4),
      quote: z.object({ text: z.string(), name: z.string(), role: z.string() }),
      /** Basalt features the customer uses. */
      uses: z.array(z.string()).default([]),
      order: z.number().default(100),
      featured: z.boolean().default(false),
    }),
});

/** Integrations directory — src/content/integrations/*.md. */
const integrations = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/integrations' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      category: z.enum(['Platforms', 'Frameworks & ORMs', 'Auth', 'AI', 'Observability', 'Data']),
      summary: z.string(),
      /** Generated logo tile: a glyph and a hue (0–360). Replace with `logoImage` for a real logo. */
      mark: z.object({ glyph: z.enum(glyphs), hue: z.number().min(0).max(360) }),
      logoImage: image().optional(),
      maintainer: z.enum(['Basalt', 'Partner', 'Community']),
      status: z.enum(['Stable', 'Beta']).default('Stable'),
      website: z.url().optional(),
      /** Install command shown with a copy button. */
      install: z.string().optional(),
      order: z.number().default(100),
      featured: z.boolean().default(false),
    }),
});

/** Open roles — src/content/roles/*.md. */
const roles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/roles' }),
  schema: z.object({
    title: z.string(),
    team: z.enum(['Engineering', 'Developer Relations', 'Design', 'Go-to-market']),
    location: z.string(),
    remote: z.boolean().default(true),
    type: z.enum(['Full-time', 'Part-time', 'Contract']).default('Full-time'),
    salary: z.object({ min: z.number(), max: z.number(), currency: z.string().default('USD') }).optional(),
    summary: z.string(),
    posted: z.coerce.date(),
    closes: z.coerce.date().optional(),
    order: z.number().default(100),
  }),
});

/** Legal pages (terms, privacy, DPA, security) — src/content/legal/*.md. */
const legal = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/legal' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    updated: z.coerce.date().optional(),
    order: z.number().default(100),
  }),
});

/** Pricing plans — src/content/plans.yaml. */
const plans = defineCollection({
  loader: file('./src/content/plans.yaml'),
  schema: z.object({
    name: z.string(),
    tagline: z.string(),
    /** Monthly price in whole currency units; null for "Custom". */
    priceMonthly: z.number().nullable(),
    /** Effective monthly price when billed annually; null for "Custom". */
    priceAnnual: z.number().nullable(),
    /** Shown instead of a price when the price is null. */
    priceLabel: z.string().default('Custom'),
    /** Small print under the price, e.g. "+ usage above the included quota". */
    priceNote: z.string().optional(),
    cta: z.object({ label: z.string(), href: z.string() }),
    highlighted: z.boolean().default(false),
    badge: z.string().optional(),
    featuresIntro: z.string().optional(),
    features: z.array(z.string()),
    order: z.number(),
  }),
});

/** Plan comparison table rows — src/content/comparison.yaml. Values are keyed by plan id. */
const comparison = defineCollection({
  loader: file('./src/content/comparison.yaml'),
  schema: z.object({
    group: z.string(),
    label: z.string(),
    hint: z.string().optional(),
    values: z.record(z.string(), z.union([z.boolean(), z.string()])),
    /** Row position (groups appear in the order of their first row). */
    order: z.number().default(100),
  }),
});

/** Frequently asked questions — src/content/faqs.yaml. */
const faqs = defineCollection({
  loader: file('./src/content/faqs.yaml'),
  schema: z.object({
    q: z.string(),
    a: z.string(),
    topic: z.enum(['pricing', 'product', 'security']),
    order: z.number().default(100),
  }),
});

const testimonials = defineCollection({
  loader: file('./src/content/testimonials.yaml'),
  schema: z.object({
    quote: z.string(),
    name: z.string(),
    role: z.string(),
    company: z.string(),
    featured: z.boolean().default(false),
  }),
});

/** People — blog authors and the About page. */
const team = defineCollection({
  loader: file('./src/content/team.yaml'),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      role: z.string(),
      bio: z.string(),
      /** Optional portrait. Without one, a gradient monogram is generated. */
      photo: image().optional(),
      photoAlt: z.string().optional(),
      founder: z.boolean().default(false),
      order: z.number().default(100),
    }),
});

/** "Trusted by" wordmarks on the home page — src/content/logos.yaml. */
const logos = defineCollection({
  loader: file('./src/content/logos.yaml'),
  schema: z.object({
    name: z.string(),
    glyph: z.enum(glyphs),
    weight: z.number().default(600),
    lowercase: z.boolean().default(false),
    /** Optional link to the customer story. */
    customer: reference('customers').optional(),
  }),
});

export const collections = { docs, changelog, blog, customers, integrations, roles, legal, plans, comparison, faqs, testimonials, team, logos };
