/**
 * JSON-LD structured data builders (schema.org).
 * Search engines use these to understand the studio, its projects and articles.
 */
import { site } from '../site.config';

type Json = Record<string, unknown>;

/** The studio as an Organization + ProfessionalService (a kind of LocalBusiness). */
export function studioSchema(siteUrl: string, opts: { logo?: string; image?: string; founders?: string[]; employees?: { name: string; role: string }[] } = {}): Json {
  const a = site.address;
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    '@id': `${siteUrl}#studio`,
    name: site.legalName,
    alternateName: site.name,
    description: site.description,
    url: siteUrl,
    telephone: site.contact.phone,
    email: site.contact.email,
    foundingDate: String(site.founded),
    ...(opts.logo ? { logo: opts.logo } : {}),
    ...(opts.image ? { image: opts.image } : {}),
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${a.building}, ${a.street}`,
      addressLocality: a.locality,
      addressRegion: a.region,
      postalCode: a.postalCode,
      addressCountry: a.country,
    },
    openingHours: 'Mo-Fr 09:00-17:30',
    knowsAbout: ['Architecture', 'Interior design', 'Feasibility studies', 'Planning applications'],
    ...(opts.founders?.length ? { founder: opts.founders.map((name) => ({ '@type': 'Person', name })) } : {}),
    ...(opts.employees?.length ? { employee: opts.employees.map((p) => ({ '@type': 'Person', name: p.name, jobTitle: p.role })) } : {}),
    sameAs: site.social.map((s) => s.href),
  };
}

export function projectSchema(opts: {
  title: string;
  description: string;
  url: string;
  image: string;
  year: number;
  location: string;
  typology: string;
  status: string;
  client: string;
  area: { sqm: number; sqft: number };
  awards: string[];
  contributors: { role: string; name: string }[];
  siteUrl: string;
}): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: opts.title,
    headline: opts.title,
    description: opts.description,
    url: opts.url,
    image: opts.image,
    dateCreated: String(opts.year),
    genre: opts.typology,
    creativeWorkStatus: opts.status,
    creator: { '@id': `${opts.siteUrl}#studio` },
    copyrightHolder: { '@id': `${opts.siteUrl}#studio` },
    locationCreated: { '@type': 'Place', name: opts.location },
    funder: { '@type': 'Organization', name: opts.client },
    size: `${opts.area.sqm} m²`,
    ...(opts.awards.length ? { award: opts.awards } : {}),
    contributor: opts.contributors.map((c) => ({ '@type': 'Organization', name: c.name, description: c.role })),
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
  section?: string;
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
    ...(opts.section ? { articleSection: opts.section } : {}),
    author: { '@type': 'Person', name: opts.authorName, url: opts.authorUrl },
    publisher: { '@id': `${opts.siteUrl}#studio` },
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
