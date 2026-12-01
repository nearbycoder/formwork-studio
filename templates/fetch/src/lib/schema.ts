/**
 * JSON-LD structured data builders (schema.org).
 *
 * Search engines use these to understand the practice, each clinic's address
 * and opening hours, the team, FAQs and articles. Each clinic is typed as both
 * `VeterinaryCare` and `LocalBusiness`, so `openingHoursSpecification`,
 * `address` and `geo` are valid properties for it.
 */
import { site } from '../site.config';
import { DAYS, dayLabel, parseHours, type WeeklyHours } from './format';

type Json = Record<string, unknown>;

export interface LocationData {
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

/** Group days with identical hours into OpeningHoursSpecification entries. */
export function openingHoursSpecification(hours: WeeklyHours): Json[] {
  const groups = new Map<string, string[]>();
  for (const day of DAYS) {
    const range = parseHours(hours[day]);
    if (!range) continue;
    const key = `${range.opens}-${range.closes}`;
    groups.set(key, [...(groups.get(key) ?? []), dayLabel(day)]);
  }
  return [...groups.entries()].map(([key, days]) => {
    const [opens, closes] = key.split('-');
    return { '@type': 'OpeningHoursSpecification', dayOfWeek: days, opens, closes };
  });
}

export const organizationId = (siteUrl: string) => `${siteUrl}#organization`;
export const locationId = (pageUrl: string) => `${pageUrl}#clinic`;

/** The practice as a whole. */
export function organizationSchema(siteUrl: string, logo: string, clinicIds: string[] = []): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'VeterinaryCare',
    '@id': organizationId(siteUrl),
    name: site.legalName,
    alternateName: site.name,
    description: site.description,
    url: siteUrl,
    logo,
    image: logo,
    telephone: site.contact.phone,
    email: site.contact.email,
    foundingDate: String(site.founded),
    sameAs: site.social.map((s) => s.href),
    ...(clinicIds.length ? { department: clinicIds.map((id) => ({ '@id': id })) } : {}),
  };
}

/** One clinic, with address, map and opening hours. */
export function clinicSchema(location: LocationData, opts: { pageUrl: string; siteUrl: string; image: string }): Json {
  return {
    '@context': 'https://schema.org',
    '@type': ['VeterinaryCare', 'LocalBusiness'],
    '@id': locationId(opts.pageUrl),
    name: `${site.name} — ${location.name}`,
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

/** The after-hours partner hospital (emergency page). */
export function emergencyPartnerSchema(siteUrl: string): Json {
  const p = site.emergency.partner;
  return {
    '@context': 'https://schema.org',
    '@type': ['VeterinaryCare', 'LocalBusiness'],
    '@id': `${siteUrl}#emergency-partner`,
    name: p.name,
    telephone: p.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: p.street,
      addressLocality: p.locality,
      addressRegion: p.region,
      postalCode: p.postalCode,
      addressCountry: 'US',
    },
    hasMap: p.mapUrl,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: DAYS.map((d) => dayLabel(d)),
        opens: '00:00',
        closes: '23:59',
      },
    ],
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
    ...(opts.education.length ? { alumniOf: opts.education.map((e) => ({ '@type': 'EducationalOrganization', name: e.school })) } : {}),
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
  reviewerName?: string;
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
    ...(opts.reviewerName ? { reviewedBy: { '@type': 'Person', name: opts.reviewerName } } : {}),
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

/** A service with its starting price. */
export function serviceSchema(opts: { name: string; description: string; url: string; price: number; siteUrl: string }): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name,
    description: opts.description,
    url: opts.url,
    provider: { '@id': organizationId(opts.siteUrl) },
    offers: {
      '@type': 'Offer',
      priceCurrency: site.currency,
      priceSpecification: { '@type': 'PriceSpecification', minPrice: opts.price, priceCurrency: site.currency },
    },
  };
}
