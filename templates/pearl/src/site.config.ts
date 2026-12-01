/**
 * Pearl — site configuration.
 *
 * Almost everything that identifies the clinic lives here: name, contact
 * details, booking link, emergency line, navigation, form settings, compliance
 * copy and the colour preset. Treatments, clinicians, locations, prices, FAQs
 * and articles live in `src/content/`.
 *
 * See CUSTOMIZING.md for a walkthrough.
 */

export type ThemePreset = 'lagoon' | 'orchid' | 'citrus';
export type ThemeMode = 'system' | 'light' | 'dark';

export interface NavItem {
  label: string;
  href: string;
}

export const site = {
  /** Short brand name used in the header, page titles and social cards. */
  name: 'Seaglass',
  /** Full name, used in the footer, JSON-LD and legal pages. */
  legalName: 'Seaglass Dental Studio',
  /** One-line positioning statement. */
  tagline: 'Calm, modern dentistry in two Seattle studios.',
  /** Default meta description (each page can override it). */
  description:
    'Seaglass Dental Studio offers gentle checkups, cosmetic dentistry, clear aligners and implants in two calm Seattle studios — with transparent prices and online booking.',
  /** Year the practice opened. */
  founded: 2016,
  /** Language and locale for <html lang>, Open Graph and number formatting. */
  lang: 'en',
  locale: 'en_US',
  /** ISO 4217 currency code for the price list. */
  currency: 'USD',

  contact: {
    phone: '(206) 555-0100',
    phoneHref: '+12065550100',
    email: 'hello@seaglass.example',
    /** Short summary shown in the footer and on the booking page. */
    hours: 'Open six days a week, with early and late appointments',
  },

  /**
   * Online booking. The primary call to action in the header, footer and
   * across the site links here. Paste the public booking link from your
   * practice-management or scheduling software (see CUSTOMIZING.md → Booking).
   */
  booking: {
    url: 'https://booking.example/seaglass-dental',
    label: 'Book online',
    /** Shorter label for the header on small phones (must be part of `label`). */
    shortLabel: 'Book',
    note: 'Live availability at both studios. Most patients book in under two minutes.',
  },

  /**
   * Emergency strip shown above the header on every page.
   * Set `enabled: false` to hide it.
   */
  emergency: {
    enabled: true,
    label: 'Dental emergency?',
    text: 'We hold same-day appointments Monday to Saturday.',
    phone: '(206) 555-0199',
    phoneHref: '+12065550199',
    /** Safety guidance shown on the emergency treatment page and booking page. Review with your clinical lead. */
    safety:
      'If you have swelling that affects your breathing or swallowing, uncontrolled bleeding, or a head or jaw injury, call 911 or go to the nearest emergency room.',
  },

  nav: [
    { label: 'Treatments', href: '/treatments/' },
    { label: 'Team', href: '/team/' },
    { label: 'Locations', href: '/locations/' },
    { label: 'Pricing', href: '/pricing/' },
    { label: 'New patients', href: '/new-patients/' },
    { label: 'Journal', href: '/journal/' },
  ] satisfies NavItem[],

  /** Second footer column ("Studio"). */
  studioLinks: [
    { label: 'About the studio', href: '/about/' },
    { label: 'Smile gallery', href: '/smile-gallery/' },
    { label: 'Insurance & pricing', href: '/pricing/' },
    { label: 'Questions & answers', href: '/faq/' },
    { label: 'Request an appointment', href: '/book/' },
  ] satisfies NavItem[],

  footerLinks: [
    { label: 'Privacy policy', href: '/legal/privacy/' },
    { label: 'Notice of privacy practices', href: '/legal/notice-of-privacy-practices/' },
    { label: 'Accessibility', href: '/legal/accessibility/' },
    { label: 'Journal feed (RSS)', href: '/rss.xml' },
  ] satisfies NavItem[],

  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'Facebook', href: 'https://www.facebook.com/' },
  ] satisfies NavItem[],

  /**
   * Shown as social proof in the hero and on the booking page.
   * Use your real, current figures — or set `show: false`.
   */
  rating: {
    show: true,
    value: '4.9',
    count: '1,200+',
    source: 'patient reviews',
  },

  /**
   * Appointment-request form delivery. Static hosts cannot process forms, so
   * point this at a form backend (Formspree, Basin, Netlify Forms, your own
   * endpoint...). Leave `endpoint` empty to run the form in demo mode.
   *
   * The form deliberately collects NO health information — see
   * CUSTOMIZING.md → "Forms and patient privacy".
   */
  forms: {
    endpoint: '',
    /** Netlify Forms: set to true and leave endpoint empty. */
    netlify: false,
  },

  /** Options for the appointment-request form. Keep them general — never ask for symptoms or medical history here. */
  appointment: {
    reasons: [
      'New patient checkup & clean',
      'Routine checkup & clean',
      'Cosmetic consultation (whitening, veneers, bonding)',
      'Clear aligners or braces consultation',
      'Implant, crown or bridge consultation',
      "Child's checkup",
      'Something is bothering me',
      'Something else',
    ],
    times: ['Early morning (before 9am)', 'Late morning', 'Afternoon', 'Evening (after 5pm)', 'Saturday'],
  },

  /**
   * Compliance and disclaimer copy. Regulations differ by state and country —
   * have your practice lead or adviser review this text before launch.
   */
  legal: {
    medical:
      'The information on this website is general and educational. It is not a substitute for an examination or personal advice from a dentist.',
    formNotice:
      'Please don’t include symptoms, medical history or insurance numbers in this form. We’ll talk about your health privately when we call to confirm.',
    results: 'Illustrations shown. Individual results vary and depend on a clinical examination.',
    reviews: 'Reviews are shared with patients’ written permission. Individual experiences vary.',
    pricing:
      'Prices are typical self-pay fees in US dollars and may change. Your exact cost is confirmed in a written treatment plan before any treatment begins.',
    financing:
      'Payment plans are provided by a third-party lender and are subject to credit approval. Terms and rates vary.',
  },

  theme: {
    /** Colour preset: 'lagoon' (default), 'orchid' or 'citrus'. Edit tokens in src/styles/tokens.css. */
    preset: 'lagoon' as ThemePreset,
    /** Initial colour mode before the visitor chooses: 'system', 'light' or 'dark'. */
    defaultMode: 'system' as ThemeMode,
  },
} as const;

export type SiteConfig = typeof site;
