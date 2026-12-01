/**
 * Content collections.
 *
 * Each folder in src/content/ is a collection of Markdown (or MDX) files with
 * typed frontmatter; FAQs, policies, reviews and travel directions are YAML
 * lists. The schemas below validate every file at build time, so a typo in a
 * rate or a misspelt vignette fails loudly instead of shipping a broken page.
 * See CUSTOMIZING.md → "Editing content".
 */
import { defineCollection, type SchemaContext } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { vignettes } from './lib/art/scenes.ts';

const vignette = z.enum(vignettes);
const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Use 24-hour HH:MM, e.g. 07:30');
const days = z.enum(['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']);
const ALL_DAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'] as const;

/**
 * An image slot: either one of the template's illustrated vignettes or your own
 * photo (any JPG/PNG/WebP/AVIF under src/). Photos win when both are set.
 */
const visual = (image: SchemaContext['image']) =>
  z
    .object({
      vignette: vignette.optional(),
      photo: image().optional(),
      alt: z.string(),
      caption: z.string().optional(),
    })
    .refine((v) => v.vignette || v.photo, { message: 'Each image needs a `vignette` or a `photo`.' });

/** Rooms and suites — one Markdown file per room type. */
const rooms = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/rooms' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      category: z.enum(['Room', 'Suite', 'Studio']),
      /** One or two sentences for cards and meta descriptions. */
      summary: z.string(),
      order: z.number().default(100),
      /** Lowest nightly rate, in whole currency units (see `currency` in site.config.ts). */
      rateFrom: z.number().positive(),
      occupancy: z.object({
        adults: z.number().int().positive(),
        children: z.number().int().nonnegative().default(0),
      }),
      beds: z.array(z.object({ type: z.enum(['King', 'Queen', 'Double', 'Twin', 'Sofa bed', 'Bunk']), count: z.number().int().positive().default(1) })).min(1),
      /** Floor area in square metres (square feet are calculated). */
      size: z.number().positive(),
      view: z.enum(['Sea', 'Partial sea', 'Lighthouse', 'Garden', 'Courtyard', 'Harbor']),
      /** How many rooms of this type the hotel has. */
      count: z.number().int().positive().default(1),
      floor: z.string().optional(),
      amenities: z.array(z.string()).default([]),
      /** Short selling points shown as stamps on the room page. */
      highlights: z.array(z.string()).default([]),
      /** Step-free / accessible room — lists its features on the room page. */
      accessible: z.boolean().default(false),
      accessibility: z.array(z.string()).default([]),
      /** Allows dogs (see the pets policy). */
      petFriendly: z.boolean().default(false),
      /** The first image is the cover. */
      gallery: z.array(visual(image)).min(1),
      /** Room/rate code passed to your booking engine (optional). */
      bookingCode: z.string().optional(),
      featured: z.boolean().default(false),
    }),
});

/** Experiences and packages. */
const experiences = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/experiences' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      kind: z.enum(['experience', 'package']),
      summary: z.string(),
      order: z.number().default(100),
      /** Price in whole currency units; leave out for "included" or "on request". */
      price: z.number().nonnegative().optional(),
      /** What the price covers, e.g. "per person", "for two", "per stay". */
      priceNote: z.string().default('per person'),
      duration: z.string(),
      season: z.string().optional(),
      /** "What's included" list. */
      includes: z.array(z.string()).default([]),
      /** Good to know: meeting point, what to bring, age limits… */
      details: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
      image: visual(image),
      /** Promo code that books this package through your booking engine. */
      code: z.string().optional(),
      featured: z.boolean().default(false),
    }),
});

/** Special offers and seasonal rates. */
const offers = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/offers' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    /** The big words on the luggage label, e.g. "15% off" or "Stay 3, pay 2". */
    badge: z.string(),
    /** Promo code sent to the booking engine. */
    code: z.string().optional(),
    validFrom: z.coerce.date().optional(),
    /** Offers past this date are hidden automatically at build time. */
    validTo: z.coerce.date().optional(),
    minNights: z.number().int().positive().optional(),
    terms: z.array(z.string()).default([]),
    /** Shape and colour of the luggage label. */
    label: z.enum(['oval', 'round', 'shield', 'diamond']).default('oval'),
    tone: z.enum(['coral', 'teal', 'sun']).default('coral'),
    order: z.number().default(100),
    featured: z.boolean().default(false),
  }),
});

/** Restaurant, bar or café — opening hours and a sample menu. */
const dining = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/dining' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      kind: z.enum(['Restaurant', 'Bar', 'Café']),
      summary: z.string(),
      order: z.number().default(100),
      cuisine: z.array(z.string()).default([]),
      /** Opening hours; days default to every day. */
      hours: z.array(z.object({ label: z.string(), days: z.array(days).default([...ALL_DAYS]), opens: time, closes: time })),
      /** How to reserve, e.g. "Book on +1 (707) 555-0148" or a URL. */
      reservations: z.string().optional(),
      reservationsUrl: z.url().optional(),
      image: visual(image),
      menu: z
        .array(
          z.object({
            title: z.string(),
            note: z.string().optional(),
            items: z.array(
              z.object({
                name: z.string(),
                description: z.string().optional(),
                price: z.number().nonnegative().optional(),
                diet: z.array(z.enum(['v', 'vg', 'gf', 'df'])).default([]),
              }),
            ),
          }),
        )
        .default([]),
      menuNote: z.string().optional(),
    }),
});

/** The local guide — articles in Markdown or MDX. */
const journal = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/journal' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      author: z.string(),
      authorRole: z.string().optional(),
      category: z.enum(['Beaches', 'Walks', 'Eat & drink', 'Culture', 'Seasons', 'Day trips']),
      cover: visual(image),
      tags: z.array(z.string()).default([]),
      featured: z.boolean().default(false),
      /** Drafts are visible in `astro dev` but excluded from production builds. */
      draft: z.boolean().default(false),
    }),
});

/** Extra gallery images (rooms, dining and experiences are added automatically). */
const gallery = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml,json}', base: './src/content/gallery' }),
  schema: ({ image }) =>
    z.object({
      vignette: vignette.optional(),
      photo: image().optional(),
      alt: z.string(),
      caption: z.string().optional(),
      category: z.enum(['Rooms', 'Dining', 'Coast', 'Experiences', 'Hotel']),
      order: z.number().default(100),
    }),
});

const faqs = defineCollection({
  loader: file('./src/content/faqs.yaml'),
  schema: z.object({
    topic: z.enum(['Arrival & departure', 'Rooms', 'Booking & cancellation', 'Pets', 'Accessibility', 'Dining', 'Getting here']),
    q: z.string(),
    a: z.string(),
    /** Position within its topic (lowest first). */
    order: z.number().default(100),
  }),
});

const policies = defineCollection({
  loader: file('./src/content/policies.yaml'),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    details: z.array(z.string()).default([]),
    icon: z.enum(['key', 'calendar', 'paw', 'family', 'card', 'leaf', 'access', 'moon']),
    order: z.number().default(100),
  }),
});

const reviews = defineCollection({
  loader: file('./src/content/reviews.yaml'),
  schema: z.object({
    quote: z.string(),
    name: z.string(),
    from: z.string(),
    stay: z.string(),
    /** e.g. "October 2026" — shown on the postmark. */
    date: z.string(),
  }),
});

const travel = defineCollection({
  loader: file('./src/content/travel.yaml'),
  schema: z.object({
    mode: z.enum(['car', 'train', 'air', 'ferry', 'bike', 'bus']),
    title: z.string(),
    time: z.string(),
    summary: z.string(),
    steps: z.array(z.string()).default([]),
    note: z.string().optional(),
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

export const collections = { rooms, experiences, offers, dining, journal, gallery, faqs, policies, reviews, travel, pages };
