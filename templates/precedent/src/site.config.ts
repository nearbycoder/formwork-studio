/**
 * Precedent — site configuration.
 *
 * Almost everything that identifies the firm lives here: name, contact details,
 * navigation, legal notices and the colour preset. Content such as practice areas,
 * attorneys, results and articles lives in `src/content/`.
 *
 * See CUSTOMIZING.md for a walkthrough.
 */

export type ThemePreset = 'oxblood' | 'navy' | 'forest';
export type ThemeMode = 'system' | 'light' | 'dark';

export interface NavItem {
  label: string;
  href: string;
}

export const site = {
  /** Short name used in the masthead and page titles. */
  name: 'Ashcombe & Vale',
  /** Full legal name, used in the footer, JSON-LD and legal pages. */
  legalName: 'Ashcombe & Vale LLP',
  /** One-line positioning statement. */
  tagline: 'Trial lawyers and counsel to companies, founders and families.',
  /** Default meta description (each page can override it). */
  description:
    'Ashcombe & Vale is a litigation and advisory firm representing companies, founders and families in the disputes and decisions that define them.',
  /** Year the firm was founded — shown in the masthead. */
  founded: 1987,
  /** Language and locale for <html lang> and Open Graph. */
  lang: 'en',
  locale: 'en_US',

  contact: {
    phone: '+1 (617) 555-0142',
    phoneHref: '+16175550142',
    email: 'counsel@ashcombevale.example',
    /** Shown next to the phone number in the top bar. */
    hours: 'Mon–Fri, 8:30am–6:30pm',
  },

  /** The primary call to action, used in the header, CTAs and footer. */
  cta: {
    label: 'Request a consultation',
    href: '/contact/',
  },

  nav: [
    { label: 'Practice', href: '/practice-areas/' },
    { label: 'Attorneys', href: '/attorneys/' },
    { label: 'Results', href: '/results/' },
    { label: 'Insights', href: '/insights/' },
    { label: 'The Firm', href: '/about/' },
    { label: 'Contact', href: '/contact/' },
  ] satisfies NavItem[],

  footerLinks: [
    { label: 'Legal disclaimer', href: '/legal/disclaimer/' },
    { label: 'Privacy policy', href: '/legal/privacy/' },
    { label: 'Insights feed (RSS)', href: '/rss.xml' },
  ] satisfies NavItem[],

  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'X', href: 'https://x.com/' },
  ] satisfies NavItem[],

  /**
   * Contact form delivery. Static hosts cannot process forms, so point this at a
   * form backend (Formspree, Basin, Getform, Netlify Forms, your own endpoint...).
   * Leave `endpoint` empty to show a "demo mode" notice instead of submitting.
   */
  forms: {
    endpoint: '',
    /** Netlify Forms: set to true and leave endpoint empty. */
    netlify: false,
  },

  /**
   * Attorney-advertising and disclaimer copy. Rules differ by jurisdiction —
   * have the responsible attorney review this text before launch.
   */
  legal: {
    advertising: 'Attorney Advertising.',
    results: 'Prior results do not guarantee a similar outcome.',
    noRelationship:
      'The information on this website is for general information purposes only. Nothing on this site should be taken as legal advice for any individual case or situation. Viewing this site or contacting the firm does not create an attorney–client relationship.',
    formNotice:
      'Please do not include confidential or time-sensitive information. Submitting this form does not create an attorney–client relationship.',
  },

  theme: {
    /** Colour preset: 'oxblood' (default), 'navy' or 'forest'. Edit tokens in src/styles/tokens.css. */
    preset: 'oxblood' as ThemePreset,
    /** Initial colour mode before the visitor chooses: 'system', 'light' or 'dark'. */
    defaultMode: 'system' as ThemeMode,
  },
} as const;

export type SiteConfig = typeof site;
