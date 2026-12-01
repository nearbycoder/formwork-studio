/**
 * Postcard — site configuration.
 *
 * Almost everything that identifies the hotel lives here: name, address,
 * contact details, check-in times, the booking engine, navigation, notices and
 * the colour preset. Rooms, experiences, offers, dining, the journal and FAQs
 * live in `src/content/`.
 *
 * See CUSTOMIZING.md for a walkthrough.
 */

export type ThemePreset = 'riviera' | 'alpine' | 'desert';
export type ThemeMode = 'system' | 'light' | 'dark';

export interface NavItem {
  label: string;
  href: string;
}

export const site = {
  /** Short name used in the header, page titles and the poster headlines. */
  name: 'Hotel Marea',
  /** Full legal name, used in the footer, JSON-LD and policy pages. */
  legalName: 'Hotel Marea Lantern Cove LLC',
  /** The place your guests are coming to — set large on the home page poster. */
  place: 'Lantern Cove',
  /** One-line positioning statement. */
  tagline: 'Twenty rooms on the cliffs above Lantern Cove.',
  /** Default meta description (each page can override it). */
  description:
    'Hotel Marea is a twenty-room boutique hotel on the clifftop at Lantern Cove, California — sea-view rooms, a seawater pool, a sea-to-table restaurant and the best sunsets on the coast.',
  /** Year the hotel opened — shown on stamps and postmarks. */
  founded: 1958,
  /** Language and locale for <html lang>, dates and Open Graph. */
  lang: 'en',
  locale: 'en_US',
  /** Currency for rates and menu prices (ISO 4217) and how to show it. */
  currency: 'USD',
  currencySymbol: '$',
  /** Show room sizes in square metres, square feet, or both. */
  sizeUnits: 'both' as 'm2' | 'ft2' | 'both',

  contact: {
    phone: '+1 (707) 555-0147',
    phoneHref: '+17075550147',
    email: 'stay@hotelmarea.example',
    /** Groups, weddings and long stays (shown on the enquiry page). */
    groupsEmail: 'groups@hotelmarea.example',
    /** Shown next to the phone number. */
    hours: 'Front desk open 24 hours',
  },

  address: {
    street: '1 Lantern Point Road',
    locality: 'Lantern Cove',
    region: 'CA',
    postalCode: '95499',
    country: 'US',
    /** Approximate coordinates for maps and structured data (fictional sample values). */
    latitude: 39.2917,
    longitude: -123.8031,
    /** Link for "Open in maps" — any map service works. */
    mapUrl: 'https://www.openstreetmap.org/',
  },

  /** Facts about the property, used on the site and in the Hotel structured data. */
  hotel: {
    /** 24-hour "HH:MM" times. */
    checkIn: '15:00',
    checkOut: '11:00',
    numberOfRooms: 20,
    /**
     * Placeholder — only publish an official star rating you actually hold
     * (from a tourism board or rating body). Set to 0 to omit it everywhere.
     */
    starRating: 4,
    /** Rough nightly price range shown to search engines. */
    priceRange: '$245–$680',
    petsAllowed: true,
    /** Amenities listed on the hotel page and in structured data. */
    amenities: [
      'Seawater pool & sauna',
      'Restaurant & bar',
      'Breakfast on the terrace',
      'Free Wi-Fi',
      'Free parking & EV charging',
      'Dog-friendly rooms',
      'Bikes to borrow',
      'Step-free rooms',
      'Beach towels & parasols',
      'Luggage storage',
    ],
    languages: ['English', 'Spanish'],
  },

  /**
   * Booking engine. The availability form is a plain GET form that sends the
   * visitor to `engineUrl` with their dates and party size in the query string —
   * it works without JavaScript. Rename the parameters to whatever your engine
   * expects; set one to '' to leave it out. See CUSTOMIZING.md → "Booking engine".
   */
  booking: {
    engineUrl: 'https://booking.example/hotel-marea/availability',
    params: {
      checkIn: 'checkin',
      checkOut: 'checkout',
      /** Some engines want a number of nights instead of a departure date. */
      nights: '',
      adults: 'adults',
      children: 'children',
      /** Room or rate code, sent from room pages (room `bookingCode`). */
      room: 'room',
      /** Promo / offer code, sent from offer cards (offer `code`). */
      promo: 'promo',
    },
    /**
     * Date format your engine expects. Without JavaScript the browser always
     * sends YYYY-MM-DD; with JavaScript the form converts to this format.
     */
    dateFormat: 'YYYY-MM-DD' as 'YYYY-MM-DD' | 'DD/MM/YYYY' | 'MM/DD/YYYY' | 'DD-MM-YYYY' | 'DD.MM.YYYY',
    /** Fixed parameters every booking link needs (property id, language, currency…). */
    extraParams: { hotel: 'marea', lang: 'en' } as Record<string, string>,
    /** Open the engine in a new tab. */
    newTab: false,
    maxAdults: 6,
    maxChildren: 4,
    defaultAdults: 2,
    /** Reasons to book direct — shown next to the availability form. */
    perks: ['Our best rate, guaranteed', 'Breakfast on the terrace included', 'Late check-out until 1pm when we can', 'Free cancellation up to 7 days before arrival'],
  },

  /** The primary call to action, used in the header, CTAs and footer. */
  cta: {
    label: 'Check availability',
    href: '/book/',
  },

  nav: [
    { label: 'Rooms & Suites', href: '/rooms/' },
    { label: 'Experiences', href: '/experiences/' },
    { label: 'Dining', href: '/dining/' },
    { label: 'Offers', href: '/offers/' },
    { label: 'Local Guide', href: '/journal/' },
    { label: 'Getting Here', href: '/getting-here/' },
  ] satisfies NavItem[],

  /** Second row of links in the footer and mobile menu. */
  secondaryNav: [
    { label: 'The Hotel', href: '/about/' },
    { label: 'Gallery', href: '/gallery/' },
    { label: 'FAQ & Policies', href: '/faq/' },
    { label: 'Groups & Enquiries', href: '/contact/' },
  ] satisfies NavItem[],

  footerLinks: [
    { label: 'Privacy policy', href: '/legal/privacy/' },
    { label: 'Accessibility statement', href: '/legal/accessibility/' },
    { label: 'Local guide (RSS)', href: '/rss.xml' },
  ] satisfies NavItem[],

  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'Pinterest', href: 'https://www.pinterest.com/' },
  ] satisfies NavItem[],

  /**
   * Enquiry form delivery. Static hosts cannot process forms, so point this at a
   * form backend (Formspree, Basin, Getform, Netlify Forms, your own endpoint...).
   * Leave `endpoint` empty to show a "demo mode" notice instead of submitting.
   */
  forms: {
    endpoint: '',
    /** Netlify Forms: set to true and leave endpoint empty. */
    netlify: false,
  },

  /** Short notices shown beside rates, forms and policies. Review them for your market. */
  notices: {
    rates:
      'Rates are "from" prices per room, per night, for two guests, and include all mandatory fees. Local occupancy tax is added at booking.',
    form: 'Please don’t include card details in this form. We reply within one working day.',
    cancellation: 'Free cancellation up to 7 days before arrival on flexible rates; non-refundable rates are paid in full at booking.',
  },

  theme: {
    /** Colour preset: 'riviera' (default), 'alpine' or 'desert'. Edit tokens in src/styles/tokens.css. */
    preset: 'riviera' as ThemePreset,
    /** Initial colour mode before the visitor chooses: 'system', 'light' or 'dark'. */
    defaultMode: 'system' as ThemeMode,
  },
} as const;

export type SiteConfig = typeof site;
