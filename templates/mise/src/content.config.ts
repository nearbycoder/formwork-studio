/**
 * Content collections.
 *
 * Each folder (or YAML file) in src/content/ is a collection with typed fields.
 * The schemas below validate every file at build time, so a typo in a price, a
 * dietary tag that doesn't exist or an event without a date fails loudly
 * instead of shipping a broken page. See CUSTOMIZING.md → "Editing content".
 */
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { site, type DietaryKey } from './site.config';
import { motifs } from './lib/art';
import { smartQuotes } from './lib/text';

/** Plain text with typographic quotes ("don't" → “don’t”). */
const text = () => z.string().transform(smartQuotes);

/** Dietary labels come from site.config.ts → dietary, so you can add your own. */
const dietaryKeys = Object.keys(site.dietary) as [DietaryKey, ...DietaryKey[]];
const tag = z.enum(dietaryKeys);

/** A price: a number (14, 3.5) or text such as "MP" or "18 / 34". */
const price = z.union([z.number().nonnegative(), z.string()]);

const menuItem = z.object({
  name: text(),
  description: text().optional(),
  /** Single price. */
  price: price.optional(),
  /** Several prices keyed by column, e.g. { Glass: 14, Bottle: 58 } or { Each: 3.5, Dozen: 36 }. */
  prices: z.record(z.string(), price).optional(),
  /** Dietary tags, e.g. [v, gf]. */
  tags: z.array(tag).default([]),
  /** Wine & drinks: producer or brand. */
  producer: text().optional(),
  /** Wine & drinks: region, country or style line. */
  origin: text().optional(),
  vintage: z.union([z.number().int(), z.string()]).optional(),
  grapes: text().optional(),
  /** A small extra line, e.g. "Add a dozen oysters +36". */
  note: text().optional(),
  /** Marks the dish with a "house favourite" stamp. */
  favourite: z.boolean().default(false),
});

const menus = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml}', base: './src/content/menus' }),
  schema: z.object({
    title: text(),
    /** One sentence for cards and search results. */
    summary: text(),
    /** When it's served, e.g. "Tue–Sun · 5pm until late". */
    served: text(),
    /** Position in lists (lowest first). */
    order: z.number().default(100),
    /** Illustration on cards and the menu page — see src/lib/art.ts. */
    motif: z.enum(motifs),
    /** A short paragraph under the title. */
    intro: text().optional(),
    /** "Menu of" date shown on the page and in print. */
    updated: z.coerce.date().optional(),
    /** Extra small print for this menu (e.g. corkage). */
    footnote: text().optional(),
    sections: z
      .array(
        z.object({
          title: text(),
          note: text().optional(),
          /** Column order for multi-price items, e.g. [Glass, Bottle]. */
          priceLabels: z.array(z.string()).optional(),
          items: z.array(menuItem).min(1),
        }),
      )
      .min(1),
  }),
});

const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Use a 24-hour time such as "18:30"');

const events = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/events' }),
  schema: z
    .object({
      title: text(),
      kind: z.enum(['Supper club', 'Tasting', 'Winemaker dinner', 'Class', 'Special', 'Party', 'Pop-up']),
      summary: text(),
      /** One-off events: the calendar date (YYYY-MM-DD)… */
      date: z.coerce.date().optional(),
      /** …and local start / end times (24-hour clock). */
      start: time.optional(),
      end: time.optional(),
      /** Weekly specials: when they happen, e.g. "Tue–Thu, 5–6pm". */
      recurring: text().optional(),
      /** Ticket price per person (leave out for free or pay-as-you-go events). */
      price: z.number().nonnegative().optional(),
      priceNote: text().optional(),
      seats: z.number().int().positive().optional(),
      /** External ticket link (Tock, Eventbrite…). Without one, guests are sent to reservations or email. */
      ticketUrl: z.url().optional(),
      status: z.enum(['on-sale', 'few-left', 'sold-out', 'cancelled']).default('on-sale'),
      host: reference('team').optional(),
      motif: z.enum(motifs),
      order: z.number().default(100),
      featured: z.boolean().default(false),
      /** Drafts are visible in `astro dev` but excluded from production builds. */
      draft: z.boolean().default(false),
    })
    .refine((d) => d.date || d.recurring, {
      message: 'Give each event either a `date` (one-off) or `recurring` text (a weekly special).',
    }),
});

const team = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/team' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      role: text(),
      order: z.number().default(100),
      pronouns: z.string().optional(),
      /** Optional portrait. Without one, a riso illustration of their `motif` is printed. */
      photo: image().optional(),
      photoAlt: z.string().optional(),
      motif: z.enum(motifs),
      summary: text(),
      /** A one-line answer shown on their card, e.g. a desert-island bottle. */
      favourite: z.object({ q: text(), a: text() }).optional(),
    }),
});

const journal = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/journal' }),
  schema: ({ image }) =>
    z.object({
      title: text(),
      description: text(),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      author: reference('team'),
      tags: z.array(z.string()).default([]),
      /** Cover illustration (used when there's no `cover` photo). */
      motif: z.enum(motifs),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

/** Free-form pages such as the privacy policy and accessibility statement. */
const pages = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/pages' }),
  schema: z.object({
    title: text(),
    description: text(),
    updated: z.coerce.date().optional(),
    /** Shows the "sample text" note while site.showSampleNotices is true. */
    sample: z.boolean().default(true),
  }),
});

const press = defineCollection({
  loader: file('./src/content/press.yaml'),
  schema: z.object({
    quote: text(),
    outlet: z.string(),
    author: z.string().optional(),
    date: z.coerce.date().optional(),
    url: z.url().optional(),
    order: z.number().default(100),
  }),
});

const faqs = defineCollection({
  loader: file('./src/content/faqs.yaml'),
  schema: z.object({
    q: text(),
    a: text(),
    category: z.enum(['Reservations', 'Dietary needs', 'Families', 'Accessibility', 'Wine & drinks', 'Private dining', 'Gift cards']),
    order: z.number().default(100),
    /** Featured questions also appear on the home and visit pages. */
    featured: z.boolean().default(false),
  }),
});

const spaces = defineCollection({
  loader: file('./src/content/spaces.yaml'),
  schema: z.object({
    name: text(),
    summary: text(),
    seated: z.number().int().positive(),
    standing: z.number().int().positive().optional(),
    /** Minimum spend in whole currency units (leave out if none). */
    minimumSpend: z.number().nonnegative().optional(),
    minimumNote: text().optional(),
    features: z.array(text()).default([]),
    motif: z.enum(motifs),
    order: z.number().default(100),
  }),
});

const suppliers = defineCollection({
  loader: file('./src/content/suppliers.yaml'),
  schema: z.object({
    name: z.string(),
    what: text(),
    where: z.string(),
    order: z.number().default(100),
  }),
});

export const collections = { menus, events, team, journal, pages, press, faqs, spaces, suppliers };
