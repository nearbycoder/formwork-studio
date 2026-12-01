/**
 * Satin — site configuration.
 *
 * Almost everything that identifies the clinic lives here: name, contact
 * details, opening hours, the online booking link, navigation, form settings,
 * the medical notices and the colour preset. Treatments, providers, results,
 * memberships, FAQs, policies and journal articles live in `src/content/`.
 *
 * See CUSTOMIZING.md for a walkthrough.
 */

export type ThemePreset = 'blush' | 'sage-silk' | 'noir';
export type ThemeMode = 'system' | 'light' | 'dark';

export interface NavItem {
  label: string;
  href: string;
}

export const site = {
  /** Short brand name used in the wordmark, page titles and social cards. */
  name: 'Aurelle',
  /** Small line set under the wordmark. */
  descriptor: 'Aesthetic Medicine',
  /** Full legal name, used in the footer, JSON-LD and policies. */
  legalName: 'Aurelle Aesthetic Medicine, PLLC',
  /** One-line positioning statement. */
  tagline: 'Physician-led injectables, lasers and skin care in Austin.',
  /** Default meta description (each page can override it). */
  description:
    'Aurelle is a physician-led aesthetic clinic in Austin offering natural-looking injectables, laser and light treatments, medical facials and body treatments — every plan begins with an unhurried consultation.',
  /** Year the clinic opened. */
  founded: 2015,
  /** Language and locale for <html lang>, Open Graph and number formatting. */
  lang: 'en',
  locale: 'en_US',
  /** ISO 4217 currency code for prices. */
  currency: 'USD',
  /**
   * schema.org type for the clinic's structured data. Use 'MedicalBusiness' or
   * 'MedicalClinic' when treatments are performed under medical supervision;
   * 'BeautySalon' or 'DaySpa' for a non-medical skin studio.
   */
  schemaType: 'MedicalBusiness' as 'MedicalBusiness' | 'MedicalClinic' | 'BeautySalon' | 'DaySpa',
  /** Rough price level for search engines ($ – $$$$). */
  priceRange: '$$$',

  contact: {
    phone: '(512) 555-0148',
    phoneHref: '+15125550148',
    /** Optional text-message line. Leave empty to hide it. */
    text: '(512) 555-0149',
    textHref: '+15125550149',
    email: 'hello@aurelle.example',
    address: {
      street: '1200 Larkspur Row, Suite 300',
      locality: 'Austin',
      region: 'TX',
      postalCode: '78703',
      country: 'US',
    },
    /** Optional coordinates for structured data. */
    geo: { lat: 30.2849, lng: -97.7612 },
    /** "Get directions" link — any maps provider. */
    mapUrl: 'https://maps.example/aurelle-austin',
    /** Opening hours shown in the footer and on the consultation page. */
    hours: [
      { days: 'Tuesday – Friday', hours: '10am – 7pm' },
      { days: 'Saturday', hours: '9am – 4pm' },
      { days: 'Sunday & Monday', hours: 'Closed' },
    ],
    /** The same hours for search engines (24-hour clock). */
    openingHours: [
      { days: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '10:00', closes: '19:00' },
      { days: ['Saturday'], opens: '09:00', closes: '16:00' },
    ],
    /** Short arrival note for the consultation page. */
    arrival: 'Validated parking in the Larkspur garage, level P2. Step-free entrance and lift to the third floor.',
  },

  /**
   * Online booking. "Book online" buttons across the site link here — paste the
   * public booking link from your scheduling or practice-management software.
   * The consultation request form on /consultation/ is a separate, lighter path.
   */
  booking: {
    url: 'https://booking.example/aurelle',
    label: 'Book online',
    /** What the booking link opens, shown next to the button. */
    note: 'Live availability for consultations and treatments. You’ll complete your medical history privately in our booking system.',
  },

  /** The site-wide call to action (header, footer, treatment pages). */
  cta: {
    label: 'Book a consultation',
    shortLabel: 'Book',
    href: '/consultation/',
  },

  consultation: {
    /** Consultation fee — set to 0 to show "Complimentary". */
    fee: 75,
    feeNote: 'Credited in full toward any treatment booked the same day.',
    length: '45 minutes',
  },

  nav: [
    { label: 'Treatments', href: '/treatments/' },
    { label: 'Results', href: '/results/' },
    { label: 'Providers', href: '/providers/' },
    { label: 'Membership', href: '/memberships/' },
    { label: 'Pricing', href: '/pricing/' },
    { label: 'Journal', href: '/journal/' },
    { label: 'The Clinic', href: '/about/' },
  ] satisfies NavItem[],

  footerLinks: [
    { label: 'Questions & answers', href: '/faq/' },
    { label: 'Pre- & post-care', href: '/policies/pre-and-post-care/' },
    { label: 'Cancellation policy', href: '/policies/cancellation/' },
    { label: 'Medical disclaimer', href: '/policies/medical-disclaimer/' },
    { label: 'Privacy', href: '/policies/privacy/' },
    { label: 'Accessibility', href: '/policies/accessibility/' },
  ] satisfies NavItem[],

  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'Pinterest', href: 'https://www.pinterest.com/' },
  ] satisfies NavItem[],

  /**
   * Consultation request form delivery. Static hosts cannot process forms, so
   * point this at a form backend (Formspree, Basin, Netlify Forms, your own
   * endpoint…). Leave `endpoint` empty to show a "demo mode" notice instead.
   * The form deliberately collects no medical information — see CUSTOMIZING.md.
   */
  forms: {
    endpoint: '',
    /** Netlify Forms: set to true and leave endpoint empty. */
    netlify: false,
  },

  /**
   * Medical and advertising notices. Rules differ by state and country — have
   * your medical director and legal adviser review this text before launch.
   */
  medical: {
    director: 'Dr. Helena Marchetti, MD, FAAD',
    directorSlug: 'helena-marchetti',
    /** Short line used under prices, results and treatment pages. */
    resultsVary: 'Results vary from person to person. A consultation is required before any treatment.',
    /** Footer disclaimer. */
    disclaimer:
      'Content on this site is general information, not medical advice. All treatments are performed by licensed providers under the supervision of our medical director, and suitability is confirmed at an in-person consultation. Individual results vary.',
    /** Shown beside every before-and-after image. */
    consent:
      'Every before-and-after image is shared with the written consent of the patient pictured, photographed in the same light and position, and is not retouched.',
    /** Shown on the consultation form. */
    formNotice:
      'Please don’t include medical history, medications or photos here. We’ll discuss your health privately at your consultation.',
    /** Shown on care pages and the consultation page. */
    emergency:
      'If you have severe pain, vision changes, skin that turns white or dusky, or trouble breathing after a treatment, call 911 or go to the nearest emergency room, then call us.',
  },

  theme: {
    /** Colour preset: 'blush' (default), 'sage-silk' or 'noir'. Edit tokens in src/styles/tokens.css. */
    preset: 'blush' as ThemePreset,
    /** Initial colour mode before the visitor chooses: 'system', 'light' or 'dark'. */
    defaultMode: 'system' as ThemeMode,
  },
} as const;

export type SiteConfig = typeof site;
