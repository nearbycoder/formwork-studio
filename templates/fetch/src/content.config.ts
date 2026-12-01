/**
 * Content collections.
 *
 * Each folder or data file in src/content/ is a collection with typed fields.
 * The schemas below validate every entry at build time, so a typo in a price,
 * an opening time or a reference to a missing team member fails loudly instead
 * of shipping a broken page. See CUSTOMIZING.md → "Editing content".
 */
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { breeds, brights, coats, moods, props, speciesList, tileShapes } from './lib/pets';
import { speciesTags } from './lib/species';

const faq = z.object({ q: z.string(), a: z.string() });
const fill = z.enum([...coats, ...brights]);

/**
 * Generated illustration settings — every field is optional except `species`.
 * See CUSTOMIZING.md → "The illustrated animals" for the full list of options.
 */
const art = z.object({
  species: z.enum(speciesList),
  breed: z.enum(breeds).optional(),
  coat: fill.optional(),
  accent: fill.optional(),
  muzzle: fill.optional(),
  mood: z.enum(moods).optional(),
  prop: z.enum(props).optional(),
  collar: z.enum(brights).optional(),
  markings: z.boolean().optional(),
  /** Colour of the sticker shape behind the animal. */
  tile: z.enum(brights).optional(),
  shape: z.enum(tileShapes).optional(),
});

/** "08:00-18:00" (24-hour clock) or "closed". */
const dayHours = z.union([z.literal('closed'), z.string().regex(/^\d{2}:\d{2}-\d{2}:\d{2}$/, 'Use "HH:MM-HH:MM" or "closed"')]);

const services = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/services' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** One or two sentences for cards and meta descriptions. */
      summary: z.string(),
      /** Display order (lowest first). */
      order: z.number().default(100),
      /** Which animals this service is for — drives the filter on /services/. */
      species: z.array(z.enum(speciesTags)).min(1),
      /** Featured services appear on the home page. */
      featured: z.boolean().default(false),
      /** Price list rows. The lowest amount becomes the "from" price on cards. */
      prices: z
        .array(
          z.object({
            label: z.string(),
            amount: z.number().nonnegative(),
            /** e.g. "per night", "per vaccine" */
            unit: z.string().optional(),
            note: z.string().optional(),
          }),
        )
        .min(1),
      /** Typical appointment length, e.g. "30 minutes". */
      duration: z.string(),
      /** Checklist of what the service includes. */
      includes: z.array(z.string()).default([]),
      steps: z.array(z.object({ title: z.string(), text: z.string() })).default([]),
      faqs: z.array(faq).default([]),
      /** Show the emergency partner panel on this page. */
      urgent: z.boolean().default(false),
      art,
      /** Optional photo. Without one, the generated illustration is used. */
      image: image().optional(),
      imageAlt: z.string().optional(),
    }),
});

const locations = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/locations' }),
  schema: ({ image }) =>
    z.object({
      /** Short name, e.g. "Sunnyside Clinic". */
      name: z.string(),
      /** e.g. "Animal hospital" or "Grooming studio & boarding lodge". */
      kind: z.string(),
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
      /** Services offered at this location. */
      services: z.array(reference('services')).default([]),
      parking: z.array(z.string()).default([]),
      transit: z.array(z.string()).default([]),
      accessibility: z.array(z.string()).default([]),
      amenities: z.array(z.string()).default([]),
      /** Location-specific booking link (falls back to site.booking.url). */
      bookingUrl: z.url().optional(),
      /** Colour of the location's illustrated map. */
      tile: z.enum(brights).default('sky'),
      photo: image().optional(),
      photoAlt: z.string().optional(),
    }),
});

const pet = z.object({
  name: z.string(),
  /** e.g. "Beagle, 9" or "Russian tortoise, about 40". */
  kind: z.string(),
  note: z.string().optional(),
  art,
});

const team = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/team' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      /** Post-nominal letters, e.g. "DVM" or "RVT". */
      credentials: z.string().optional(),
      role: z.string(),
      group: z.enum(['vets', 'nurses', 'grooming', 'care-team']),
      order: z.number().default(100),
      summary: z.string(),
      pronouns: z.string().optional(),
      languages: z.array(z.string()).default(['English']),
      /** Animals this person especially loves to see. */
      species: z.array(z.enum(speciesTags)).default([]),
      interests: z.array(z.string()).default([]),
      locations: z.array(reference('locations')).min(1),
      services: z.array(reference('services')).default([]),
      education: z.array(z.object({ degree: z.string(), school: z.string(), year: z.number().int().optional() })).default([]),
      memberships: z.array(z.string()).default([]),
      /** A fun line for the profile, e.g. "Favourite patient: any rabbit with opinions". */
      fact: z.string().optional(),
      /** Their own animals — shown on the profile, and the first one is drawn on cards without a photo. */
      pets: z.array(pet).default([]),
      /** Optional portrait. Without one, the person's first pet is drawn instead. */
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
      author: reference('team'),
      /** Veterinarian who reviewed the article (optional). */
      reviewer: reference('team').optional(),
      category: z.enum(['Dogs', 'Cats', 'Small pets', 'Exotics', 'Nutrition', 'Dental', 'Seasonal', 'Puppies & kittens']),
      species: z.array(z.enum(speciesTags)).default([]),
      service: reference('services').optional(),
      tags: z.array(z.string()).default([]),
      art,
      /** Optional cover photo. Without one, the generated illustration is drawn. */
      cover: image().optional(),
      coverAlt: z.string().optional(),
      featured: z.boolean().default(false),
      /** Drafts are visible in `astro dev` but excluded from production builds. */
      draft: z.boolean().default(false),
    }),
});

/** Preventive-care wellness plans. */
const plans = defineCollection({
  loader: file('./src/content/plans.yaml'),
  schema: z.object({
    name: z.string(),
    audience: z.string(),
    /** One price per animal type, e.g. Dog $36 / Cat $31 a month. */
    prices: z.array(z.object({ label: z.string(), monthly: z.number().nonnegative() })).min(1),
    includes: z.array(z.string()),
    /** Member discount line, e.g. "10% off dental cleanings". */
    perks: z.array(z.string()).default([]),
    /** e.g. "Worth $640 if paid visit by visit". */
    value: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(100),
    art,
  }),
});

const reviews = defineCollection({
  loader: file('./src/content/reviews.yaml'),
  schema: z.object({
    quote: z.string(),
    /** First name and initial only. */
    name: z.string(),
    /** The pet, e.g. "Pickles, beagle". */
    pet: z.string(),
    species: z.enum(speciesList),
    rating: z.number().int().min(1).max(5).default(5),
    service: reference('services').optional(),
    location: reference('locations').optional(),
    /** Label the review as sample content (remove once you use real reviews). */
    sample: z.boolean().default(false),
    featured: z.boolean().default(false),
    order: z.number().default(100),
  }),
});

const faqs = defineCollection({
  loader: file('./src/content/faqs.yaml'),
  schema: z.object({
    q: z.string(),
    a: z.string(),
    category: z.enum(['general', 'new-clients', 'appointments', 'costs', 'emergencies', 'grooming-boarding']),
    order: z.number().default(100),
  }),
});

/** Downloadable forms (files live in public/forms/). */
const forms = defineCollection({
  loader: file('./src/content/forms.yaml'),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    /** Path inside public/, e.g. "/forms/new-client-registration.pdf". */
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

export const collections = { services, locations, team, journal, plans, reviews, faqs, forms, pages };
