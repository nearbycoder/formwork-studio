/**
 * JSON-LD structured data builders (schema.org).
 * Search engines use these to understand the firm, its advisers, its articles
 * and its FAQs. Business details come from site.config.ts.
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

const postalAddress = (o: OfficeData): Json => ({
  '@type': 'PostalAddress',
  streetAddress: o.street,
  addressLocality: o.locality,
  addressRegion: o.region,
  postalCode: o.postalCode,
  addressCountry: o.country,
});

/** The firm: FinancialService with offices, fees page and services offered. */
export function financialServiceSchema(opts: {
  siteUrl: string;
  offices: (OfficeData & { primary?: boolean })[];
  feesUrl: string;
  image: string;
  services: { name: string; url: string }[];
}): Json {
  const primary = opts.offices.find((o) => o.primary) ?? opts.offices[0];
  return {
    '@context': 'https://schema.org',
    '@type': 'FinancialService',
    '@id': `${opts.siteUrl}#firm`,
    name: site.legalName,
    alternateName: site.name,
    description: site.description,
    url: opts.siteUrl,
    image: opts.image,
    telephone: site.contact.phone,
    email: site.contact.email,
    foundingDate: String(site.founded),
    priceRange: site.schema.priceRange,
    areaServed: site.schema.areaServed,
    feesAndCommissionsSpecification: opts.feesUrl,
    ...(primary ? { address: postalAddress(primary) } : {}),
    ...(opts.offices.length > 1
      ? {
          location: opts.offices.map((o) => ({
            '@type': 'Place',
            name: `${site.name} — ${o.city}`,
            address: postalAddress(o),
            telephone: o.phone,
          })),
        }
      : {}),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Services',
      itemListElement: opts.services.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.name, url: s.url },
      })),
    },
    sameAs: site.social.map((s) => s.href),
  };
}

/** An adviser, with their designations as credentials. */
export function personSchema(opts: {
  name: string;
  role: string;
  url: string;
  email: string;
  phone?: string;
  image?: string;
  designations: { short: string; name: string; issuer: string }[];
  education: string[];
  knowsAbout: string[];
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
    ...(opts.designations.length ? { honorificSuffix: opts.designations.map((d) => d.short).join(', ') } : {}),
    hasCredential: opts.designations.map((d) => ({
      '@type': 'EducationalOccupationalCredential',
      name: d.name,
      credentialCategory: 'Professional certification',
      recognizedBy: { '@type': 'Organization', name: d.issuer },
    })),
    alumniOf: opts.education.map((e) => ({ '@type': 'EducationalOrganization', name: e.split(' — ').slice(-1)[0] })),
    knowsAbout: opts.knowsAbout,
    worksFor: { '@id': `${opts.siteUrl}#firm` },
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
