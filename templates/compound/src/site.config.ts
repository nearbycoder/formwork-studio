/**
 * Compound — site configuration.
 *
 * Almost everything that identifies the firm lives here: name, contact details,
 * scheduler and client-portal links, navigation, the fee schedule, the growth
 * calculator's defaults, regulatory disclosures and the colour preset. Services,
 * client segments, advisers, articles and policy pages live in `src/content/`.
 *
 * ⚠ Every disclosure below is SAMPLE TEXT. Have your chief compliance officer or
 *   compliance consultant review and replace it before the site goes live.
 *
 * See CUSTOMIZING.md for a walkthrough.
 */

export type ThemePreset = 'forest' | 'navy' | 'graphite';
export type ThemeMode = 'system' | 'light' | 'dark';

export interface NavItem {
  label: string;
  href: string;
}

export interface FeeTier {
  /** Upper bound of the band in whole dollars; `null` for "and above". */
  upTo: number | null;
  /** Annual fee for assets in this band, in percent (1 = 1.00%). */
  rate: number;
}

export const site = {
  /** Short name used in the header, page titles and social cards. */
  name: 'Calder Reeve',
  /** Full legal name, used in disclosures, the footer and JSON-LD. */
  legalName: 'Calder Reeve Wealth Partners, LLC',
  /** One-line positioning statement. */
  tagline: 'Fee-only wealth management and financial planning for families, executives and business owners.',
  /** Default meta description (each page can override it). */
  description:
    'Calder Reeve is an independent, fee-only wealth management firm in Chicago. We manage investments and plan retirement income, taxes, equity compensation and estates for 340 families — as fiduciaries, for one published fee.',
  /** Year the firm was founded. */
  founded: 2009,
  /** Short line at the top of every page. Keep it consistent with how you are registered. */
  headerNote: 'Fee-only fiduciary · SEC-registered investment adviser',
  /** Language and locale for <html lang>, number formatting and Open Graph. */
  lang: 'en',
  locale: 'en_US',
  currency: 'USD',

  contact: {
    phone: '(312) 555-0148',
    phoneHref: '+13125550148',
    email: 'hello@calderreeve.example',
    hours: 'Monday–Friday, 8:30am–5:30pm Central',
    /** Shown on the contact page and after a form is sent. */
    responseTime: 'An adviser replies within one business day.',
  },

  /**
   * Scheduling — the primary call to action on every page.
   * Point `url` at your scheduler (Calendly, Cal.com, SavvyCal, Microsoft Bookings,
   * your CRM's booking page…). Leave it empty to send visitors to the contact page.
   */
  scheduler: {
    url: 'https://cal.example/calder-reeve/introductory-call',
    label: 'Schedule an introductory call',
    shortLabel: 'Schedule a call',
    note: 'A 30-minute call with an adviser, by video or phone. There is no cost and no obligation.',
  },

  /** Client portal (performance reports, documents, secure messages). Leave `url` empty to hide it. */
  portal: {
    label: 'Client login',
    url: 'https://portal.example/calder-reeve',
  },

  /** Main navigation (header). */
  nav: [
    { label: 'Services', href: '/services/' },
    { label: 'Who we serve', href: '/who-we-serve/' },
    { label: 'Approach', href: '/approach/' },
    { label: 'Fees', href: '/fees/' },
    { label: 'Team', href: '/team/' },
    { label: 'Insights', href: '/insights/' },
  ] satisfies NavItem[],

  /** Small links in the top bar of the header. */
  utilityNav: [
    { label: 'Growth calculator', href: '/calculator/' },
    { label: 'The firm', href: '/about/' },
    { label: 'Contact', href: '/contact/' },
  ] satisfies NavItem[],

  /** "The firm" column in the footer. */
  footerNav: [
    { label: 'About the firm', href: '/about/' },
    { label: 'Our approach', href: '/approach/' },
    { label: 'Who we serve', href: '/who-we-serve/' },
    { label: 'Fees', href: '/fees/' },
    { label: 'Team', href: '/team/' },
    { label: 'Insights', href: '/insights/' },
    { label: 'Growth calculator', href: '/calculator/' },
    { label: 'Contact', href: '/contact/' },
  ] satisfies NavItem[],

  /** Bottom row of the footer. Form ADV / Form CRS links are added from `compliance`. */
  footerLinks: [
    { label: 'Important disclosures', href: '/legal/disclosures/' },
    { label: 'Privacy policy', href: '/legal/privacy/' },
    { label: 'Accessibility', href: '/legal/accessibility/' },
    { label: 'Insights feed (RSS)', href: '/rss.xml' },
  ] satisfies NavItem[],

  social: [{ label: 'LinkedIn', href: 'https://www.linkedin.com/' }] satisfies NavItem[],

  /**
   * Contact form delivery. Static hosts cannot process forms, so point this at a
   * form backend (Formspree, Basin, Getform, Netlify Forms, your own endpoint...).
   * Leave `endpoint` empty to show a "demo mode" notice instead of submitting.
   * Check that the service meets your books-and-records obligations — see CUSTOMIZING.md.
   */
  forms: {
    endpoint: '',
    /** Netlify Forms: set to true and leave endpoint empty. */
    netlify: false,
  },

  /**
   * Firm facts — the figures strip on the home and firm pages.
   * Regulators expect figures such as assets under management to carry an "as of"
   * date and to match your Form ADV. Update both together.
   */
  facts: {
    asOf: '2026-09-30',
    items: [
      { value: '$1.38bn', label: 'Assets under management', footnote: true },
      { value: '340', label: 'Client households', footnote: true },
      { value: '11.4 yrs', label: 'Average client relationship', footnote: true },
      { value: '$0', label: 'Commissions accepted, ever', footnote: false },
    ],
    footnote:
      'Figures as of the date shown. Assets under management are regulatory assets under management as reported on Form ADV. Average relationship length is measured across current client households.',
  },

  /**
   * Fee schedule for wealth management, used by the fees page, the home page and
   * the calculator. Rates are annual percentages applied to each band of assets
   * ("tiered"), so the blended rate falls as assets grow.
   */
  fees: {
    tiers: [
      { upTo: 1_000_000, rate: 1.0 },
      { upTo: 3_000_000, rate: 0.8 },
      { upTo: 5_000_000, rate: 0.6 },
      { upTo: 10_000_000, rate: 0.45 },
      { upTo: null, rate: 0.3 },
    ] satisfies FeeTier[],
    /** Minimum investable assets for wealth management (whole dollars). */
    minimum: 750_000,
    /** Portfolio sizes used for the worked examples on the fees page. */
    examples: [1_000_000, 2_500_000, 5_000_000, 10_000_000],
    billing: 'Billed quarterly in advance, on the value of the assets we manage at the end of the previous quarter.',
  },

  /**
   * The compound-growth calculator on /calculator/. Each input has a default,
   * minimum, maximum and step. Rates are percentages.
   */
  calculator: {
    initial: { value: 250_000, min: 0, max: 3_000_000, step: 10_000 },
    monthly: { value: 2_000, min: 0, max: 25_000, step: 250 },
    years: { value: 25, min: 1, max: 45, step: 1 },
    rate: { value: 6, min: 0, max: 10, step: 0.25 },
    fee: { value: 0.9, min: 0, max: 2.5, step: 0.05 },
    inflation: { value: 2.5, min: 0, max: 6, step: 0.25 },
    /** Withdrawal rate used for the "illustrative annual income" line. */
    withdrawalRate: 4,
  },

  /**
   * Regulatory and compliance copy. ⚠ SAMPLE TEXT — requirements depend on how
   * your firm is registered (SEC or state), its custody arrangements, the Marketing
   * Rule and the states you serve. Have it reviewed before launch.
   */
  compliance: {
    /**
     * While true, pages built on sample regulatory text (fees, disclosures, privacy,
     * the calculator) show a "sample text" notice. Set to false once reviewed.
     */
    showSampleNotices: true,
    /** Footer, disclosures page and JSON-LD. */
    registration:
      'Advisory services are offered by Calder Reeve Wealth Partners, LLC, an investment adviser registered with the U.S. Securities and Exchange Commission (SEC). Registration does not imply a certain level of skill or training.',
    /** Firm CRD and SEC file numbers — placeholders until you add your own. */
    firmCrd: '000000',
    secFileNumber: '801-00000',
    /** Brochure links. Point these at your filed documents (a PDF in public/documents/ or the SEC's IAPD page). */
    formAdv: { label: 'Form ADV Part 2A', url: '/documents/form-adv-part-2a-sample.pdf' },
    formCrs: { label: 'Form CRS', url: '/documents/form-crs-sample.pdf' },
    /** Public look-up services for the firm and its advisers. */
    iapd: { label: 'SEC Investment Adviser Public Disclosure', url: 'https://adviserinfo.sec.gov/' },
    brokerCheck: { label: 'FINRA BrokerCheck', url: 'https://brokercheck.finra.org/' },
    pastPerformance: 'Past performance is not indicative of future results.',
    general:
      'The information on this website is for general informational purposes only. It is not investment, tax or legal advice, an offer to sell or a solicitation of an offer to buy any security, and it does not take into account your personal circumstances. Investing involves risk, including the possible loss of principal.',
    /** Shown beside every chart and the calculator. */
    hypothetical:
      'Hypothetical illustration. Figures are based on assumed rates of return that are not guaranteed, do not represent any actual investment or account managed by Calder Reeve, and do not reflect taxes. Actual results will vary.',
    /** Testimonial policy, shown in the footer and on the firm page while testimonials are off. */
    testimonialPolicy:
      'We do not publish client testimonials or third-party endorsements, and we do not pay for referrals.',
    /** Under the contact form message box. */
    formNotice:
      'Please don’t include account numbers, Social Security numbers or trading instructions. We can’t act on trade or transfer requests sent through this form or by email.',
    /** Optional extra line for state-specific notices; leave empty to hide. */
    stateNotice: '',
  },

  /**
   * Testimonials are OFF by default. Under the SEC Marketing Rule a testimonial must
   * disclose whether the person is a client, whether they were compensated and any
   * material conflicts — fill in those fields in src/content/testimonials.yaml.
   */
  testimonials: {
    enabled: false,
  },

  /** Structured data for search engines. */
  schema: {
    priceRange: '$$$',
    areaServed: 'United States',
  },

  theme: {
    /** Colour preset: 'forest' (default), 'navy' or 'graphite'. Edit tokens in src/styles/tokens.css. */
    preset: 'forest' as ThemePreset,
    /** Initial colour mode before the visitor chooses: 'system', 'light' or 'dark'. */
    defaultMode: 'system' as ThemeMode,
  },
} as const;

export type SiteConfig = typeof site;
