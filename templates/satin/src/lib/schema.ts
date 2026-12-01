/**
 * JSON-LD structured data builders (schema.org).
 *
 * Search engines use these to understand the clinic, its providers,
 * treatments and prices, memberships, articles and FAQs. The clinic's type
 * comes from `site.schemaType` (MedicalBusiness by default; BeautySalon or
 * DaySpa suit a non-medical skin studio).
 */
import { site } from '../site.config';

type Json = Record<string, unknown>;

/** The clinic's stable @id, used to link every other entity back to it. */
export const clinicId = (siteUrl: string) => `${siteUrl}#clinic`;

const DAY_URL = 'https://schema.org/';

export function clinicSchema(opts: { siteUrl: string; image?: string; services?: { name: string; url: string; price: number }[] }): Json {
  const { address, geo } = site.contact;
  return {
    '@context': 'https://schema.org',
    '@type': site.schemaType,
    '@id': clinicId(opts.siteUrl),
    name: site.name,
    legalName: site.legalName,
    description: site.description,
    url: opts.siteUrl,
    telephone: site.contact.phone,
    email: site.contact.email,
    foundingDate: String(site.founded),
    priceRange: site.priceRange,
    currenciesAccepted: site.currency,
    ...(opts.image ? { image: opts.image, logo: opts.image } : {}),
    address: {
      '@type': 'PostalAddress',
      streetAddress: address.street,
      addressLocality: address.locality,
      addressRegion: address.region,
      postalCode: address.postalCode,
      addressCountry: address.country,
    },
    ...(geo ? { geo: { '@type': 'GeoCoordinates', latitude: geo.lat, longitude: geo.lng } } : {}),
    hasMap: site.contact.mapUrl,
    openingHoursSpecification: site.contact.openingHours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days.map((d) => `${DAY_URL}${d}`),
      opens: h.opens,
      closes: h.closes,
    })),
    sameAs: site.social.map((s) => s.href),
    ...(opts.services?.length
      ? {
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Treatments',
            itemListElement: opts.services.map((s) => ({
              '@type': 'Offer',
              itemOffered: { '@type': 'Service', name: s.name, url: s.url },
              priceSpecification: { '@type': 'PriceSpecification', minPrice: s.price, priceCurrency: site.currency },
            })),
          },
        }
      : {}),
  };
}

export function personSchema(opts: {
  name: string;
  role: string;
  credentials?: string;
  url: string;
  image?: string;
  specialties: string[];
  education: { degree: string; school: string }[];
  certifications: string[];
  languages: string[];
  siteUrl: string;
}): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: opts.name,
    ...(opts.credentials ? { honorificSuffix: opts.credentials } : {}),
    jobTitle: opts.role,
    url: opts.url,
    ...(opts.image ? { image: opts.image } : {}),
    worksFor: { '@id': clinicId(opts.siteUrl) },
    knowsAbout: opts.specialties,
    knowsLanguage: opts.languages,
    alumniOf: opts.education.map((e) => ({ '@type': 'EducationalOrganization', name: e.school })),
    hasCredential: [
      ...opts.education.map((e) => ({ '@type': 'EducationalOccupationalCredential', credentialCategory: 'degree', name: e.degree })),
      ...opts.certifications.map((c) => ({ '@type': 'EducationalOccupationalCredential', credentialCategory: 'certification', name: c })),
    ],
  };
}

export function serviceSchema(opts: {
  name: string;
  description: string;
  url: string;
  image: string;
  category: string;
  priceFrom: number;
  prices: { label: string; amount: number; to?: number }[];
  siteUrl: string;
}): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name,
    description: opts.description,
    url: opts.url,
    image: opts.image,
    serviceType: opts.category,
    category: opts.category,
    provider: { '@id': clinicId(opts.siteUrl) },
    areaServed: { '@type': 'City', name: site.contact.address.locality },
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: site.currency,
      lowPrice: Math.min(opts.priceFrom, ...opts.prices.map((p) => p.amount)),
      highPrice: Math.max(...opts.prices.map((p) => p.to ?? p.amount)),
      offerCount: opts.prices.length,
      offers: opts.prices.map((p) => ({
        '@type': 'Offer',
        name: p.label,
        price: p.amount,
        priceCurrency: site.currency,
        url: opts.url,
        ...(p.to ? { priceSpecification: { '@type': 'PriceSpecification', minPrice: p.amount, maxPrice: p.to, priceCurrency: site.currency } } : {}),
      })),
    },
  };
}

export function membershipSchema(opts: { url: string; siteUrl: string; plans: { name: string; description: string; monthly: number }[] }): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: `${site.name} memberships`,
    url: opts.url,
    provider: { '@id': clinicId(opts.siteUrl) },
    itemListElement: opts.plans.map((p) => ({
      '@type': 'Offer',
      name: p.name,
      description: p.description,
      price: p.monthly,
      priceCurrency: site.currency,
      url: opts.url,
      seller: { '@id': clinicId(opts.siteUrl) },
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: p.monthly,
        priceCurrency: site.currency,
        billingDuration: 'P1M',
        unitText: 'MONTH',
      },
    })),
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
    publisher: { '@id': clinicId(opts.siteUrl) },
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

export function priceListSchema(opts: { url: string; siteUrl: string; items: { name: string; url: string; price: number; category: string }[] }): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: `${site.name} price list`,
    url: opts.url,
    provider: { '@id': clinicId(opts.siteUrl) },
    itemListElement: opts.items.map((item) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: item.name, url: item.url, category: item.category },
      priceSpecification: { '@type': 'PriceSpecification', minPrice: item.price, priceCurrency: site.currency },
    })),
  };
}
