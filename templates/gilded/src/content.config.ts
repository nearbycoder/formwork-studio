/**
 * Content collections.
 *
 * Spaces, event types and journal stories are Markdown (or MDX) files with
 * typed frontmatter; packages, rates, vendors, the gallery, FAQs, hotels and
 * testimonials are YAML lists. The schemas below validate every file at build
 * time, so a typo in a capacity or a reference to a space that doesn't exist
 * fails loudly instead of shipping a broken page. See CUSTOMIZING.md → "Editing content".
 */
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { smartQuotes } from './lib/text';
import { vignetteNames } from './lib/vignettes';
import { planLayouts, planShapes, sides } from './lib/floorplan';

/** Plain text with typographic quotes ("it's" → “it’s”). */
const text = z.string().transform(smartQuotes);
const faq = z.object({ q: text, a: text });
const vignette = z.enum(vignetteNames);
const side = z.enum(sides);

/** Event spaces: ballroom, gardens, terrace, library… one Markdown file each. */
const spaces = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/spaces' }),
  schema: ({ image }) =>
    z.object({
      title: text,
      /** One or two sentences for cards and meta descriptions. */
      summary: text,
      /** Display order (lowest first). */
      order: z.number().default(100),
      setting: z.enum(['indoor', 'outdoor', 'indoor-outdoor']),
      capacity: z.object({
        /** Seated dinner at round tables. */
        seated: z.number().int().positive(),
        /** Standing reception. */
        standing: z.number().int().positive(),
        /** Ceremony seating in rows (optional). */
        ceremony: z.number().int().positive().optional(),
      }),
      /** Floor area in square feet. */
      area: z.number().int().positive(),
      /** Ceiling height or other headline dimension, e.g. "32 ft coffered ceiling". */
      ceiling: text.optional(),
      /** Bullet list of features. */
      features: z.array(text).default([]),
      /** Short tags such as "Receptions" or "Rehearsal dinners". */
      bestFor: z.array(text).default([]),
      /** What happens if it rains (outdoor spaces). */
      weatherPlan: text.optional(),
      /** Optional photo. Without one, the `vignette` illustration is drawn. */
      photo: image().optional(),
      photoAlt: z.string().optional(),
      vignette: vignette.default('chandelier'),
      /** The generated floor plan — see CUSTOMIZING.md → "Floor plans". */
      plan: z.object({
        width: z.number().positive(),
        depth: z.number().positive(),
        shape: z.enum(planShapes).default('hall'),
        layout: z.enum(planLayouts).default('banquet'),
        tables: z.number().int().nonnegative().default(0),
        seatsPerTable: z.number().int().positive().default(10),
        seats: z.number().int().nonnegative().default(0),
        stage: side.optional(),
        altar: side.optional(),
        bar: side.optional(),
        fireplace: side.optional(),
        danceFloor: z.boolean().default(false),
        fountain: z.boolean().default(false),
        piano: z.boolean().default(false),
        columns: z.boolean().default(false),
        entrances: z.array(side).default(['bottom']),
        windows: z.array(side).default([]),
      }),
      faqs: z.array(faq).default([]),
    }),
});

/** Event types: weddings, corporate & galas, celebrations. */
const events = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/events' }),
  schema: ({ image }) =>
    z.object({
      title: text,
      /** Short label for navigation and cards, e.g. "Weddings". */
      label: text,
      summary: text,
      order: z.number().default(100),
      /** Small capitals above the title. */
      kicker: text,
      /** Ornament shown on cards. */
      emblem: z.enum(['rings', 'tower', 'coupe']).default('rings'),
      vignette: vignette.default('rings'),
      photo: image().optional(),
      photoAlt: z.string().optional(),
      /** Three to six short selling points. */
      highlights: z.array(z.object({ title: text, text: text })).default([]),
      /** "The shape of the day" — a sample running order. */
      timeline: z.array(z.object({ time: z.string(), title: text, text: text })).default([]),
      /** Spaces recommended for this kind of event. */
      spaces: z.array(reference('spaces')).default([]),
      /** Other occasions you host under this heading. */
      occasions: z.array(text).default([]),
      faqs: z.array(faq).default([]),
    }),
});

/** Seasons used by the rate card (e.g. Peak, Shoulder, Winter). */
const seasons = defineCollection({
  loader: file('./src/content/seasons.yaml'),
  schema: z.object({
    name: text,
    /** e.g. "May–October". */
    months: text,
    order: z.number().default(100),
    note: text.optional(),
  }),
});

/** Rows of the package comparison table. */
const inclusions = defineCollection({
  loader: file('./src/content/inclusions.yaml'),
  schema: z.object({
    label: text,
    /** Optional explanation shown under the label. */
    detail: text.optional(),
    order: z.number().default(100),
  }),
});

const dayRates = z.object({
  friday: z.number().nonnegative(),
  saturday: z.number().nonnegative(),
  sunday: z.number().nonnegative(),
});

/** Venue packages with seasonal day rates, minimums and inclusions. */
const packages = defineCollection({
  loader: file('./src/content/packages.yaml'),
  schema: z.object({
    name: text,
    tagline: text,
    order: z.number().default(100),
    /** Highlights the package as the most popular. */
    featured: z.boolean().default(false),
    /** Event types this package suits. */
    events: z.array(reference('events')).default([]),
    /** Spaces included. */
    spaces: z.array(reference('spaces')).default([]),
    guests: z.object({ min: z.number().int().nonnegative(), max: z.number().int().positive() }),
    /** Hours of exclusive use, e.g. 10. */
    hours: z.number().positive(),
    /** Venue fee by season id (from seasons.yaml) and day of the week. */
    rates: z.record(z.string(), dayRates),
    /** Food & beverage minimum spend by season id and day. */
    minimums: z.record(z.string(), dayRates),
    /** Comparison table: inclusion id → true (included), false, or a short value such as "4 hours". */
    includes: z.record(z.string(), z.union([z.boolean(), z.string()])),
  }),
});

/** Preferred vendors, grouped by category on the Vendors page. */
const vendors = defineCollection({
  loader: file('./src/content/vendors.yaml'),
  schema: z.object({
    name: text,
    category: z.enum([
      'Catering',
      'Florists',
      'Photography',
      'Film',
      'Music & entertainment',
      'Planning & design',
      'Cakes & sweets',
      'Hair & makeup',
      'Stationery',
      'Rentals & lighting',
      'Transport',
    ]),
    description: text,
    /** Town or area. */
    based: text,
    website: z.url().optional(),
    phone: z.string().optional(),
    email: z.email().optional(),
    /** e.g. "Exclusive caterer" or "Resident band". */
    badge: text.optional(),
    order: z.number().default(100),
  }),
});

/** Real weddings and events. */
const journal = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/journal' }),
  schema: ({ image }) =>
    z.object({
      title: text,
      description: text,
      /** Publication date. */
      date: z.coerce.date(),
      /** The day of the event itself (optional). */
      eventDate: z.coerce.date().optional(),
      /** "Celeste & Marcus" or "The Halvorsen Foundation Gala". */
      hosts: text,
      event: reference('events'),
      spaces: z.array(reference('spaces')).default([]),
      guests: z.number().int().positive().optional(),
      /** Vendor credits — ids from vendors.yaml. */
      vendors: z.array(reference('vendors')).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      vignette: vignette.default('champagne'),
      tags: z.array(z.string()).default([]),
      featured: z.boolean().default(false),
      /** Drafts are visible in `astro dev` but excluded from production builds. */
      draft: z.boolean().default(false),
    }),
});

/** Gallery: illustrated vignettes now, your photographs later. */
const gallery = defineCollection({
  loader: file('./src/content/gallery.yaml'),
  schema: ({ image }) =>
    z.object({
      title: text,
      caption: text,
      vignette: vignette,
      /** A photo replaces the illustration. Paths are relative to this file. */
      photo: image().optional(),
      photoAlt: z.string().optional(),
      space: reference('spaces').optional(),
      order: z.number().default(100),
    }),
});

const faqs = defineCollection({
  loader: file('./src/content/faqs.yaml'),
  schema: z.object({
    question: text,
    answer: text,
    category: z.enum(['Booking & deposits', 'Your day', 'Food & drink', 'Guests & accessibility', 'Suppliers & styling']),
    order: z.number().default(100),
    /** Shown on the home page. */
    featured: z.boolean().default(false),
  }),
});

/** Hotels and inns near the venue (Visit page). */
const accommodation = defineCollection({
  loader: file('./src/content/accommodation.yaml'),
  schema: z.object({
    name: text,
    kind: z.enum(['Hotel', 'Inn', 'Bed & breakfast', 'Cottages']),
    description: text,
    /** Miles from the venue. */
    miles: z.number().nonnegative(),
    /** Minutes by car. */
    minutes: z.number().int().nonnegative(),
    rooms: z.number().int().positive().optional(),
    /** Discounted room block for your guests. */
    roomBlock: z.boolean().default(false),
    /** Runs the guest shuttle. */
    shuttle: z.boolean().default(false),
    website: z.url().optional(),
    phone: z.string().optional(),
    order: z.number().default(100),
  }),
});

const testimonials = defineCollection({
  loader: file('./src/content/testimonials.yaml'),
  schema: z.object({
    quote: text,
    /** Who said it, e.g. "Celeste & Marcus". */
    attribution: text,
    /** e.g. "Wedding in the Grand Ballroom, June 2026". */
    context: text,
  }),
});

/** The events team (The Estate page). */
const team = defineCollection({
  loader: file('./src/content/team.yaml'),
  schema: z.object({
    name: z.string(),
    role: text,
    bio: text,
    order: z.number().default(100),
  }),
});

/** Free-form pages such as the privacy policy and accessibility statement. */
const pages = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/pages' }),
  schema: z.object({
    title: text,
    description: text,
    updated: z.coerce.date().optional(),
    /** Shows a "sample text — please review" notice. */
    sample: z.boolean().default(true),
  }),
});

export const collections = {
  spaces,
  events,
  seasons,
  inclusions,
  packages,
  vendors,
  journal,
  gallery,
  faqs,
  accommodation,
  testimonials,
  team,
  pages,
};
