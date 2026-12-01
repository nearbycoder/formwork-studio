/**
 * Gilded — site configuration.
 *
 * Almost everything that identifies the venue lives here: name, address,
 * contact details, capacity, navigation, the enquiry form, booking notices and
 * the colour preset. Spaces, event types, packages, vendors, the journal and
 * the FAQ live in `src/content/`.
 *
 * See CUSTOMIZING.md for a walkthrough.
 */

export type ThemePreset = 'emerald' | 'sapphire' | 'rose-gold';
export type ThemeMode = 'system' | 'light' | 'dark';

export interface NavItem {
  label: string;
  href: string;
}

export const site = {
  /** Short name used in the header crest and page titles. */
  name: 'The Wrenfield',
  /** Full legal name, used in the footer, JSON-LD and legal pages. */
  legalName: 'The Wrenfield Estate LLC',
  /** The letter (or two) set inside the header crest and favicon. */
  monogram: 'W',
  /** Shown under the name in the crest, e.g. "Ballroom & Gardens". */
  descriptor: 'Ballroom & Gardens',
  /** One-line positioning statement. */
  tagline: 'A 1926 ballroom and walled gardens for weddings, galas and celebrations.',
  /** Default meta description (each page can override it). */
  description:
    'The Wrenfield is a restored 1926 ballroom and garden estate on the North Shore of Long Island — six event spaces for weddings, galas and celebrations of up to 400 guests.',
  /** Year the building opened — shown in the header and the hero. */
  founded: 1926,
  /** Language and locale for <html lang>, dates, prices and Open Graph. */
  lang: 'en',
  locale: 'en_US',
  /** ISO currency code for package prices. */
  currency: 'USD',

  contact: {
    phone: '+1 (631) 555-0126',
    /** Digits only, for tel: links. */
    phoneHref: '+16315550126',
    email: 'events@wrenfield.example',
    /** When the events office answers the phone. */
    hours: 'Tue–Sat, 10am–6pm',
    /** Private tours. */
    tours: 'Private tours Tue–Sun, by appointment',
    responseTime: 'We reply to every enquiry within one business day.',
  },

  address: {
    street: '1 Lantern Hill Road',
    locality: 'Ellery Cove',
    region: 'NY',
    postalCode: '11790',
    country: 'US',
    /** A short line used in the header and hero. */
    area: 'Ellery Cove, New York',
    /** Link for "Get directions" (any maps service). */
    mapUrl: 'https://www.openstreetmap.org/',
  },

  /** Estate-wide capacity and size, used in the hero and JSON-LD. */
  capacity: {
    /** Largest standing reception across the estate. */
    max: 400,
    /** Largest seated dinner. */
    seated: 240,
    /** Grounds, in acres. */
    acres: 4,
  },

  /** Shown as JSON-LD amenities (EventVenue → amenityFeature) and on the Visit page. */
  amenities: [
    'Bridal suite and groom’s lounge',
    'Step-free access and lift to all event floors',
    'Wet-weather plan for every outdoor space',
    'On-site parking for 120 cars and valet service',
    'Full catering kitchen',
    'Sprung maple dance floor',
    'In-house sound and lighting',
    'Licensed bar until 1am',
    'Complimentary guest Wi-Fi',
  ],

  /** The primary call to action, used in the header, CTAs and footer. */
  cta: {
    label: 'Check availability',
    href: '/enquire/',
  },

  /**
   * Main navigation. The header splits this list around the crest — the first
   * half sits to the left, the second half to the right — so keep it even.
   */
  nav: [
    { label: 'Spaces', href: '/spaces/' },
    { label: 'Events', href: '/events/' },
    { label: 'Packages', href: '/packages/' },
    { label: 'Gallery', href: '/gallery/' },
    { label: 'Journal', href: '/journal/' },
    { label: 'Visit', href: '/visit/' },
    { label: 'FAQ', href: '/faq/' },
    { label: 'The Estate', href: '/about/' },
  ] satisfies NavItem[],

  /** Extra links in the footer's "Plan" column. */
  planLinks: [
    { label: 'Packages & pricing', href: '/packages/' },
    { label: 'Preferred vendors', href: '/vendors/' },
    { label: 'Questions & answers', href: '/faq/' },
    { label: 'Getting here & where to stay', href: '/visit/' },
    { label: 'Check availability', href: '/enquire/' },
  ] satisfies NavItem[],

  footerLinks: [
    { label: 'Privacy policy', href: '/legal/privacy/' },
    { label: 'Accessibility', href: '/legal/accessibility/' },
    { label: 'Journal feed (RSS)', href: '/rss.xml' },
  ] satisfies NavItem[],

  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'Pinterest', href: 'https://www.pinterest.com/' },
    { label: 'Facebook', href: 'https://www.facebook.com/' },
  ] satisfies NavItem[],

  /**
   * A 360° or video tour (Matterport, Kuula, YouTube…). Leave `url` empty to
   * hide the tour card and show "book a private tour" instead.
   */
  virtualTour: {
    url: 'https://tour.wrenfield.example/',
    label: 'Take the 360° virtual tour',
    note: 'Walk the Ballroom, the Walled Garden and the Orangery from your sofa.',
  },

  /**
   * Enquiry form delivery. Static hosts cannot process forms, so point this at a
   * form backend (Formspree, Basin, Getform, Netlify Forms, your own endpoint...).
   * Leave `endpoint` empty to show a "demo mode" notice instead of submitting.
   */
  forms: {
    endpoint: '',
    /** Netlify Forms: set to true and leave endpoint empty. */
    netlify: false,
    /** Options for "Approximate budget". */
    budgets: ['Under $15,000', '$15,000–$25,000', '$25,000–$40,000', '$40,000–$60,000', '$60,000 and above', 'Not sure yet'],
    /** Options for "How did you hear about us?". */
    referrals: [
      'A friend or family member',
      'I was a guest at an event here',
      'Our wedding or event planner',
      'Instagram or Pinterest',
      'A wedding directory or magazine',
      'Search engine',
      'Something else',
    ],
    /** Guest-count limits for the number field. */
    minGuests: 10,
    maxGuests: 400,
  },

  /**
   * Booking and pricing notices. These are sample terms — replace them with
   * your own contract terms and have them reviewed before launch.
   */
  notices: {
    pricing:
      'Prices are sample figures in US dollars and exclude sales tax and a 22% service charge. Food & beverage minimums are spent on catering and bar, before tax and service.',
    deposit: 'A 25% non-refundable deposit and signed agreement hold your date; the balance is due 30 days before the event.',
    formPrivacy: 'We use your details only to answer your enquiry. See our privacy policy.',
    sample:
      'This page is sample text supplied with the template. Replace it with wording that reflects your venue’s actual policies, and have it reviewed before publishing.',
  },

  theme: {
    /** Colour preset: 'emerald' (default), 'sapphire' or 'rose-gold'. Edit tokens in src/styles/tokens.css. */
    preset: 'emerald' as ThemePreset,
    /** Initial colour mode before the visitor chooses: 'system', 'light' ("daytime") or 'dark' ("gala night"). */
    defaultMode: 'system' as ThemeMode,
  },
} as const;

export type SiteConfig = typeof site;
