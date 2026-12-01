/**
 * Kernel — site configuration.
 *
 * Almost everything that identifies the product and company lives here: name,
 * install command, contact details, navigation, links to your app and status
 * page, form delivery, docs settings and the colour preset. Content such as
 * docs, changelog entries, plans, posts and case studies lives in `src/content/`.
 *
 * See CUSTOMIZING.md for a walkthrough.
 */

export type ThemePreset = 'violet' | 'lime' | 'amber';
export type ThemeMode = 'dark' | 'light' | 'system';

export interface NavItem {
  label: string;
  href: string;
}

export const site = {
  /** Product name — used in the header, titles and social cards. */
  name: 'Basalt',
  /** Company legal name — footer, JSON-LD and legal pages. */
  legalName: 'Basalt Data, Inc.',
  /** One-line positioning statement. */
  tagline: 'The edge database for apps that can’t wait.',
  /** Default meta description (each page can override it). */
  description:
    'Basalt is a SQLite-compatible edge database with built-in vector search, database branching and read replicas in 38 regions — so every query runs close to every user.',
  /** Year the company was founded. */
  founded: 2022,
  /** Language and locale for <html lang> and Open Graph. */
  lang: 'en',
  locale: 'en_US',

  /** The product itself — install snippet, CLI command and JSON-LD details. */
  product: {
    /** Package install command shown in the hero and CTAs (with a copy button). */
    install: 'npm install @basalt/client',
    /** The command the hero terminal "types". */
    initCommand: 'npx basalt@latest init',
    /** Latest version, shown in the header pill and footer. */
    version: '2.4',
    /** schema.org SoftwareApplication category and platforms. */
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Linux, macOS, Windows',
    /** Announcement pill above the hero headline. Set to null to hide it. */
    announcement: { label: 'Database branching is now GA', href: '/changelog/branching-ga/' } as NavItem | null,
  },

  contact: {
    salesEmail: 'sales@basalt.example',
    supportEmail: 'support@basalt.example',
    securityEmail: 'security@basalt.example',
    careersEmail: 'careers@basalt.example',
    phone: '+1 (415) 555-0136',
    phoneHref: '+14155550136',
    /** Headquarters — footer, contact page and Organization JSON-LD. */
    address: {
      street: '2100 Tephra Street, Suite 400',
      locality: 'San Francisco',
      region: 'CA',
      postalCode: '94107',
      country: 'US',
    },
  },

  /** External destinations: your app, status page and community. */
  links: {
    signIn: 'https://app.basalt.example/login',
    signUp: 'https://app.basalt.example/signup',
    status: 'https://status.basalt.example',
    github: 'https://github.com/',
    community: 'https://discord.com/',
  },

  /** The primary call to action (header, hero, CTA bands). */
  cta: { label: 'Start building', href: '/docs/quickstart/' } satisfies NavItem,
  /** The secondary call to action. */
  secondaryCta: { label: 'Talk to sales', href: '/contact/' } satisfies NavItem,

  nav: [
    { label: 'Features', href: '/features/' },
    { label: 'Docs', href: '/docs/' },
    { label: 'Integrations', href: '/integrations/' },
    { label: 'Customers', href: '/customers/' },
    { label: 'Pricing', href: '/pricing/' },
    { label: 'Changelog', href: '/changelog/' },
    { label: 'Blog', href: '/blog/' },
  ] satisfies NavItem[],

  footerNav: [
    {
      title: 'Product',
      links: [
        { label: 'Features', href: '/features/' },
        { label: 'Integrations', href: '/integrations/' },
        { label: 'Pricing', href: '/pricing/' },
        { label: 'Changelog', href: '/changelog/' },
        { label: 'Security', href: '/legal/security/' },
      ],
    },
    {
      title: 'Developers',
      links: [
        { label: 'Documentation', href: '/docs/' },
        { label: 'Quickstart', href: '/docs/quickstart/' },
        { label: 'Query API', href: '/docs/api/query/' },
        { label: 'TypeScript SDK', href: '/docs/sdks/typescript/' },
        { label: 'Python SDK', href: '/docs/sdks/python/' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About', href: '/about/' },
        { label: 'Customers', href: '/customers/' },
        { label: 'Careers', href: '/careers/' },
        { label: 'Blog', href: '/blog/' },
        { label: 'Contact sales', href: '/contact/' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Terms of service', href: '/legal/terms/' },
        { label: 'Privacy policy', href: '/legal/privacy/' },
        { label: 'Data processing (DPA)', href: '/legal/dpa/' },
        { label: 'Security', href: '/legal/security/' },
      ],
    },
  ] satisfies { title: string; links: NavItem[] }[],

  social: [
    { label: 'GitHub', href: 'https://github.com/' },
    { label: 'X', href: 'https://x.com/' },
    { label: 'Discord', href: 'https://discord.com/' },
  ] satisfies NavItem[],

  /**
   * Contact-sales form delivery. Static hosts cannot process forms, so point this
   * at a form backend (Formspree, Basin, Getform, Netlify Forms, your own API…).
   * Leave `endpoint` empty to show a "demo mode" notice instead of submitting.
   */
  forms: {
    endpoint: '',
    /** Netlify Forms: set to true and leave endpoint empty. */
    netlify: false,
  },

  docs: {
    /** Sidebar groups, in order. Every docs page names one of these in `section`. */
    sections: ['Getting started', 'Concepts', 'API reference', 'SDKs', 'Guides'],
    /** "Edit this page" links: the docs folder in your repository. Set to '' to hide. */
    editBaseUrl: 'https://github.com/your-org/your-site/edit/main/src/content/docs/',
  },

  pricing: {
    currency: 'USD',
    /** Shown on the annual toggle. */
    annualSavings: '2 months free',
  },

  /** Sample legal copy shown in forms and footers — review before launch. */
  legal: {
    formNotice: 'We use your details only to reply to this request. See our privacy policy.',
    footerNote: 'Basalt is a demo product. Names, figures and customers on this site are fictional.',
  },

  theme: {
    /** Colour preset: 'violet' (default), 'lime' or 'amber'. Edit tokens in src/styles/tokens.css. */
    preset: 'violet' as ThemePreset,
    /** Initial colour mode before the visitor chooses: 'dark' (default), 'light' or 'system'. */
    defaultMode: 'dark' as ThemeMode,
  },
} as const;

export type SiteConfig = typeof site;
