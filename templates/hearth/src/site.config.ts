/**
 * Hearth — site configuration.
 *
 * Almost everything that identifies the practice lives here: name, contact
 * details, booking link, navigation, crisis resources, notices and the colour
 * preset. Services, therapists, specialties, fees, FAQs and journal posts live
 * in `src/content/`.
 *
 * See CUSTOMIZING.md for a walkthrough.
 */

export type ThemePreset = 'clay' | 'sage' | 'dusk';
export type ThemeMode = 'system' | 'light' | 'dark';

export interface NavItem {
  label: string;
  href: string;
}

export const site = {
  /** Short name used in the header, page titles and social cards. */
  name: 'Linden House',
  /** Full business name, used in the footer, JSON-LD and policies. */
  legalName: 'Linden House Counseling, LLC',
  /** One-line positioning statement. */
  tagline: 'Warm, unhurried counseling for adults and couples — in Portland and online.',
  /** Default meta description (each page can override it). */
  description:
    'Linden House is a small counseling practice in Portland, Oregon. Our therapists offer individual, couples and online therapy for anxiety, grief, burnout and relationships.',
  /** Year the practice opened (used in JSON-LD and the About page). */
  founded: 2016,
  /** Language and locale for <html lang>, dates, prices and Open Graph. */
  lang: 'en',
  locale: 'en_US',
  currency: 'USD',

  contact: {
    phone: '(503) 555-0137',
    phoneHref: '+15035550137',
    email: 'hello@lindenhouse.example',
    /** Shown on the contact page and under the form. */
    responseTime: 'We reply to messages within one working day.',
  },

  address: {
    street: '2140 SE Linden Row, Suite 3',
    locality: 'Portland',
    region: 'OR',
    postalCode: '97214',
    country: 'US',
    /** Any map link — OpenStreetMap, Google Maps, Apple Maps… */
    mapUrl: 'https://www.openstreetmap.org/search?query=Portland%2C%20Oregon',
    /** A short note about getting there and access. */
    directions: 'Ground-floor suite with a step-free entrance. Street parking and the #15 bus stop are a minute away.',
  },

  /** Opening hours as shown to visitors. */
  hours: [
    { label: 'Monday – Thursday', value: '9am – 7pm' },
    { label: 'Friday', value: '9am – 3pm' },
    { label: 'Weekends', value: 'Closed' },
  ],
  /** The same hours in machine-readable form for search engines (24h clock). */
  openingHours: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '09:00', closes: '19:00' },
    { days: ['Friday'], opens: '09:00', closes: '15:00' },
  ],

  /** Where you see clients. Online sessions are only possible where your clinicians are licensed. */
  serviceArea: {
    inPerson: 'Portland, Oregon',
    online: ['Oregon', 'Washington'],
  },

  /**
   * Booking — the primary call to action on every page.
   * Point `url` at your scheduler (SimplePractice, Jane, TherapyNotes, Calendly, Cal.com…).
   * Each therapist can also have their own `bookingUrl` in their profile.
   */
  booking: {
    url: 'https://schedule.example/linden-house/consultation',
    label: 'Book a free 15-minute consultation',
    shortLabel: 'Book a free consult',
    note: 'A relaxed phone or video call to ask questions and see if we feel like a good fit. No cost, no commitment.',
  },

  /** Optional link to your client portal (forms, invoices, secure messages). Leave `url` empty to hide it. */
  portal: {
    label: 'Client portal',
    url: 'https://portal.example/linden-house',
  },

  nav: [
    { label: 'Services', href: '/services/' },
    { label: 'Specialties', href: '/specialties/' },
    { label: 'Therapists', href: '/therapists/' },
    { label: 'Fees', href: '/fees/' },
    { label: 'Start here', href: '/start-here/' },
    { label: 'Journal', href: '/journal/' },
    { label: 'Contact', href: '/contact/' },
  ] satisfies NavItem[],

  /** Second footer column ("The practice"). */
  footerNav: [
    { label: 'About the practice', href: '/about/' },
    { label: 'Our therapists', href: '/therapists/' },
    { label: 'Is therapy right for me?', href: '/start-here/' },
    { label: 'Fees & insurance', href: '/fees/' },
    { label: 'Questions & answers', href: '/faq/' },
    { label: 'Journal', href: '/journal/' },
    { label: 'Contact', href: '/contact/' },
  ] satisfies NavItem[],

  footerLinks: [
    { label: 'Privacy policy', href: '/policies/privacy/' },
    { label: 'Accessibility', href: '/policies/accessibility/' },
    { label: 'Journal feed (RSS)', href: '/rss.xml' },
  ] satisfies NavItem[],

  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'Psychology Today', href: 'https://www.psychologytoday.com/' },
  ] satisfies NavItem[],

  /**
   * Contact form delivery. Static hosts cannot process forms, so point this at a
   * form backend (Formspree, Basin, Getform, Netlify Forms, your own endpoint...).
   * Leave `endpoint` empty to show a "demo mode" notice instead of submitting.
   * Never collect health information through an ordinary form backend — see CUSTOMIZING.md.
   */
  forms: {
    endpoint: '',
    /** Netlify Forms: set to true and leave endpoint empty. */
    netlify: false,
  },

  /**
   * Crisis resources — shown in the footer of every page and on the contact page.
   * Adapt the numbers and wording to the countries you serve.
   */
  crisis: {
    enabled: true,
    title: 'Need help right now?',
    text: 'If you are in crisis or thinking about suicide, call or text 988 in the US to reach the 988 Suicide & Crisis Lifeline, available 24/7. If you are in immediate danger, call 911.',
    international: 'Outside the US, please contact your local emergency services or a crisis line in your country.',
    note: 'We can’t respond to emergencies through this website, email or voicemail.',
    actions: [
      { label: 'Call 988', href: 'tel:988' },
      { label: 'Text 988', href: 'sms:988' },
      { label: 'Chat at 988lifeline.org', href: 'https://988lifeline.org/' },
    ],
  },

  /**
   * Notices. Have a professional review this wording before launch —
   * requirements differ by profession, licence and state.
   */
  notices: {
    /** Under the contact form message box. */
    formPrivacy:
      'Please don’t include health details, diagnoses or personal history here. Website forms and email aren’t a secure place for them — just tell us how to reach you and what kind of support you’re looking for, and we’ll talk the rest through privately.',
    /** Above the contact form. */
    formNotEmergency: 'This form isn’t monitored around the clock and can’t be used in an emergency.',
    /** Footer and journal articles. */
    general:
      'The information on this website is general and educational. It isn’t medical or mental-health advice, and reading it or contacting us doesn’t create a therapist–client relationship.',
    /**
     * While true, pages built from sample policy text (fees, privacy, accessibility)
     * show a "sample text" banner. Set to false once your own wording has been reviewed.
     */
    showSampleBanners: true,
  },

  /**
   * Testimonials are optional — many licensing boards restrict or forbid client
   * testimonials. The demo uses clearly labelled composite reflections.
   * Set `enabled: false` to remove the section everywhere.
   */
  testimonials: {
    enabled: true,
    label: 'Composite reflections',
    notice: 'These reflections are composites written to illustrate common experiences. They are not quotes from real clients.',
  },

  /** Structured data type for the practice: 'MedicalBusiness' (clinical) or 'ProfessionalService' (coaching). */
  schema: {
    type: 'MedicalBusiness' as 'MedicalBusiness' | 'ProfessionalService',
    priceRange: '$$',
  },

  theme: {
    /** Colour preset: 'clay' (default), 'sage' or 'dusk'. Edit tokens in src/styles/tokens.css. */
    preset: 'clay' as ThemePreset,
    /** Initial colour mode before the visitor chooses: 'system', 'light' or 'dark'. */
    defaultMode: 'system' as ThemeMode,
  },
} as const;

export type SiteConfig = typeof site;
