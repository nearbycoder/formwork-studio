/**
 * Mise — site configuration.
 *
 * Almost everything that identifies the restaurant lives here: name, address,
 * opening hours, reservation and gift-card links, navigation, dietary labels and
 * the colour preset. Menus, events, the team, journal posts, press quotes, FAQs
 * and private-dining spaces live in `src/content/`.
 *
 * See CUSTOMIZING.md for a walkthrough.
 */

export type ThemePreset = 'pink-cobalt' | 'green-orange' | 'yellow-violet';
export type ThemeMode = 'system' | 'light' | 'dark';
export type Weekday = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

export interface NavItem {
  label: string;
  href: string;
}

export interface Service {
  /** Days this service runs. */
  days: Weekday[];
  /** 24-hour clock, local time. Use a time after midnight (e.g. '00:30') for late closes. */
  opens: string;
  closes: string;
  /** Shown in the hours table, e.g. "Dinner" or "Brunch". */
  label: string;
}

export const site = {
  /** Short name used in the header, page titles and social cards. */
  name: 'Pip & Brine',
  /** Full business name, used in the footer, JSON-LD and policies. */
  legalName: 'Pip & Brine Kitchen LLC',
  /** One-line positioning statement. */
  tagline: 'Small plates, natural wine & oysters on Cannery Street.',
  /** Default meta description (each page can override it). */
  description:
    'Pip & Brine is a neighbourhood restaurant and natural-wine bar in Larkport’s Cannery district — seasonal small plates, oysters, sourdough and a short, lively list of low-intervention wine.',
  /** Year you opened (footer, story page and JSON-LD). */
  founded: 2019,
  /** Language and locale for <html lang>, dates, prices and Open Graph. */
  lang: 'en',
  locale: 'en_US',
  currency: 'USD',
  /** Time zone for event dates (IANA name). */
  timezone: 'America/New_York',

  contact: {
    phone: '(207) 555-0148',
    phoneHref: '+12075550148',
    email: 'hello@pipandbrine.example',
    /** Private dining and events enquiries. */
    eventsEmail: 'events@pipandbrine.example',
  },

  address: {
    street: '61 Cannery Street',
    locality: 'Larkport',
    region: 'ME',
    postalCode: '04112',
    country: 'US',
    /** Neighbourhood name used in copy and on the map. */
    neighbourhood: 'Cannery district',
    /** Any map link — OpenStreetMap, Google Maps, Apple Maps… */
    mapUrl: 'https://maps.example/?q=61+Cannery+Street+Larkport',
    /** Optional coordinates for search engines (leave as null to omit). */
    geo: null as null | { latitude: number; longitude: number },
  },

  /**
   * Opening hours, one entry per service. The hours table, the footer and the
   * structured data (openingHoursSpecification) are all built from this list.
   */
  services: [
    { label: 'Dinner', days: ['Tuesday', 'Wednesday', 'Thursday'], opens: '17:00', closes: '22:00' },
    { label: 'Dinner', days: ['Friday', 'Saturday'], opens: '17:00', closes: '23:00' },
    { label: 'Dinner', days: ['Sunday'], opens: '17:00', closes: '21:00' },
    { label: 'Brunch', days: ['Saturday', 'Sunday'], opens: '10:00', closes: '14:30' },
  ] satisfies Service[],
  /** A short line under the hours table. */
  hoursNote: 'The bar pours until midnight on Fridays and Saturdays. Closed Mondays.',
  /** Shown in the header strip and footer. */
  hoursSummary: 'Dinner Tue–Sun from 5pm · Brunch Sat & Sun',

  /**
   * Reservations — the primary call to action on every page.
   * Point `url` at your booking page on Resy, OpenTable, Tock, SevenRooms…
   */
  reservations: {
    url: 'https://reserve.example/pip-and-brine',
    label: 'Book a table',
    shortLabel: 'Book',
    /** Shown beside booking buttons and on the visit page. */
    note: 'Tables for up to six release 30 days ahead at 10am. The bar and counter are kept for walk-ins every night.',
    /** Larger groups are sent to the private dining page. */
    maxPartySize: 6,
  },

  /** Gift cards sold through your POS or gift-card provider (Square, Toast…). Leave `url` empty to hide. */
  giftCards: {
    url: 'https://gift.example/pip-and-brine',
    label: 'Buy a gift card',
    note: 'Digital gift cards from $25, delivered by email in minutes. Good for dinner, brunch, bottles to take home and supper-club tickets.',
  },

  /** Price range for search engines: $, $$, $$$ or $$$$. */
  priceRange: '$$',
  /** Cuisine types for search engines. */
  cuisine: ['Seasonal small plates', 'Seafood', 'Natural wine bar'],

  nav: [
    { label: 'Menus', href: '/menus/' },
    { label: 'Events', href: '/events/' },
    { label: 'Private dining', href: '/private-dining/' },
    { label: 'Our story', href: '/story/' },
    { label: 'Journal', href: '/journal/' },
    { label: 'Visit', href: '/visit/' },
  ] satisfies NavItem[],

  footerLinks: [
    { label: 'Questions & answers', href: '/faq/' },
    { label: 'Privacy policy', href: '/legal/privacy/' },
    { label: 'Accessibility', href: '/legal/accessibility/' },
    { label: 'Journal feed (RSS)', href: '/rss.xml' },
  ] satisfies NavItem[],

  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'Bluesky', href: 'https://bsky.app/' },
  ] satisfies NavItem[],

  /**
   * Dietary labels used on menus. Each menu item lists its tags by key
   * (e.g. `tags: [v, gf]`). Add your own — the menu schema accepts any key here.
   * `diet` maps a label to schema.org's suitableForDiet for search engines.
   */
  dietary: {
    v: { abbr: 'V', label: 'Vegetarian', diet: 'https://schema.org/VegetarianDiet' },
    vg: { abbr: 'VG', label: 'Vegan', diet: 'https://schema.org/VeganDiet' },
    gf: { abbr: 'GF', label: 'Gluten-free', diet: 'https://schema.org/GlutenFreeDiet' },
    n: { abbr: 'N', label: 'Contains nuts', diet: '' },
  },

  /** Printed under every menu. Have your kitchen confirm this wording. */
  allergenNotice:
    'Our kitchen handles gluten, tree nuts, peanuts, dairy, eggs, fish, shellfish, sesame and soy. Dishes marked GF are made without gluten-containing ingredients but share surfaces and a fryer. Please tell your server about any allergy before you order — we keep a full allergen list for every dish.',
  /** Printed under every menu, after the allergen notice. */
  menuFootnote: 'Prices in US dollars. Menus change with the seasons and the boats — this is a sample.',

  /**
   * Private dining & events enquiry form delivery. Static hosts cannot process
   * forms, so point this at a form backend (Formspree, Basin, Getform, Netlify
   * Forms, your own endpoint…). Leave `endpoint` empty to show a "demo mode"
   * notice instead of submitting.
   */
  forms: {
    endpoint: '',
    /** Netlify Forms: set to true and leave endpoint empty. */
    netlify: false,
    /** Shown after a successful enquiry. */
    success: 'Thank you — Sam from our events team will reply within one working day.',
  },

  /**
   * While true, the privacy and accessibility pages show a "sample text" note.
   * Set to false once your own wording has been reviewed.
   */
  showSampleNotices: true,

  theme: {
    /** Colour preset: 'pink-cobalt' (default), 'green-orange' or 'yellow-violet'. Edit inks in src/styles/tokens.css. */
    preset: 'pink-cobalt' as ThemePreset,
    /** Initial colour mode before the visitor chooses: 'system', 'light' or 'dark' ("late service"). */
    defaultMode: 'system' as ThemeMode,
  },
} as const;

export type SiteConfig = typeof site;
export type DietaryKey = keyof typeof site.dietary;
