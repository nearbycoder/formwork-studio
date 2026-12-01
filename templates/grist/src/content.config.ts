/**
 * Content collections.
 *
 * Each folder in src/content/ is a collection of Markdown (or MDX) files with
 * typed frontmatter; the tap list, events spaces, tours, stockists, FAQs,
 * people and process steps are YAML lists. The schemas below validate every
 * entry at build time, so a typo in an ABV or a reference to a missing drink
 * fails loudly instead of shipping a broken page.
 * See CUSTOMIZING.md → "Editing content".
 */
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { motifs } from './lib/art/registry';
import { labelShapes, labelStocks, labelAccents } from './lib/art/label';

const motif = z.enum(motifs);
export const drinkTypes = ['beer', 'cider', 'wine', 'spirit'] as const;

/** Beers, ciders, wines and spirits — one Markdown file each. */
const drinks = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/drinks' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      type: z.enum(drinkTypes),
      /** The style as you'd print it, e.g. "West Coast IPA". */
      style: z.string(),
      /** A broader family for the style filter, e.g. "IPA & pale ale". Defaults to the style. */
      family: z.string().optional(),
      /** Alcohol by volume, in percent. */
      abv: z.number().min(0).max(96),
      /** International Bitterness Units (beer only). */
      ibu: z.number().int().nonnegative().optional(),
      /** Age statement for spirits, e.g. "4 years". */
      age: z.string().optional(),
      availability: z.enum(['year-round', 'seasonal', 'limited']),
      /** When a seasonal or limited release appears, e.g. "Spring" or "Each October". */
      season: z.string().optional(),
      /** One or two sentences for cards, the tap list and meta descriptions. */
      summary: z.string(),
      tasting: z.object({
        nose: z.string(),
        palate: z.string(),
        finish: z.string(),
      }),
      /** Food it loves. */
      pairing: z.array(z.string()).default([]),
      awards: z
        .array(
          z.object({
            year: z.number().int(),
            title: z.string(),
            medal: z.enum(['gold', 'silver', 'bronze', 'honour']).default('gold'),
          }),
        )
        .default([]),
      /** How it's sold. */
      formats: z.array(z.enum(['draught', 'cans', 'bottles', 'growlers'])).default(['draught']),
      /** Pack sizes, e.g. ["16 oz cans, 4-pack", "750 ml bottle"]. */
      sizes: z.array(z.string()).default([]),
      /** Bottle-shop price (adds a Product offer in structured data). */
      price: z.object({ amount: z.number().positive(), unit: z.string() }).optional(),
      /** Year first brewed or distilled. */
      since: z.number().int().optional(),
      /** The generated label. */
      label: z.object({
        motif,
        shape: z.enum(labelShapes).default('notched'),
        stock: z.enum(labelStocks).default('cream'),
        accent: z.enum(labelAccents).default('green'),
        /** Word(s) on the ribbon; defaults to the drink's name. */
        title: z.string().optional(),
        /** Line under the ribbon; defaults to the style. */
        subtitle: z.string().optional(),
        /** Batch or series number printed on the label. */
        number: z.number().int().nonnegative().optional(),
      }),
      /** Optional photograph (bottle shot, pour). Shown beside the label. */
      photo: image().optional(),
      photoAlt: z.string().optional(),
      /** Featured drinks appear on the home page. */
      featured: z.boolean().default(false),
      /** Display order (lowest first). */
      order: z.number().default(100),
    }),
});

/** The tap list — edit this one file whenever a keg changes. */
const tapList = defineCollection({
  loader: file('./src/content/tap-list.yaml'),
  schema: z
    .object({
      /** Tap number as shown on the board. */
      tap: z.number().int().positive(),
      /** One of your drinks (file name in src/content/drinks/)… */
      drink: reference('drinks').optional(),
      /** …or a guest pour. */
      guest: z
        .object({
          name: z.string(),
          maker: z.string(),
          style: z.string(),
          abv: z.number(),
          type: z.enum(drinkTypes).default('beer'),
        })
        .optional(),
      /** Pour sizes and prices. Leave out to use `defaultPours` from the top of the board. */
      pours: z.array(z.object({ size: z.string(), price: z.number().nonnegative() })).optional(),
      /** Date the keg went on. The newest taps get a "Fresh" mark. */
      tapped: z.coerce.date(),
      status: z.enum(['pouring', 'last-call']).default('pouring'),
      note: z.string().optional(),
    })
    .refine((t) => Boolean(t.drink) !== Boolean(t.guest), { message: 'Each tap needs either `drink` or `guest` (not both).' }),
});

const events = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/events' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      /** Start, with your UTC offset, e.g. 2027-01-16T18:00:00-05:00. */
      start: z.coerce.date(),
      end: z.coerce.date().optional(),
      category: z.enum(['Release', 'Music', 'Food', 'Tour', 'Community', 'Class', 'Market']),
      /** Where on site (or elsewhere). */
      location: z.string().default('The Taproom'),
      /** Ticket price in whole currency units; 0 = free. */
      price: z.number().nonnegative().default(0),
      priceNote: z.string().optional(),
      ticketUrl: z.url().optional(),
      ages: z.string().default('21+ with valid ID'),
      /** Drinks pouring at the event. */
      drinks: z.array(reference('drinks')).default([]),
      motif: motif.default('glass'),
      image: image().optional(),
      imageAlt: z.string().optional(),
      featured: z.boolean().default(false),
    }),
});

const stockists = defineCollection({
  loader: file('./src/content/stockists.yaml'),
  schema: z.object({
    name: z.string(),
    kind: z.enum(['Our shop', 'Bottle shop', 'Grocer', 'Bar', 'Restaurant', 'Online']),
    town: z.string(),
    region: z.string(),
    street: z.string().optional(),
    url: z.url().optional(),
    phone: z.string().optional(),
    carries: z.array(z.enum(drinkTypes)).default(['beer']),
    note: z.string().optional(),
  }),
});

const team = defineCollection({
  loader: file('./src/content/team.yaml'),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      role: z.string(),
      since: z.number().int().optional(),
      bio: z.string(),
      /** Engraving used as a badge when there's no photo. */
      emblem: motif.default('barley'),
      photo: image().optional(),
      photoAlt: z.string().optional(),
      order: z.number().default(100),
    }),
});

/** The illustrated "grain to glass" steps on the story page. */
const process = defineCollection({
  loader: file('./src/content/process.yaml'),
  schema: z.object({
    line: z.enum(['brewing', 'distilling', 'cider']),
    order: z.number(),
    title: z.string(),
    text: z.string(),
    /** A short technical note, e.g. "152 °F · 60 minutes". */
    detail: z.string().optional(),
    motif,
  }),
});

const faqs = defineCollection({
  loader: file('./src/content/faqs.yaml'),
  schema: z.object({
    category: z.enum(['Visiting', 'Accessibility', 'Tours & events', 'Drinks & shop']),
    question: z.string(),
    answer: z.string(),
    order: z.number().default(100),
  }),
});

const tours = defineCollection({
  loader: file('./src/content/tours.yaml'),
  schema: z.object({
    name: z.string(),
    summary: z.string(),
    /** Minutes. */
    duration: z.number().int().positive(),
    price: z.number().nonnegative(),
    schedule: z.string(),
    includes: z.array(z.string()).default([]),
    ages: z.string(),
    motif,
    /** Overrides `booking.url` from site.config.ts. */
    bookingUrl: z.url().optional(),
    order: z.number().default(100),
  }),
});

const spaces = defineCollection({
  loader: file('./src/content/spaces.yaml'),
  schema: z.object({
    name: z.string(),
    summary: z.string(),
    seated: z.number().int().positive(),
    standing: z.number().int().positive(),
    features: z.array(z.string()).default([]),
    motif,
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
      category: z.enum(['Brewhouse', 'Distillery', 'Cider house', 'Taproom', 'Field notes']),
      tags: z.array(z.string()).default([]),
      /** Optional photograph; without one, an engraved cover is drawn from `motif`. */
      cover: image().optional(),
      coverAlt: z.string().optional(),
      motif: motif.default('barley'),
      featured: z.boolean().default(false),
      /** Drafts are visible in `astro dev` but excluded from production builds. */
      draft: z.boolean().default(false),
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

export const collections = { drinks, tapList, events, stockists, team, process, faqs, tours, spaces, journal, pages };
