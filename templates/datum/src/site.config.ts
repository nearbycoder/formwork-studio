/**
 * Datum — site configuration.
 *
 * Everything that identifies the studio lives here: name, address, contact
 * details, navigation, the enquiry form options and the colour preset.
 * Projects, journal posts, the team, services and awards live in `src/content/`.
 *
 * See CUSTOMIZING.md for a walkthrough.
 */

export type ThemePreset = 'concrete' | 'cyanotype' | 'terracotta';
export type ThemeMode = 'system' | 'light' | 'dark';

export interface NavItem {
  label: string;
  href: string;
}

export const site = {
  /** Short name used in the header, page titles and the footer wordmark. */
  name: 'Holm Ibarra',
  /** Full legal name, used in the footer, JSON-LD and legal pages. */
  legalName: 'Holm Ibarra Architects LLC',
  /** Two or three letters used in drawing-sheet codes (e.g. "HI-027"). */
  initials: 'HI',
  /** One-line positioning statement. */
  tagline: 'Architecture and interiors, drawn with patience.',
  /** Default meta description (each page can override it). */
  description:
    'Holm Ibarra is an architecture and interiors studio in Portland, Oregon, designing quiet, durable buildings and rooms for cultural, residential, workplace and hospitality clients.',
  /** Year the studio was founded. */
  founded: 2011,
  /** Language and locale for <html lang> and Open Graph. */
  lang: 'en',
  locale: 'en_US',

  contact: {
    phone: '+1 (503) 555-0147',
    phoneHref: '+15035550147',
    email: 'studio@holmibarra.example',
    /** Where new-project enquiries go (shown on the contact page). */
    newWork: 'newwork@holmibarra.example',
    hours: 'Monday–Friday, 9:00–17:30',
  },

  /** The studio's address — used on the contact page, in the footer and in JSON-LD. */
  address: {
    building: 'The Ropewalk, Studio 4',
    street: '1120 Cordage Street',
    locality: 'Portland',
    region: 'OR',
    postalCode: '97209',
    country: 'US',
    /** A map link (any provider). */
    mapUrl: 'https://www.openstreetmap.org/search?query=Portland%2C%20Oregon',
    /** Shown as a caption — purely decorative. */
    coordinates: '45.52° N — 122.68° W',
  },

  /** Figures shown on the home and studio pages. */
  stats: [
    { value: '15', label: 'Years in practice' },
    { value: '14', label: 'Architects and designers' },
    { value: '62', label: 'Completed projects' },
    { value: '11', label: 'Design awards' },
  ],

  /** The primary call to action, used in the header, CTAs and footer. */
  cta: {
    label: 'Start a project',
    href: '/contact/',
  },

  nav: [
    { label: 'Projects', href: '/projects/' },
    { label: 'Studio', href: '/studio/' },
    { label: 'Journal', href: '/journal/' },
    { label: 'Contact', href: '/contact/' },
  ] satisfies NavItem[],

  footerLinks: [
    { label: 'Privacy', href: '/legal/privacy/' },
    { label: 'Journal feed (RSS)', href: '/rss.xml' },
  ] satisfies NavItem[],

  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  ] satisfies NavItem[],

  /**
   * Enquiry form delivery. Static hosts cannot process forms, so point this at a
   * form backend (Formspree, Basin, Getform, your own endpoint…) or use Netlify Forms.
   * Leave `endpoint` empty and `netlify` false to show a "demo mode" notice instead.
   */
  forms: {
    endpoint: '',
    /** Netlify Forms: set to true and leave endpoint empty. */
    netlify: false,
  },

  /** Options offered in the new-project enquiry form. */
  enquiry: {
    projectTypes: ['New building', 'Extension or renovation', 'Interior', 'Feasibility study', 'Competition or masterplan', 'Something else'],
    budgets: ['Under $250k', '$250k – $750k', '$750k – $2m', '$2m – $5m', 'Over $5m', 'Not sure yet'],
    timelines: ['As soon as possible', 'Within 6 months', '6–12 months', 'More than a year away', 'Just exploring'],
    notice:
      'We read every enquiry ourselves and reply within three working days. Please don’t send drawings or confidential documents yet — we’ll ask for them if we can help.',
  },

  theme: {
    /** Colour preset: 'concrete' (default), 'cyanotype' or 'terracotta'. Edit tokens in src/styles/tokens.css. */
    preset: 'concrete' as ThemePreset,
    /** Initial colour mode before the visitor chooses: 'system', 'light' or 'dark'. */
    defaultMode: 'system' as ThemeMode,
  },
} as const;

export type SiteConfig = typeof site;
