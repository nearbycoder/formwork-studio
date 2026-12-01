/**
 * JSON-LD structured data builders (schema.org).
 * Search engines use these to understand the venue, its spaces, the journal
 * and the FAQ. The venue is an EventVenue with its capacity, address and amenities.
 */
import { site } from '../site.config';

type Json = Record<string, unknown>;

const address = () => ({
  '@type': 'PostalAddress',
  streetAddress: site.address.street,
  addressLocality: site.address.locality,
  addressRegion: site.address.region,
  postalCode: site.address.postalCode,
  addressCountry: site.address.country,
});

const amenities = (list: readonly string[]) =>
  list.map((name) => ({ '@type': 'LocationFeatureSpecification', name, value: true }));

export interface SpaceSummary {
  name: string;
  url: string;
  maximumAttendeeCapacity: number;
}

/** The whole estate. Pass the spaces to list them as `containsPlace`. */
export function eventVenueSchema(siteUrl: string, opts: { image?: string; spaces?: SpaceSummary[] } = {}): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'EventVenue',
    '@id': `${siteUrl}#venue`,
    name: site.name,
    alternateName: site.legalName,
    description: site.description,
    url: siteUrl,
    telephone: site.contact.phone,
    ...(opts.image ? { image: opts.image } : {}),
    address: address(),
    maximumAttendeeCapacity: site.capacity.max,
    amenityFeature: amenities(site.amenities),
    publicAccess: false,
    ...(opts.spaces?.length
      ? {
          containsPlace: opts.spaces.map((s) => ({
            '@type': 'EventVenue',
            name: s.name,
            url: s.url,
            maximumAttendeeCapacity: s.maximumAttendeeCapacity,
          })),
        }
      : {}),
    sameAs: site.social.map((s) => s.href),
  };
}

/** A single space, contained in the estate. */
export function spaceSchema(opts: {
  name: string;
  description: string;
  url: string;
  image: string;
  capacity: number;
  area: number;
  features: string[];
  siteUrl: string;
}): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'EventVenue',
    name: `${opts.name} at ${site.name}`,
    description: opts.description,
    url: opts.url,
    image: opts.image,
    maximumAttendeeCapacity: opts.capacity,
    additionalProperty: [{ '@type': 'PropertyValue', name: 'Floor area', value: opts.area, unitCode: 'FTK', unitText: 'sq ft' }],
    amenityFeature: amenities(opts.features),
    address: address(),
    containedInPlace: { '@id': `${opts.siteUrl}#venue` },
  };
}

export function articleSchema(opts: {
  title: string;
  description: string;
  url: string;
  image: string;
  datePublished: Date;
  dateModified?: Date;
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
    author: { '@type': 'Organization', name: site.name, url: opts.siteUrl },
    publisher: { '@type': 'Organization', name: site.legalName, url: opts.siteUrl },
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

/** Packages as an offer catalogue, each priced from its lowest venue fee. */
export function offerCatalogSchema(siteUrl: string, pageUrl: string, offers: { name: string; description: string; price: number }[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: `${site.name} packages`,
    url: pageUrl,
    itemListElement: offers.map((o) => ({
      '@type': 'Offer',
      name: o.name,
      description: o.description,
      url: pageUrl,
      priceSpecification: { '@type': 'PriceSpecification', minPrice: o.price, priceCurrency: site.currency },
      itemOffered: { '@type': 'Service', name: o.name, description: o.description, provider: { '@type': 'Organization', name: site.legalName, url: siteUrl } },
    })),
  };
}
