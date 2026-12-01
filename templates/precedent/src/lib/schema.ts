/**
 * JSON-LD structured data builders (schema.org).
 * Search engines use these to understand the firm, its attorneys and articles.
 */
import { site } from '../site.config';

type Json = Record<string, unknown>;

export interface OfficeData {
  city: string;
  street: string;
  locality: string;
  region: string;
  postalCode: string;
  country: string;
  phone: string;
}

export function legalServiceSchema(siteUrl: string, offices: OfficeData[], logo?: string): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    '@id': `${siteUrl}#firm`,
    name: site.legalName,
    alternateName: site.name,
    description: site.description,
    url: siteUrl,
    telephone: site.contact.phone,
    email: site.contact.email,
    foundingDate: String(site.founded),
    ...(logo ? { logo } : {}),
    address: offices.map((o) => ({
      '@type': 'PostalAddress',
      streetAddress: o.street,
      addressLocality: o.locality,
      addressRegion: o.region,
      postalCode: o.postalCode,
      addressCountry: o.country,
    })),
    sameAs: site.social.map((s) => s.href),
  };
}

export function attorneySchema(opts: {
  name: string;
  role: string;
  url: string;
  email: string;
  phone?: string;
  image?: string;
  education: string[];
  siteUrl: string;
}): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: opts.name,
    jobTitle: opts.role,
    url: opts.url,
    email: `mailto:${opts.email}`,
    ...(opts.phone ? { telephone: opts.phone } : {}),
    ...(opts.image ? { image: opts.image } : {}),
    worksFor: { '@id': `${opts.siteUrl}#firm` },
    alumniOf: opts.education.map((e) => ({ '@type': 'EducationalOrganization', name: e.split(', ').slice(-1)[0] })),
  };
}

export function articleSchema(opts: {
  title: string;
  description: string;
  url: string;
  image: string;
  datePublished: Date;
  dateModified?: Date;
  authorName: string;
  authorUrl: string;
  siteUrl: string;
}): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: opts.title,
    description: opts.description,
    url: opts.url,
    image: opts.image,
    datePublished: opts.datePublished.toISOString(),
    dateModified: (opts.dateModified ?? opts.datePublished).toISOString(),
    author: { '@type': 'Person', name: opts.authorName, url: opts.authorUrl },
    publisher: { '@id': `${opts.siteUrl}#firm` },
    mainEntityOfPage: opts.url,
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}
