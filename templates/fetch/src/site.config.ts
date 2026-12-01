/**
 * Fetch — site configuration.
 *
 * Almost everything that identifies the practice lives here: name, contact
 * details, booking link, emergency partner, navigation, form settings, notices
 * and the colour preset. Services, team, locations, plans, reviews, FAQs and
 * articles live in `src/content/`.
 *
 * See CUSTOMIZING.md for a walkthrough.
 */

export type ThemePreset = 'tomato' | 'bluebird' | 'meadow';
export type ThemeMode = 'system' | 'light' | 'dark';

export interface NavItem {
  label: string;
  href: string;
}

export const site = {
  /** Short brand name used in the header, page titles and social cards. */
  name: 'Puddle Lane',
  /** Full name, used in the footer, JSON-LD and legal pages. */
  legalName: 'Puddle Lane Veterinary Clinic & Grooming',
  /** One-line positioning statement. */
  tagline: 'Friendly vet care and grooming for every paw, claw & feather.',
  /** Default meta description (each page can override it). */
  description:
    'Puddle Lane is a neighbourhood vet clinic and grooming studio in Denver. Wellness exams, vaccines, dental care, surgery, diagnostics, grooming and boarding for dogs, cats, small pets and exotics — with evening appointments and online booking.',
  /** Year the practice opened. */
  founded: 2014,
  /** Language and locale for <html lang>, Open Graph and number formatting. */
  lang: 'en',
  locale: 'en_US',
  /** ISO 4217 currency code for prices. */
  currency: 'USD',

  contact: {
    phone: '(303) 555-0142',
    phoneHref: '+13035550142',
    email: 'hello@puddlelane.example',
    /** Short summary shown in the footer and on the booking page. */
    hours: 'Open six days, with late appointments on Tuesdays and Thursdays',
  },

  /**
   * Online booking. The "Book a visit" buttons across the site link here.
   * Paste the public booking link from your practice-management or scheduling
   * software (see CUSTOMIZING.md → Booking).
   */
  booking: {
    url: 'https://booking.example/puddle-lane',
    label: 'Book a visit',
    /** Shorter label for the header on small phones. */
    shortLabel: 'Book',
    note: 'Pick a time at either clinic in about two minutes — new clients welcome.',
  },

  /**
   * Emergency notice. The strip above the header and the emergency page use
   * these details. Set `enabled: false` to hide the strip.
   */
  emergency: {
    enabled: true,
    label: 'Pet emergency?',
    text: 'In opening hours call us first. After hours, our partner hospital is open 24/7.',
    partner: {
      name: 'Moonbeam Animal Emergency',
      phone: '(303) 555-0199',
      phoneHref: '+13035550199',
      street: '990 Halcyon Avenue',
      locality: 'Denver',
      region: 'CO',
      postalCode: '80204',
      hours: 'Open 24 hours, 7 days a week — including holidays',
      mapUrl: 'https://maps.example/moonbeam-animal-emergency',
      note: 'We share records with Moonbeam every morning, so your regular vet knows what happened overnight.',
    },
    /** Safety copy shown on the emergency page. Review with your medical director. */
    safety:
      'If your pet is struggling to breathe, has collapsed, is bleeding heavily or may have eaten something poisonous, don’t wait for a reply online — call us or the emergency hospital and set off straight away.',
  },

  nav: [
    { label: 'Services', href: '/services/' },
    { label: 'Our team', href: '/team/' },
    { label: 'New clients', href: '/new-clients/' },
    { label: 'Wellness plans', href: '/wellness-plans/' },
    { label: 'Locations', href: '/locations/' },
    { label: 'Pet health', href: '/journal/' },
  ] satisfies NavItem[],

  /** Second footer column ("The practice"). */
  practiceLinks: [
    { label: 'About Puddle Lane', href: '/about/' },
    { label: 'Reviews', href: '/reviews/' },
    { label: 'Questions & answers', href: '/faq/' },
    { label: 'Emergencies', href: '/emergency/' },
    { label: 'Request an appointment', href: '/book/' },
  ] satisfies NavItem[],

  footerLinks: [
    { label: 'Privacy policy', href: '/legal/privacy/' },
    { label: 'Accessibility', href: '/legal/accessibility/' },
    { label: 'Pet health feed (RSS)', href: '/rss.xml' },
  ] satisfies NavItem[],

  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'Facebook', href: 'https://www.facebook.com/' },
  ] satisfies NavItem[],

  /**
   * Appointment-request form delivery. Static hosts cannot process forms, so
   * point this at a form backend (Formspree, Basin, Netlify Forms, your own
   * endpoint...). Leave `endpoint` empty to run the form in demo mode.
   */
  forms: {
    endpoint: '',
    /** Netlify Forms: set to true and leave endpoint empty. */
    netlify: false,
  },

  /** Options for the appointment-request form. Keep them general — the form is not for medical history. */
  appointment: {
    species: ['Dog', 'Cat', 'Rabbit', 'Guinea pig or other small pet', 'Bird', 'Tortoise or reptile', 'Something else'],
    reasons: [
      'Wellness exam or check-up',
      'Vaccinations',
      'Dental check or cleaning',
      'Not quite themselves (sick visit)',
      'Surgery consultation',
      'Grooming',
      'Boarding stay',
      'Something else',
    ],
    times: ['Early morning', 'Late morning', 'Afternoon', 'Evening (Tue & Thu)', 'Saturday'],
  },

  /**
   * Notices and disclaimer copy. Rules differ by state and country — have your
   * medical director review this text before launch.
   */
  legal: {
    medical:
      'Articles and advice on this website are general information. They are not a substitute for an examination by a veterinarian who knows your pet.',
    formNotice:
      'Please keep it short — no detailed medical history needed. We’ll ask about symptoms, medications and past records when we call to confirm.',
    reviews: 'Sample reviews for demonstration. Replace them with genuine reviews shared with your clients’ permission.',
    pricing:
      'Prices are typical starting fees in US dollars and may change. We always give you a written estimate before any procedure.',
    plans:
      'Wellness plans run for 12 months and renew monthly. They cover preventive care only — not illness, injury or emergency treatment — and are not insurance.',
  },

  theme: {
    /** Colour preset: 'tomato' (default), 'bluebird' or 'meadow'. Edit tokens in src/styles/tokens.css. */
    preset: 'tomato' as ThemePreset,
    /** Initial colour mode before the visitor chooses: 'system', 'light' or 'dark'. */
    defaultMode: 'system' as ThemeMode,
  },
} as const;

export type SiteConfig = typeof site;
