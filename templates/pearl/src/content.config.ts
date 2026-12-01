/**
 * Content collections.
 *
 * Each folder or data file in src/content/ is a collection with typed fields.
 * The schemas below validate every entry at build time, so a typo in a price,
 * an opening time or a reference to a missing clinician fails loudly instead of
 * shipping a broken page. See CUSTOMIZING.md → "Editing content".
 */
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { categoryKeys } from './lib/categories';
import { iconNames } from './lib/icons';

const faq = z.object({ q: z.string(), a: z.string() });

/** "08:00-18:00" (24-hour clock) or "closed". */
const dayHours = z.union([z.literal('closed'), z.string().regex(/^\d{2}:\d{2}-\d{2}:\d{2}$/, 'Use "HH:MM-HH:MM" or "closed"')]);

const treatments = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/treatments' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      category: z.enum(categoryKeys),
      /** One or two sentences for cards and meta descriptions. */
      summary: z.string(),
      /** Display order within the category (lowest first). */
      order: z.number().default(100),
      icon: z.enum(iconNames).default('tooth'),
      /** Featured treatments appear on the home page. */
      featured: z.boolean().default(false),
      /** Price list rows. The lowest amount becomes the "from" price on cards. */
      prices: z
        .array(
          z.object({
            label: z.string(),
            amount: z.number().nonnegative(),
            /** e.g. "per tooth", "per arch" */
            unit: z.string().optional(),
            note: z.string().optional(),
          }),
        )
        .min(1),
      /** Typical chair time, e.g. "60 minutes". */
      duration: z.string(),
      /** e.g. "1 visit" or "2–3 visits over 3 weeks". */
      visits: z.string().optional(),
      /** How insurance usually treats this — keep it general. */
      insurance: z.string(),
      steps: z.array(z.object({ title: z.string(), text: z.string() })).default([]),
      faqs: z.array(faq).default([]),
      /** Optional hero photo. Without one, a generated illustration is used. */
      image: image().optional(),
      imageAlt: z.string().optional(),
    }),
});

const locations = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/locations' }),
  schema: ({ image }) =>
    z.object({
      /** Short name, e.g. "Capitol Hill". */
      name: z.string(),
      summary: z.string(),
      order: z.number().default(100),
      street: z.string(),
      locality: z.string(),
      region: z.string(),
      postalCode: z.string(),
      country: z.string().default('US'),
      phone: z.string(),
      email: z.email(),
      hours: z.object({
        monday: dayHours,
        tuesday: dayHours,
        wednesday: dayHours,
        thursday: dayHours,
        friday: dayHours,
        saturday: dayHours,
        sunday: dayHours,
      }),
      /** Optional coordinates for structured data. */
      geo: z.object({ lat: z.number(), lng: z.number() }).optional(),
      /** "Get directions" link — any maps provider. */
      mapUrl: z.url(),
      parking: z.array(z.string()).default([]),
      transit: z.array(z.string()).default([]),
      accessibility: z.array(z.string()).default([]),
      amenities: z.array(z.string()).default([]),
      /** Location-specific booking link (falls back to site.booking.url). */
      bookingUrl: z.url().optional(),
      photo: image().optional(),
      photoAlt: z.string().optional(),
    }),
});

const team = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/team' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      /** Post-nominal letters, e.g. "DDS, MS". */
      credentials: z.string().optional(),
      role: z.string(),
      group: z.enum(['dentists', 'specialists', 'hygienists', 'care-team']),
      order: z.number().default(100),
      summary: z.string(),
      languages: z.array(z.string()).default(['English']),
      acceptingNewPatients: z.boolean().default(true),
      locations: z.array(reference('locations')).min(1),
      /** Treatments this person provides or focuses on. */
      treatments: z.array(reference('treatments')).default([]),
      education: z.array(z.object({ degree: z.string(), school: z.string(), year: z.number().int().optional() })).default([]),
      memberships: z.array(z.string()).default([]),
      /** Optional portrait. Without one, a friendly illustrated avatar is drawn. */
      photo: image().optional(),
      photoAlt: z.string().optional(),
      /** Settings for the illustrated avatar (all optional). */
      avatar: z
        .object({
          skin: z.number().int().min(1).max(6).optional(),
          hair: z.enum(['short', 'crop', 'long', 'bun', 'curls', 'waves', 'covered', 'bald']).optional(),
          hairColor: z.number().int().min(1).max(6).optional(),
          glasses: z.boolean().optional(),
          top: z.enum(['brand', 'warm', 'light']).optional(),
        })
        .default({}),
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
      author: reference('team'),
      /** Clinician who reviewed the article for accuracy (optional). */
      reviewer: reference('team').optional(),
      category: z.string().default('Oral health'),
      treatment: reference('treatments').optional(),
      tags: z.array(z.string()).default([]),
      /** Optional cover photo. Without one, generated art is drawn. */
      cover: image().optional(),
      coverAlt: z.string().optional(),
      /** Style of the generated cover art. */
      art: z.enum(['orbit', 'capsules', 'sparkle', 'smile', 'bubbles']).default('orbit'),
      featured: z.boolean().default(false),
      /** Drafts are visible in `astro dev` but excluded from production builds. */
      draft: z.boolean().default(false),
    }),
});

/** Before/after cases for the smile gallery and treatment pages. */
const cases = defineCollection({
  loader: file('./src/content/cases.yaml'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      treatment: reference('treatments'),
      summary: z.string(),
      duration: z.string(),
      /** Illustration used when no photos are supplied. */
      art: z.enum(['whitening', 'alignment', 'veneers', 'bonding', 'implant', 'gums']),
      before: image().optional(),
      after: image().optional(),
      beforeAlt: z.string().optional(),
      afterAlt: z.string().optional(),
      featured: z.boolean().default(false),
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
    rating: z.number().int().min(1).max(5).default(5),
    treatment: reference('treatments').optional(),
    location: reference('locations').optional(),
    featured: z.boolean().default(false),
    order: z.number().default(100),
  }),
});

const faqs = defineCollection({
  loader: file('./src/content/faqs.yaml'),
  schema: z.object({
    q: z.string(),
    a: z.string(),
    category: z.enum(['general', 'new-patients', 'insurance', 'emergencies', 'comfort']),
    order: z.number().default(100),
  }),
});

const insurers = defineCollection({
  loader: file('./src/content/insurers.yaml'),
  schema: z.object({
    name: z.string(),
    network: z.enum(['in-network', 'out-of-network']),
    plans: z.array(z.string()).default([]),
  }),
});

/** In-house membership plans for patients without insurance. */
const plans = defineCollection({
  loader: file('./src/content/plans.yaml'),
  schema: z.object({
    name: z.string(),
    audience: z.string(),
    monthly: z.number().nonnegative(),
    annual: z.number().nonnegative().optional(),
    includes: z.array(z.string()),
    discount: z.string(),
    featured: z.boolean().default(false),
    order: z.number().default(100),
  }),
});

/** Downloadable patient forms (files live in public/forms/). */
const forms = defineCollection({
  loader: file('./src/content/forms.yaml'),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    /** Path inside public/, e.g. "/forms/registration.pdf". */
    file: z.string().startsWith('/'),
    format: z.string().default('PDF'),
    size: z.string(),
    order: z.number().default(100),
  }),
});

/** Free-form pages such as the privacy policy and accessibility statement. */
const pages = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    updated: z.coerce.date().optional(),
  }),
});

export const collections = { treatments, locations, team, journal, cases, testimonials, faqs, insurers, plans, forms, pages };
