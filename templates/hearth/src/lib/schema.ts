/**
 * JSON-LD structured data builders (schema.org).
 * Search engines use these to understand the practice, its clinicians,
 * services, FAQs and journal articles.
 */
import { site } from '../site.config';

type Json = Record<string, unknown>;

const DAY_URL = 'https://schema.org/';

export function practiceSchema(opts: {
  siteUrl: string;
  services: { name: string; description: string; url: string; fee: number; unit: string }[];
  clinicians: { name: string; url: string }[];
  logo?: string;
}): Json {
  const a = site.address;
  return {
    '@context': 'https://schema.org',
    '@type': site.schema.type,
    '@id': `${opts.siteUrl}#practice`,
    name: site.legalName,
    alternateName: site.name,
    description: site.description,
    url: opts.siteUrl,
    telephone: site.contact.phone,
    email: site.contact.email,
    foundingDate: String(site.founded),
    priceRange: site.schema.priceRange,
    currenciesAccepted: site.currency,
    ...(opts.logo ? { logo: opts.logo, image: opts.logo } : {}),
    address: {
      '@type': 'PostalAddress',
      streetAddress: a.street,
      addressLocality: a.locality,
      addressRegion: a.region,
      postalCode: a.postalCode,
      addressCountry: a.country,
    },
    areaServed: [site.serviceArea.inPerson, ...site.serviceArea.online].map((name) => ({ '@type': 'AdministrativeArea', name })),
    openingHoursSpecification: site.openingHours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days.map((d) => `${DAY_URL}${d}`),
      opens: h.opens,
      closes: h.closes,
    })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Services',
      itemListElement: opts.services.map((s) => ({
        '@type': 'Offer',
        price: s.fee,
        priceCurrency: site.currency,
        description: s.unit,
        itemOffered: { '@type': 'Service', name: s.name, description: s.description, url: s.url },
      })),
    },
    employee: opts.clinicians.map((c) => ({ '@type': 'Person', name: c.name, url: c.url })),
    sameAs: site.social.map((s) => s.href),
  };
}

export function personSchema(opts: {
  name: string;
  credentials: string;
  role: string;
  url: string;
  image?: string;
  email?: string;
  description: string;
  licenses: { title: string; state: string; number: string }[];
  education: string[];
  knowsAbout: string[];
  languages: string[];
  siteUrl: string;
}): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: opts.name,
    ...(opts.credentials ? { honorificSuffix: opts.credentials } : {}),
    jobTitle: opts.role,
    description: opts.description,
    url: opts.url,
    ...(opts.email ? { email: `mailto:${opts.email}` } : {}),
    ...(opts.image ? { image: opts.image } : {}),
    worksFor: { '@id': `${opts.siteUrl}#practice` },
    knowsAbout: opts.knowsAbout,
    knowsLanguage: opts.languages,
    hasCredential: opts.licenses.map((l) => ({
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'license',
      name: `${l.title} (${l.state})`,
      identifier: l.number,
      recognizedBy: { '@type': 'Organization', name: `${l.state} licensing board` },
    })),
    alumniOf: opts.education.map((e) => ({ '@type': 'EducationalOrganization', name: e.split(', ').slice(-1)[0] })),
  };
}

export function serviceSchema(opts: {
  name: string;
  description: string;
  url: string;
  fee: number;
  unit: string;
  siteUrl: string;
}): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name,
    description: opts.description,
    url: opts.url,
    serviceType: opts.name,
    provider: { '@id': `${opts.siteUrl}#practice` },
    areaServed: [site.serviceArea.inPerson, ...site.serviceArea.online],
    offers: {
      '@type': 'Offer',
      price: opts.fee,
      priceCurrency: site.currency,
      description: opts.unit,
    },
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
    publisher: { '@id': `${opts.siteUrl}#practice` },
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
