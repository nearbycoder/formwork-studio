/**
 * Content collections.
 *
 * Each folder in src/content/ is a collection of Markdown (or MDX) files with
 * typed frontmatter; FAQs and testimonials are YAML lists. The schemas below
 * validate every file at build time, so a typo in a fee or a reference to a
 * missing therapist fails loudly instead of shipping a broken page.
 * See CUSTOMIZING.md → "Editing content".
 */
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { motifs, tones } from './lib/art';
import { smartQuotes } from './lib/text';

/** Plain text with typographic quotes ("don't" → “don’t”). */
const text = z.string().transform(smartQuotes);
const faq = z.object({ q: text, a: text });
const motif = z.enum(motifs);
const tone = z.enum(tones);

/** Therapy services, coaching packages and groups. */
const services = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/services' }),
  schema: z.object({
    title: text,
    /** One or two sentences used on cards and in meta descriptions. */
    summary: text,
    /** Display order (lowest first). */
    order: z.number().default(100),
    /** Where sessions happen. */
    format: z.enum(['in-person', 'online', 'both']),
    /** Session length in minutes. */
    duration: z.number().int().positive(),
    /** Fee in whole currency units (see `currency` in site.config.ts). */
    fee: z.number().nonnegative(),
    /** What the fee covers, e.g. "per session" or "for six sessions". */
    feeUnit: text.default('per session'),
    /** Shows a "sliding scale available" note. */
    slidingScale: z.boolean().default(false),
    /** "Who it's for" — short phrases. */
    audience: z.array(text).default([]),
    /** "What to expect" — short steps, in order. */
    expect: z.array(text).default([]),
    faqs: z.array(faq).default([]),
    /** Therapists who offer this service. */
    clinicians: z.array(reference('clinicians')).default([]),
    /** Related specialties and approaches. */
    specialties: z.array(reference('specialties')).default([]),
    art: motif.default('cup'),
    tone: tone.default('clay'),
  }),
});

/** Therapists, counsellors, psychologists and coaches. */
const clinicians = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/clinicians' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      /** Post-nominal letters shown after the name, e.g. "LPC" or "PsyD". */
      credentials: z.string().default(''),
      pronouns: z.string().optional(),
      role: text,
      order: z.number().default(100),
      /** Optional portrait. Without one, an illustrated "window" portrait is generated. */
      photo: image().optional(),
      photoAlt: z.string().optional(),
      summary: text,
      /** Availability badge. */
      accepting: z.enum(['yes', 'waitlist', 'no']).default('yes'),
      /** Optional short note next to the badge, e.g. "Evening openings from January". */
      availability: text.optional(),
      formats: z.array(z.enum(['in-person', 'online'])).default(['in-person', 'online']),
      /** Professional licences. Always show the licence type, state and number your board requires. */
      licenses: z
        .array(
          z.object({
            title: text,
            state: z.string(),
            number: z.string(),
          }),
        )
        .default([]),
      education: z.array(z.string()).default([]),
      /** Things you help with (specialties with `kind: specialty`). */
      specialties: z.array(reference('specialties')).default([]),
      /** How you work (specialties with `kind: approach`). */
      approaches: z.array(reference('specialties')).default([]),
      languages: z.array(z.string()).default(['English']),
      email: z.email().optional(),
      /** Personal scheduling link; falls back to the practice booking link. */
      bookingUrl: z.url().optional(),
      /** Illustration used when there's no photo. */
      art: motif.default('window'),
      tone: tone.default('clay'),
    }),
});

/** Concerns you help with ("specialty") and therapy methods ("approach"). */
const specialties = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/specialties' }),
  schema: z.object({
    title: text,
    kind: z.enum(['specialty', 'approach']),
    /** Spelled-out name for acronyms, e.g. "Cognitive Behavioral Therapy". */
    fullName: text.optional(),
    summary: text,
    /** A gentle first-person prompt for the home page, e.g. "I feel anxious most days". */
    prompt: text.optional(),
    /** "What it can feel like" (specialties) or "What sessions involve" (approaches). */
    points: z.array(text).default([]),
    order: z.number().default(100),
    art: motif.default('leaves'),
    tone: tone.default('sage'),
    faqs: z.array(faq).default([]),
  }),
});

const journal = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/journal' }),
  schema: ({ image }) =>
    z.object({
      title: text,
      description: text,
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      author: reference('clinicians'),
      specialties: z.array(reference('specialties')).default([]),
      tags: z.array(z.string()).default([]),
      /** Optional cover photo. Without one, an illustration is drawn from `art` and `tone`. */
      cover: image().optional(),
      coverAlt: z.string().optional(),
      art: motif.default('leaves'),
      tone: tone.default('clay'),
      featured: z.boolean().default(false),
      /** Drafts are visible in `astro dev` but excluded from production builds. */
      draft: z.boolean().default(false),
    }),
});

/** Sections of the Fees & insurance page (sliding scale, superbills, cancellation…). */
const fees = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/fees' }),
  schema: z.object({
    title: text,
    /** Short line shown in the page's "on this page" list. */
    summary: text,
    order: z.number().default(100),
    /** "notice" renders the section as a formal boxed notice (e.g. the Good Faith Estimate). */
    style: z.enum(['card', 'notice']).default('card'),
    art: motif.optional(),
  }),
});

/** Free-form policy pages such as the privacy policy and accessibility statement. */
const pages = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/pages' }),
  schema: z.object({
    title: text,
    description: text,
    updated: z.coerce.date().optional(),
    /** Marks the page as sample text (shows a review banner while notices.showSampleBanners is true). */
    sample: z.boolean().default(true),
  }),
});

const faqs = defineCollection({
  loader: file('./src/content/faqs.yaml'),
  schema: z.object({
    question: text,
    answer: text,
    category: z.enum(['Getting started', 'Sessions', 'Fees & insurance', 'Privacy']),
    order: z.number().default(100),
    /** Shown on the home page. */
    featured: z.boolean().default(false),
  }),
});

const testimonials = defineCollection({
  loader: file('./src/content/testimonials.yaml'),
  schema: z.object({
    quote: text,
    /** e.g. "Composite — individual therapy". Never identify a real client. */
    context: text,
  }),
});

export const collections = { services, clinicians, specialties, journal, fees, pages, faqs, testimonials };
