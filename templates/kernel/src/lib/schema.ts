/**
 * JSON-LD structured data builders (schema.org).
 * Search engines use these to understand the company, the product and its
 * pricing, articles, docs, FAQs, breadcrumbs and job openings.
 */
import { site } from '../site.config';

type Json = Record<string, unknown>;

export function organizationSchema(siteUrl: string, logo: string): Json {
  const a = site.contact.address;
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteUrl}#organization`,
    name: site.legalName,
    alternateName: site.name,
    description: site.description,
    url: siteUrl,
    logo,
    foundingDate: String(site.founded),
    email: site.contact.salesEmail,
    telephone: site.contact.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: a.street,
      addressLocality: a.locality,
      addressRegion: a.region,
      postalCode: a.postalCode,
      addressCountry: a.country,
    },
    contactPoint: [
      { '@type': 'ContactPoint', contactType: 'sales', email: site.contact.salesEmail, telephone: site.contact.phone },
      { '@type': 'ContactPoint', contactType: 'technical support', email: site.contact.supportEmail },
    ],
    sameAs: site.social.map((s) => s.href),
  };
}

export function websiteSchema(siteUrl: string): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}#website`,
    name: site.name,
    url: siteUrl,
    publisher: { '@id': `${siteUrl}#organization` },
    inLanguage: site.lang,
  };
}

export interface PlanOffer {
  name: string;
  description: string;
  priceMonthly: number | null;
  priceAnnual: number | null;
}

/** The product, with one Offer per priced plan (custom-priced plans are omitted). */
export function softwareApplicationSchema(opts: { siteUrl: string; url: string; image: string; plans: PlanOffer[] }): Json {
  const offers = opts.plans
    .filter((p) => p.priceMonthly !== null)
    .map((p) => ({
      '@type': 'Offer',
      name: `${site.name} ${p.name}`,
      description: p.description,
      price: String(p.priceMonthly),
      priceCurrency: site.pricing.currency,
      url: opts.url,
      category: p.priceMonthly === 0 ? 'free' : 'subscription',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: String(p.priceMonthly),
        priceCurrency: site.pricing.currency,
        unitCode: 'MON',
        referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' },
      },
    }));
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `${opts.siteUrl}#software`,
    name: site.name,
    description: site.description,
    url: opts.siteUrl,
    image: opts.image,
    applicationCategory: site.product.applicationCategory,
    operatingSystem: site.product.operatingSystem,
    softwareVersion: site.product.version,
    publisher: { '@id': `${opts.siteUrl}#organization` },
    offers,
  };
}

export function articleSchema(opts: {
  type?: 'Article' | 'BlogPosting' | 'TechArticle';
  title: string;
  description: string;
  url: string;
  image: string;
  datePublished?: Date;
  dateModified?: Date;
  authorName?: string;
  siteUrl: string;
}): Json {
  return {
    '@context': 'https://schema.org',
    '@type': opts.type ?? 'Article',
    headline: opts.title,
    description: opts.description,
    url: opts.url,
    image: opts.image,
    ...(opts.datePublished ? { datePublished: opts.datePublished.toISOString() } : {}),
    ...(opts.datePublished || opts.dateModified
      ? { dateModified: (opts.dateModified ?? opts.datePublished)!.toISOString() }
      : {}),
    author: opts.authorName ? { '@type': 'Person', name: opts.authorName } : { '@id': `${opts.siteUrl}#organization` },
    publisher: { '@id': `${opts.siteUrl}#organization` },
    mainEntityOfPage: opts.url,
    inLanguage: site.lang,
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

export function jobPostingSchema(opts: {
  title: string;
  description: string;
  url: string;
  datePosted: Date;
  validThrough?: Date;
  employmentType: string;
  remote: boolean;
  location: string;
  salary?: { min: number; max: number; currency: string };
  siteUrl: string;
}): Json {
  const a = site.contact.address;
  return {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: opts.title,
    description: opts.description,
    url: opts.url,
    datePosted: opts.datePosted.toISOString().slice(0, 10),
    ...(opts.validThrough ? { validThrough: opts.validThrough.toISOString() } : {}),
    employmentType: opts.employmentType.toUpperCase().replace(/-/g, '_'),
    hiringOrganization: { '@type': 'Organization', name: site.legalName, sameAs: opts.siteUrl },
    ...(opts.remote
      ? { jobLocationType: 'TELECOMMUTE', applicantLocationRequirements: { '@type': 'Country', name: opts.location } }
      : {
          jobLocation: {
            '@type': 'Place',
            address: {
              '@type': 'PostalAddress',
              streetAddress: a.street,
              addressLocality: a.locality,
              addressRegion: a.region,
              postalCode: a.postalCode,
              addressCountry: a.country,
            },
          },
        }),
    ...(opts.salary
      ? {
          baseSalary: {
            '@type': 'MonetaryAmount',
            currency: opts.salary.currency,
            value: { '@type': 'QuantitativeValue', minValue: opts.salary.min, maxValue: opts.salary.max, unitText: 'YEAR' },
          },
        }
      : {}),
  };
}
