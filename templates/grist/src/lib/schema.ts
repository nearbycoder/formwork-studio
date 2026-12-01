/**
 * JSON-LD structured data builders (schema.org).
 * Search engines use these to understand the business, its drinks, events,
 * articles, FAQs and breadcrumbs.
 */
import { site } from '../site.config';

type Json = Record<string, unknown>;

const dayUrl = (day: string) => `https://schema.org/${day}`;

/** The business itself: Brewery / Distillery / Winery (LocalBusiness subtypes). */
export function businessSchema(siteUrl: string, image: string, logo?: string): Json {
  const a = site.address;
  return {
    '@context': 'https://schema.org',
    '@type': site.schema.types.length === 1 ? site.schema.types[0] : [...site.schema.types],
    '@id': `${siteUrl}#business`,
    name: site.legalName,
    alternateName: site.name,
    description: site.description,
    url: siteUrl,
    image,
    ...(logo ? { logo } : {}),
    telephone: site.contact.phone,
    email: site.contact.email,
    foundingDate: String(site.founded),
    priceRange: site.schema.priceRange,
    currenciesAccepted: site.currency,
    address: {
      '@type': 'PostalAddress',
      streetAddress: a.street,
      addressLocality: a.locality,
      addressRegion: a.region,
      postalCode: a.postalCode,
      addressCountry: a.country,
    },
    ...(a.geo ? { geo: { '@type': 'GeoCoordinates', latitude: a.geo.latitude, longitude: a.geo.longitude } } : {}),
    hasMap: a.mapUrl,
    openingHoursSpecification: site.openingHours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days.map(dayUrl),
      opens: h.opens,
      closes: h.closes,
    })),
    sameAs: site.social.map((s) => s.href),
  };
}

export function productSchema(opts: {
  name: string;
  description: string;
  url: string;
  image: string;
  category: string;
  abv: number;
  ibu?: number;
  awards: string[];
  price?: { amount: number; unit: string };
  siteUrl: string;
}): Json {
  const properties = [
    { '@type': 'PropertyValue', name: 'Alcohol by volume', value: opts.abv, unitText: '%' },
    ...(opts.ibu !== undefined ? [{ '@type': 'PropertyValue', name: 'International Bitterness Units', value: opts.ibu }] : []),
  ];
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: opts.name,
    description: opts.description,
    url: opts.url,
    image: opts.image,
    category: opts.category,
    brand: { '@type': 'Brand', name: site.name },
    manufacturer: { '@id': `${opts.siteUrl}#business` },
    additionalProperty: properties,
    ...(opts.awards.length ? { award: opts.awards } : {}),
    ...(opts.price
      ? {
          offers: {
            '@type': 'Offer',
            price: opts.price.amount.toFixed(2),
            priceCurrency: site.currency,
            availability: 'https://schema.org/InStoreOnly',
            url: opts.url,
            seller: { '@id': `${opts.siteUrl}#business` },
          },
        }
      : {}),
  };
}

const eventTypes: Record<string, string> = {
  Music: 'MusicEvent',
  Food: 'FoodEvent',
  Class: 'EducationEvent',
  Community: 'SocialEvent',
  Release: 'Event',
  Tour: 'Event',
  Market: 'SaleEvent',
};

export function eventSchema(opts: {
  name: string;
  description: string;
  url: string;
  image: string;
  start: Date;
  end?: Date;
  category: string;
  location: string;
  price: number;
  ticketUrl?: string;
  siteUrl: string;
}): Json {
  const a = site.address;
  return {
    '@context': 'https://schema.org',
    '@type': eventTypes[opts.category] ?? 'Event',
    name: opts.name,
    description: opts.description,
    url: opts.url,
    image: opts.image,
    startDate: opts.start.toISOString(),
    ...(opts.end ? { endDate: opts.end.toISOString() } : {}),
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      name: `${opts.location}, ${site.name}`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: a.street,
        addressLocality: a.locality,
        addressRegion: a.region,
        postalCode: a.postalCode,
        addressCountry: a.country,
      },
    },
    organizer: { '@id': `${opts.siteUrl}#business`, name: site.legalName, url: opts.siteUrl },
    offers: {
      '@type': 'Offer',
      price: opts.price.toFixed(2),
      priceCurrency: site.currency,
      availability: 'https://schema.org/InStock',
      url: opts.ticketUrl ?? opts.url,
      validFrom: new Date(opts.start.getTime() - 60 * 24 * 3600 * 1000).toISOString(),
    },
    isAccessibleForFree: opts.price === 0,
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
    author: { '@type': 'Person', name: opts.authorName },
    publisher: { '@id': `${opts.siteUrl}#business` },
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
