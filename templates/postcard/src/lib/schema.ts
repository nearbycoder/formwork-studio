/**
 * JSON-LD structured data builders (schema.org).
 * Search engines use these to understand the hotel, its rooms, restaurant,
 * offers, FAQs and articles. Values come from site.config.ts and the content
 * collections, so you rarely need to edit this file.
 */
import { site } from '../site.config';
import { schemaDays } from './format';

type Json = Record<string, unknown>;

export const hotelId = (siteUrl: string) => `${siteUrl}#hotel`;

const postalAddress = () => ({
  '@type': 'PostalAddress',
  streetAddress: site.address.street,
  addressLocality: site.address.locality,
  addressRegion: site.address.region,
  postalCode: site.address.postalCode,
  addressCountry: site.address.country,
});

export function hotelSchema(siteUrl: string, image: string): Json {
  const { hotel } = site;
  return {
    '@context': 'https://schema.org',
    '@type': 'Hotel',
    '@id': hotelId(siteUrl),
    name: site.name,
    legalName: site.legalName,
    description: site.description,
    url: siteUrl,
    image,
    telephone: site.contact.phone,
    email: site.contact.email,
    foundingDate: String(site.founded),
    address: postalAddress(),
    geo: { '@type': 'GeoCoordinates', latitude: site.address.latitude, longitude: site.address.longitude },
    checkinTime: hotel.checkIn,
    checkoutTime: hotel.checkOut,
    numberOfRooms: hotel.numberOfRooms,
    priceRange: hotel.priceRange,
    petsAllowed: hotel.petsAllowed,
    currenciesAccepted: site.currency,
    availableLanguage: hotel.languages,
    amenityFeature: hotel.amenities.map((name) => ({ '@type': 'LocationFeatureSpecification', name, value: true })),
    ...(hotel.starRating > 0 ? { starRating: { '@type': 'Rating', ratingValue: hotel.starRating } } : {}),
    sameAs: site.social.map((s) => s.href),
  };
}

const BED_TYPES: Record<string, string> = { King: 'King', Queen: 'Queen', Double: 'Double', Twin: 'Twin', 'Sofa bed': 'Sofa bed', Bunk: 'Bunk bed' };

export function hotelRoomSchema(opts: {
  name: string;
  description: string;
  url: string;
  image: string;
  size: number;
  beds: { type: string; count: number }[];
  occupancy: { adults: number; children: number };
  amenities: string[];
  rateFrom: number;
  bookingUrl: string;
  siteUrl: string;
}): Json {
  return {
    '@context': 'https://schema.org',
    // HotelRoom + Product lets the room carry an Offer (schema.org's hotel guidance).
    '@type': ['HotelRoom', 'Product'],
    name: opts.name,
    description: opts.description,
    url: opts.url,
    image: opts.image,
    containedInPlace: { '@id': hotelId(opts.siteUrl) },
    bed: opts.beds.map((b) => ({ '@type': 'BedDetails', numberOfBeds: b.count, typeOfBed: BED_TYPES[b.type] ?? b.type })),
    occupancy: { '@type': 'QuantitativeValue', maxValue: opts.occupancy.adults + opts.occupancy.children, unitCode: 'C62' },
    floorSize: { '@type': 'QuantitativeValue', value: opts.size, unitCode: 'MTK' },
    amenityFeature: opts.amenities.map((name) => ({ '@type': 'LocationFeatureSpecification', name, value: true })),
    offers: {
      '@type': 'Offer',
      url: opts.bookingUrl,
      price: opts.rateFrom,
      priceCurrency: site.currency,
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: opts.rateFrom,
        priceCurrency: site.currency,
        unitCode: 'DAY',
        unitText: 'night',
      },
      seller: { '@id': hotelId(opts.siteUrl) },
    },
  };
}

export function restaurantSchema(opts: {
  name: string;
  kind: 'Restaurant' | 'Bar' | 'Café';
  description: string;
  url: string;
  image: string;
  cuisine: string[];
  hours: { days: string[]; opens: string; closes: string }[];
  menu: { title: string; items: { name: string; description?: string; price?: number; diet: string[] }[] }[];
  siteUrl: string;
}): Json {
  const diets: Record<string, string> = { v: 'https://schema.org/VegetarianDiet', vg: 'https://schema.org/VeganDiet', gf: 'https://schema.org/GlutenFreeDiet' };
  return {
    '@context': 'https://schema.org',
    '@type': opts.kind === 'Bar' ? 'BarOrPub' : opts.kind === 'Café' ? 'CafeOrCoffeeShop' : 'Restaurant',
    name: opts.name,
    description: opts.description,
    url: opts.url,
    image: opts.image,
    servesCuisine: opts.cuisine,
    telephone: site.contact.phone,
    address: postalAddress(),
    containedInPlace: { '@id': hotelId(opts.siteUrl) },
    acceptsReservations: true,
    openingHoursSpecification: opts.hours.map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: schemaDays(h.days), opens: h.opens, closes: h.closes })),
    ...(opts.menu.length
      ? {
          hasMenu: {
            '@type': 'Menu',
            name: `${opts.name} sample menu`,
            hasMenuSection: opts.menu.map((section) => ({
              '@type': 'MenuSection',
              name: section.title,
              hasMenuItem: section.items.map((item) => ({
                '@type': 'MenuItem',
                name: item.name,
                ...(item.description ? { description: item.description } : {}),
                ...(item.price !== undefined ? { offers: { '@type': 'Offer', price: item.price, priceCurrency: site.currency } } : {}),
                ...(item.diet.filter((d) => diets[d]).length ? { suitableForDiet: item.diet.filter((d) => diets[d]).map((d) => diets[d]) } : {}),
              })),
            })),
          },
        }
      : {}),
  };
}

export function offerCatalogSchema(opts: {
  name: string;
  url: string;
  siteUrl: string;
  offers: { name: string; description: string; url: string; validFrom?: Date; validTo?: Date }[];
}): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: opts.name,
    url: opts.url,
    itemListElement: opts.offers.map((o) => ({
      '@type': 'Offer',
      name: o.name,
      description: o.description,
      url: o.url,
      ...(o.validFrom ? { validFrom: o.validFrom.toISOString().slice(0, 10) } : {}),
      ...(o.validTo ? { validThrough: o.validTo.toISOString().slice(0, 10) } : {}),
      offeredBy: { '@id': hotelId(opts.siteUrl) },
    })),
  };
}

export function experienceSchema(opts: { name: string; description: string; url: string; image: string; price?: number; siteUrl: string }): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: opts.name,
    description: opts.description,
    url: opts.url,
    image: opts.image,
    provider: { '@id': hotelId(opts.siteUrl) },
    ...(opts.price !== undefined ? { offers: { '@type': 'Offer', price: opts.price, priceCurrency: site.currency, url: opts.url } } : {}),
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
    publisher: { '@id': hotelId(opts.siteUrl) },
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
