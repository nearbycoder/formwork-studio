/**
 * JSON-LD structured data builders (schema.org).
 * Search engines use these for rich results: opening hours, menus, events,
 * articles, FAQs and breadcrumbs.
 */
import type { CollectionEntry } from 'astro:content';
import { site } from '../site.config';
import { localIso } from './events';

type Json = Record<string, unknown>;

const address = () => ({
  '@type': 'PostalAddress',
  streetAddress: site.address.street,
  addressLocality: site.address.locality,
  addressRegion: site.address.region,
  postalCode: site.address.postalCode,
  addressCountry: site.address.country,
});

/** The restaurant itself — on the home and visit pages. */
export function restaurantSchema(opts: { siteUrl: string; image: string; menuUrls: string[] }): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    '@id': `${opts.siteUrl}#restaurant`,
    name: site.name,
    legalName: site.legalName,
    description: site.description,
    url: opts.siteUrl,
    image: opts.image,
    telephone: site.contact.phone,
    email: site.contact.email,
    address: address(),
    ...(site.address.geo ? { geo: { '@type': 'GeoCoordinates', ...site.address.geo } } : {}),
    servesCuisine: [...site.cuisine],
    priceRange: site.priceRange,
    currenciesAccepted: site.currency,
    acceptsReservations: site.reservations.url || true,
    hasMenu: opts.menuUrls,
    foundingDate: String(site.founded),
    openingHoursSpecification: site.services.map((s) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: s.days.map((d) => `https://schema.org/${d}`),
      opens: s.opens,
      closes: s.closes,
    })),
    sameAs: site.social.map((s) => s.href),
  };
}

const dietMap = site.dietary as Record<string, { diet: string }>;

/** A full menu: sections, items, prices and diets — on each menu page. */
export function menuSchema(menu: CollectionEntry<'menus'>, opts: { url: string; siteUrl: string }): Json {
  const offer = (price: number | string | undefined, name?: string) =>
    typeof price === 'number'
      ? { '@type': 'Offer', ...(name ? { name } : {}), price: price.toFixed(2), priceCurrency: site.currency }
      : undefined;
  return {
    '@context': 'https://schema.org',
    '@type': 'Menu',
    name: `${site.name} — ${menu.data.title}`,
    description: menu.data.summary,
    url: opts.url,
    inLanguage: site.lang,
    provider: { '@id': `${opts.siteUrl}#restaurant` },
    hasMenuSection: menu.data.sections.map((section) => ({
      '@type': 'MenuSection',
      name: section.title,
      ...(section.note ? { description: section.note } : {}),
      hasMenuItem: section.items.map((item) => {
        const offers = (item.prices ? Object.entries(item.prices).map(([label, p]) => offer(p, label)) : [offer(item.price)]).filter(Boolean);
        const diets = item.tags.map((t) => dietMap[t]?.diet).filter(Boolean);
        const description = [item.producer, item.origin, item.vintage, item.description].filter(Boolean).join(' · ');
        return {
          '@type': 'MenuItem',
          name: item.name,
          ...(description ? { description } : {}),
          ...(offers.length ? { offers: offers.length === 1 ? offers[0] : offers } : {}),
          ...(diets.length ? { suitableForDiet: diets } : {}),
        };
      }),
    })),
  };
}

/** A dated event (tastings, supper clubs) — on each event page. */
export function eventSchema(event: CollectionEntry<'events'>, opts: { url: string; siteUrl: string; image: string }): Json | null {
  const { data } = event;
  if (!data.date) return null;
  const status = {
    'on-sale': 'https://schema.org/InStock',
    'few-left': 'https://schema.org/LimitedAvailability',
    'sold-out': 'https://schema.org/SoldOut',
    cancelled: 'https://schema.org/Discontinued',
  }[data.status];
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: data.title,
    description: data.summary,
    url: opts.url,
    image: opts.image,
    startDate: localIso(data.date, data.start ?? '18:00'),
    ...(data.end ? { endDate: localIso(data.date, data.end) } : {}),
    eventStatus: data.status === 'cancelled' ? 'https://schema.org/EventCancelled' : 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Restaurant',
      '@id': `${opts.siteUrl}#restaurant`,
      name: site.name,
      address: address(),
    },
    organizer: { '@type': 'Organization', name: site.name, url: opts.siteUrl },
    ...(data.price !== undefined
      ? {
          offers: {
            '@type': 'Offer',
            price: data.price.toFixed(2),
            priceCurrency: site.currency,
            availability: status,
            url: data.ticketUrl ?? opts.url,
          },
        }
      : {}),
    ...(data.seats ? { maximumAttendeeCapacity: data.seats } : {}),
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
    publisher: { '@type': 'Organization', name: site.name, url: opts.siteUrl },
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
