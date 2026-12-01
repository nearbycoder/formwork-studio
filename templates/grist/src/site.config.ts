/**
 * Grist — site configuration.
 *
 * Almost everything that identifies the business lives here: name, contact
 * details, opening hours, the tour booking link, navigation, the age gate, the
 * responsible-drinking note and the colour preset. Drinks, the tap list,
 * events, stockists and journal posts live in `src/content/`.
 *
 * See CUSTOMIZING.md for a walkthrough.
 */

export type ThemePreset = 'bottle-green' | 'stout' | 'rose';
export type ThemeMode = 'system' | 'light' | 'dark';
export type BusinessType = 'Brewery' | 'Distillery' | 'Winery' | 'BarOrPub' | 'FoodEstablishment';

export interface NavItem {
  label: string;
  href: string;
}

export const site = {
  /** Short name used in the header, page titles and on every label. */
  name: 'Millrace',
  /** Full business name, used in the footer, JSON-LD and policies. */
  legalName: 'Millrace Brewing & Distilling Co.',
  /** What you make, shown under the name in the header. */
  descriptor: 'Brewing & Distilling Co.',
  /** One-line positioning statement. */
  tagline: 'Small-batch beer, cider and spirits from an 1887 grist mill on the Alder River.',
  /** Default meta description (each page can override it). */
  description:
    'Millrace is a small brewery, cider house and distillery in a restored 1887 grist mill in Alder Ford, Vermont. Visit the tasting room, tour the brewhouse and still, and find our beer, cider and spirits across New England.',
  /** Year you opened — printed on labels and in JSON-LD. */
  founded: 2013,
  /** Language and locale for <html lang>, dates, prices and Open Graph. */
  lang: 'en',
  locale: 'en_US',
  currency: 'USD',
  /** Time zone for event times and opening hours (IANA name). */
  timeZone: 'America/New_York',

  contact: {
    phone: '(802) 555-0164',
    phoneHref: '+18025550164',
    email: 'hello@millrace.example',
    /** Where private-event enquiries go (shown on the private events page). */
    eventsEmail: 'events@millrace.example',
  },

  address: {
    street: '4 Wheelhouse Lane',
    locality: 'Alder Ford',
    region: 'VT',
    regionName: 'Vermont',
    postalCode: '05099',
    country: 'US',
    /** Any map link — OpenStreetMap, Google Maps, Apple Maps… */
    mapUrl: 'https://www.openstreetmap.org/search?query=Vermont',
    /** Optional coordinates for search engines. */
    geo: { latitude: 43.9, longitude: -72.7 },
    directions:
      'Turn off Route 9 at the covered bridge and follow the river road for half a mile. The mill is the stone building with the waterwheel.',
    parking: 'Free parking in the lower lot, with two accessible spaces by the taproom door. EV chargers by the orchard.',
  },

  /** Tasting room hours as shown to visitors (keep in sync with `openingHours`). */
  hours: [
    { days: 'Monday – Tuesday', value: 'Closed' },
    { days: 'Wednesday – Thursday', value: '3pm – 9pm' },
    { days: 'Friday – Saturday', value: '12pm – 10pm' },
    { days: 'Sunday', value: '12pm – 6pm' },
  ],
  /** The same hours in machine-readable form for search engines (24h clock). */
  openingHours: [
    { days: ['Wednesday', 'Thursday'], opens: '15:00', closes: '21:00' },
    { days: ['Friday', 'Saturday'], opens: '12:00', closes: '22:00' },
    { days: ['Sunday'], opens: '12:00', closes: '18:00' },
  ],
  /** A short line about the hours (holidays, kitchen, last call). */
  hoursNote: 'Last pours 30 minutes before close. Holiday hours are posted on the events page.',

  /**
   * Tours and tastings booking — the primary call to action. Point `url` at
   * your booking system (Tock, Resy, FareHarbor, Peek, Square, Calendly…).
   * Each tour in src/content/tours.yaml can override it.
   */
  booking: {
    url: 'https://booking.example/millrace/tours',
    label: 'Book a tour',
    note: 'Tours run Saturday and Sunday and usually sell out a week ahead.',
  },

  /** The "On tap now" board. Taps themselves are edited in src/content/tap-list.yaml. */
  tapList: {
    /** Pour sizes and prices used when a tap doesn't list its own. */
    defaultPours: [
      { size: '5 oz', price: 3 },
      { size: '10 oz', price: 5 },
      { size: '16 oz', price: 7 },
    ],
    /** Taps tapped within this many days of the newest keg get a "Fresh" mark. */
    freshDays: 7,
    notes: [
      'Flights of any four 5 oz pours — $12.',
      'Growler fills of most house beers and ciders to go.',
      'Prices include Vermont sales tax.',
    ],
  },

  nav: [
    { label: 'Drinks', href: '/drinks/' },
    { label: 'On tap', href: '/on-tap/' },
    { label: 'Visit', href: '/visit/' },
    { label: 'Events', href: '/events/' },
    { label: 'Our story', href: '/our-story/' },
    { label: 'Journal', href: '/journal/' },
  ] satisfies NavItem[],

  /** Footer column "The mill". */
  footerNav: [
    { label: 'Our drinks', href: '/drinks/' },
    { label: 'On tap now', href: '/on-tap/' },
    { label: 'Where to buy', href: '/where-to-buy/' },
    { label: 'Tasting room & tours', href: '/visit/' },
    { label: 'Events', href: '/events/' },
    { label: 'Private events', href: '/private-events/' },
    { label: 'Our story', href: '/our-story/' },
    { label: 'Questions', href: '/faq/' },
  ] satisfies NavItem[],

  footerLinks: [
    { label: 'Privacy policy', href: '/legal/privacy/' },
    { label: 'Accessibility', href: '/legal/accessibility/' },
    { label: 'Journal feed (RSS)', href: '/rss.xml' },
  ] satisfies NavItem[],

  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'Untappd', href: 'https://untappd.com/' },
    { label: 'Facebook', href: 'https://www.facebook.com/' },
  ] satisfies NavItem[],

  /**
   * Form delivery for the private-events enquiry form. Static hosts cannot
   * process forms, so point this at a form backend (Formspree, Basin, Getform,
   * Netlify Forms, your own endpoint…). Leave `endpoint` empty for demo mode.
   */
  forms: {
    endpoint: '',
    /** Netlify Forms: set to true and leave endpoint empty. */
    netlify: false,
  },

  /**
   * The age notice shown on a visitor's first visit. It is a courtesy notice,
   * not age verification: it never hides your content from search engines and
   * is remembered once answered. See CUSTOMIZING.md → "The age gate".
   */
  ageGate: {
    enabled: true,
    /** Legal drinking age where you trade. */
    minimumAge: 21,
    title: 'Are you of legal drinking age?',
    message: 'Our site is about beer, cider and spirits, so we ask that visitors be 21 or older.',
    yesLabel: 'Yes, I’m 21 or older',
    noLabel: 'No, I’m not',
    /** Where "No" takes the visitor. */
    redirectUrl: 'https://www.responsibility.org/',
    /** Days to remember a "yes" (0 = for this browser session only). */
    rememberDays: 30,
    /**
     * 'banner' — a label pinned to the top of the screen: keyboard focus stays
     *            inside it until answered, but the page is never covered.
     * 'modal'  — a full-screen dialog that covers the page until answered.
     */
    style: 'banner' as 'banner' | 'modal',
    /** Pages that never show the gate (start of the path). */
    exemptPaths: ['/legal/'],
    fineprint: 'A courtesy notice, not age verification — we check ID at the bar.',
  },

  /** The responsible-drinking note in the footer of every page. */
  responsible: {
    text: 'Please enjoy responsibly. Never drink and drive — we’ll gladly call you a cab. Don’t drink alcohol if you are pregnant or may be pregnant.',
    link: { label: 'Learn more at Responsibility.org', href: 'https://www.responsibility.org/' },
  },

  /** Structured data for search engines. Use several types if you make several things. */
  schema: {
    types: ['Brewery', 'Distillery'] as BusinessType[],
    priceRange: '$$',
  },

  theme: {
    /** Colour preset: 'bottle-green' (default), 'stout' or 'rose'. Edit tokens in src/styles/tokens.css. */
    preset: 'bottle-green' as ThemePreset,
    /** Initial colour mode before the visitor chooses: 'system', 'light' or 'dark' ("the cellar"). */
    defaultMode: 'system' as ThemeMode,
  },
} as const;

export type SiteConfig = typeof site;
