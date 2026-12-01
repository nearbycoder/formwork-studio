/**
 * JSON-LD structured data builders (schema.org).
 * Search engines use these to understand the practice, each location's
 * address and opening hours, the clinicians, FAQs and articles.
 */
import { site } from '../site.config';
import { DAYS, dayLabel, parseHours, type WeeklyHours } from './format';

type Json = Record<string, unknown>;

export interface LocationData {
  id: string;
  name: string;
  summary: string;
  street: string;
  locality: string;
  region: string;
  postalCode: string;
  country: string;
  phone: string;
  email: string;
  hours: WeeklyHours;
  mapUrl: string;
  geo?: { lat: number; lng: number };
}

/** Collapse days with identical hours into OpeningHoursSpecification entries. */
export function openingHoursSpecification(hours: WeeklyHours): Json[] {
  const groups = new Map<string, string[]>();
  for (const day of DAYS) {
    const range = parseHours(hours[day]);
    if (!range) continue;
    const key = `${range.opens}-${range.closes}`;
    groups.set(key, [...(groups.get(key) ?? []), dayLabel(day, 'schema')]);
  }
  return [...groups.entries()].map(([key, days]) => {
    const [opens, closes] = key.split('-');
    return { '@type': 'OpeningHoursSpecification', dayOfWeek: days, opens, closes };
  });
}

export const organizationId = (siteUrl: string) => `${siteUrl}#organization`;
export const locationId = (pageUrl: string) => `${pageUrl}#dentist`;

/** The practice as a whole. */
export function organizationSchema(siteUrl: string, logo: string): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalOrganization',
    '@id': organizationId(siteUrl),
    name: site.legalName,
    alternateName: site.name,
    description: site.description,
    url: siteUrl,
    logo,
    telephone: site.contact.phone,
    email: site.contact.email,
    foundingDate: String(site.founded),
    sameAs: site.social.map((s) => s.href),
  };
}

/** One studio as a `Dentist` (a LocalBusiness + MedicalOrganization) with address and hours. */
export function dentistSchema(location: LocationData, opts: { pageUrl: string; siteUrl: string; image: string }): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    '@id': locationId(opts.pageUrl),
    name: `${site.legalName} — ${location.name}`,
    description: location.summary,
    url: opts.pageUrl,
    image: opts.image,
    telephone: location.phone,
    email: location.email,
    priceRange: '$$',
    currenciesAccepted: site.currency,
    address: {
      '@type': 'PostalAddress',
      streetAddress: location.street,
      addressLocality: location.locality,
      addressRegion: location.region,
      postalCode: location.postalCode,
      addressCountry: location.country,
    },
    ...(location.geo ? { geo: { '@type': 'GeoCoordinates', latitude: location.geo.lat, longitude: location.geo.lng } } : {}),
    hasMap: location.mapUrl,
    openingHoursSpecification: openingHoursSpecification(location.hours),
    parentOrganization: { '@id': organizationId(opts.siteUrl) },
  };
}

export function personSchema(opts: {
  name: string;
  credentials?: string;
  role: string;
  description: string;
  url: string;
  image?: string;
  languages: string[];
  education: { degree: string; school: string }[];
  memberships: string[];
  worksFor: string[];
}): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: opts.name.replace(/^Dr\.?\s+/, ''),
    ...(/^Dr\.?\s/.test(opts.name) ? { honorificPrefix: 'Dr.' } : {}),
    ...(opts.credentials ? { honorificSuffix: opts.credentials } : {}),
    jobTitle: opts.role,
    description: opts.description,
    url: opts.url,
    ...(opts.image ? { image: opts.image } : {}),
    knowsLanguage: opts.languages,
    alumniOf: opts.education.map((e) => ({ '@type': 'EducationalOrganization', name: e.school })),
    ...(opts.memberships.length ? { memberOf: opts.memberships.map((m) => ({ '@type': 'Organization', name: m })) } : {}),
    worksFor: opts.worksFor.map((id) => ({ '@id': id })),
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
    publisher: { '@id': organizationId(opts.siteUrl) },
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
