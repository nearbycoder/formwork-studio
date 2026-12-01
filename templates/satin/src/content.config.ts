/**
 * Content collections.
 *
 * Each folder or data file in src/content/ is a collection with typed fields.
 * The schemas below validate every entry at build time, so a typo in a price,
 * a missing aftercare list or a reference to a provider who doesn't exist
 * fails loudly instead of shipping a broken page. See CUSTOMIZING.md →
 * "Editing content".
 */
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { categoryKeys, concernKeys } from './lib/taxonomy';
import { motifs, studies } from './lib/art';

const faq = z.object({ q: z.string(), a: z.string() });

const treatments = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/treatments' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Optional shorter name for menus and cards. */
      shortTitle: z.string().optional(),
      category: z.enum(categoryKeys),
      /** Skin concerns this treatment addresses (keys from src/lib/taxonomy.ts). */
      concerns: z.array(z.enum(concernKeys)).min(1),
      /** One or two sentences for cards and meta descriptions. */
      summary: z.string(),
      /** Display order within its category (lowest first). */
      order: z.number().default(100),
      /** Featured treatments appear on the home page. */
      featured: z.boolean().default(false),
      /** "From" price shown on the menu and cards. */
      priceFrom: z.number().nonnegative(),
      /** What the "from" price buys, e.g. "per unit" or "per session". */
      priceUnit: z.string().optional(),
      /** Detailed price rows for the treatment page and /pricing/. */
      prices: z
        .array(
          z.object({
            label: z.string(),
            amount: z.number().nonnegative(),
            /** Optional upper bound for a range, e.g. 280–420. */
            to: z.number().nonnegative().optional(),
            /** Member price, if different. */
            member: z.number().nonnegative().optional(),
            note: z.string().optional(),
          }),
        )
        .min(1),
      /** Appointment length, e.g. "30 minutes". */
      duration: z.string(),
      /** Typical social downtime, e.g. "None" or "2–3 days of redness". */
      downtime: z.string(),
      /** Recommended course, e.g. "1 session" or "3 sessions, 4 weeks apart". */
      sessions: z.string(),
      /** When results usually show, e.g. "3–14 days". */
      resultsVisible: z.string(),
      /** How long results usually last, e.g. "3–4 months". */
      resultsLast: z.string(),
      /** Results timeline: what to expect, step by step. */
      timeline: z.array(z.object({ when: z.string(), what: z.string() })).min(2),
      /** Who the treatment suits. */
      whoFor: z.array(z.string()).min(1),
      /** General reasons to wait or choose something else (reviewed by your medical director). */
      considerations: z.array(z.string()).default([]),
      /** Aftercare instructions. */
      aftercare: z.array(z.string()).min(1),
      faqs: z.array(faq).default([]),
      /** Generated artwork used when no image is supplied. */
      art: z.enum(motifs).default('silk'),
      /** Optional photo. Without one, the generated artwork is used. */
      image: image().optional(),
      imageAlt: z.string().optional(),
    }),
});

const providers = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/providers' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      /** Post-nominal letters, e.g. "MD, FAAD" or "BSN, RN, CANS". */
      credentials: z.string().optional(),
      role: z.string(),
      group: z.enum(['medical', 'injectors', 'skin']),
      order: z.number().default(100),
      summary: z.string(),
      pronouns: z.string().optional(),
      /** Short areas of focus shown on cards. */
      specialties: z.array(z.string()).min(1),
      /** Treatments this provider performs. */
      treatments: z.array(reference('treatments')).default([]),
      education: z.array(z.object({ degree: z.string(), school: z.string(), year: z.number().int().optional() })).default([]),
      /** Licences, e.g. "Physician — Texas Medical Board". */
      licenses: z.array(z.string()).default([]),
      certifications: z.array(z.string()).default([]),
      languages: z.array(z.string()).default(['English']),
      /** Year they began practising aesthetics (shows "x years in aesthetics"). */
      since: z.number().int().optional(),
      /** A short line in their own words, shown on their profile. */
      quote: z.string().optional(),
      /** Optional portrait. Without one, a satin cameo with initials is drawn. */
      photo: image().optional(),
      photoAlt: z.string().optional(),
      /** Personal booking link (falls back to site.booking.url). */
      bookingUrl: z.url().optional(),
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
      author: reference('providers'),
      /** Clinician who reviewed the article for medical accuracy (optional). */
      reviewer: reference('providers').optional(),
      category: z.string().default('Skin notes'),
      treatment: reference('treatments').optional(),
      tags: z.array(z.string()).default([]),
      /** Optional cover photo. Without one, generated art is drawn. */
      cover: image().optional(),
      coverAlt: z.string().optional(),
      /** Generated cover art. */
      art: z.enum(motifs).default('silk'),
      featured: z.boolean().default(false),
      /** Drafts are visible in `astro dev` but excluded from production builds. */
      draft: z.boolean().default(false),
    }),
});

/** Before-and-after cases for the results gallery and treatment pages. */
const results = defineCollection({
  loader: file('./src/content/results.yaml'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      treatment: reference('treatments'),
      provider: reference('providers').optional(),
      summary: z.string(),
      /** e.g. "3 sessions" */
      sessions: z.string(),
      /** When the "after" image was taken, e.g. "2 weeks after treatment". */
      timeframe: z.string(),
      /** Illustration used when no photos are supplied. */
      study: z.enum(studies),
      before: image().optional(),
      after: image().optional(),
      beforeAlt: z.string().optional(),
      afterAlt: z.string().optional(),
      /** Must be true: confirm you hold written consent to publish this case. */
      consent: z.literal(true, { error: 'Only publish cases with written patient consent (set consent: true).' }),
      featured: z.boolean().default(false),
      order: z.number().default(100),
    }),
});

/** Monthly membership tiers. */
const memberships = defineCollection({
  loader: file('./src/content/memberships.yaml'),
  schema: z.object({
    name: z.string(),
    tagline: z.string(),
    monthly: z.number().nonnegative(),
    /** What the monthly fee converts to, e.g. "$150 monthly treatment credit". */
    credit: z.string(),
    includes: z.array(z.string()).min(1),
    /** Values for the comparison table, keyed by row id in src/pages/memberships.astro. */
    compare: z.record(z.string(), z.union([z.boolean(), z.string()])).default({}),
    featured: z.boolean().default(false),
    order: z.number().default(100),
  }),
});

/** Treatment series and packages. */
const packages = defineCollection({
  loader: file('./src/content/packages.yaml'),
  schema: z.object({
    name: z.string(),
    treatment: reference('treatments'),
    sessions: z.number().int().positive(),
    price: z.number().nonnegative(),
    /** Price if the sessions were bought one at a time. */
    regular: z.number().nonnegative(),
    note: z.string().optional(),
    order: z.number().default(100),
  }),
});

const faqs = defineCollection({
  loader: file('./src/content/faqs.yaml'),
  schema: z.object({
    q: z.string(),
    a: z.string(),
    category: z.enum(['consultations', 'treatments', 'pricing', 'aftercare']),
    order: z.number().default(100),
  }),
});

const testimonials = defineCollection({
  loader: file('./src/content/testimonials.yaml'),
  schema: z.object({
    quote: z.string(),
    /** First name and initial only. */
    name: z.string(),
    detail: z.string(),
    treatment: reference('treatments').optional(),
    featured: z.boolean().default(false),
    order: z.number().default(100),
  }),
});

/** Care instructions and legal pages: pre/post-care, cancellation, disclaimer, privacy, accessibility. */
const policies = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/policies' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    group: z.enum(['care', 'legal']),
    order: z.number().default(100),
    updated: z.coerce.date().optional(),
    /** Shows a "sample text — review before launch" note until you set this to false. */
    sample: z.boolean().default(true),
  }),
});

export const collections = { treatments, providers, journal, results, memberships, packages, faqs, testimonials, policies };
