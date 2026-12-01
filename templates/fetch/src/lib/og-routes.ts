/**
 * The list of pages that get a generated Open Graph image.
 * Static pages are declared here; collection pages are added automatically.
 * When you add a new top-level page, add an entry to `staticPages`.
 */
import { getCollection } from 'astro:content';
import { site } from '../site.config';
import type { OgCardOptions } from './og';
import { withoutBase } from './url';

export const staticPages: Record<string, OgCardOptions> = {
  index: {
    title: 'Friendly vet care for every paw, claw & feather.',
    kicker: 'Vets & grooming',
    subtitle: 'Neighbourhood vet clinic and grooming studio in Denver.',
    art: { species: 'dog', breed: 'floppy', coat: 'caramel', accent: 'chocolate', mood: 'happy', collar: 'sky', tile: 'sun', shape: 'circle' },
  },
  services: {
    title: 'Care for every kind of pet',
    kicker: 'Services',
    subtitle: 'Check-ups, vaccines, dental, surgery, diagnostics, grooming and boarding.',
    art: { species: 'cat', breed: 'tabby', coat: 'ginger', mood: 'smile', prop: 'stethoscope', collar: 'grass', tile: 'sky', shape: 'squircle' },
  },
  team: {
    title: 'Meet the crew (and their crew)',
    kicker: 'Our team',
    subtitle: 'Vets, nurses, groomers and the people on the front desk.',
    art: { species: 'dog', breed: 'pug', coat: 'cream', accent: 'black', mood: 'tongue', prop: 'bandana', collar: 'grass', tile: 'pink', shape: 'blob' },
  },
  'new-clients': {
    title: 'New here? Welcome to the pack.',
    kicker: 'New clients',
    subtitle: 'What to bring, forms to fill in and how your first visit works.',
    art: { species: 'rabbit', breed: 'lop', coat: 'cream', accent: 'caramel', muzzle: 'white', mood: 'happy', prop: 'hearts', tile: 'grass', shape: 'circle' },
  },
  'wellness-plans': {
    title: 'A year of check-ups, one easy monthly price',
    kicker: 'Wellness plans',
    subtitle: 'Puppy, kitten, adult and senior plans.',
    art: { species: 'dog', breed: 'pointy', coat: 'ginger', accent: 'ginger', muzzle: 'white', mood: 'happy', collar: 'sky', tile: 'tomato', shape: 'circle' },
  },
  book: {
    title: 'Book a visit',
    kicker: 'Appointments',
    subtitle: `Online booking, or call ${site.contact.phone}.`,
    art: { species: 'cat', breed: 'patched', coat: 'white', accent: 'charcoal', muzzle: 'white', mood: 'wink', collar: 'tomato', tile: 'sun', shape: 'squircle' },
  },
  emergency: {
    title: 'Pet emergency? Here’s what to do.',
    kicker: 'Emergencies',
    subtitle: `After hours: ${site.emergency.partner.name}, ${site.emergency.partner.phone}.`,
    art: { species: 'rabbit', breed: 'upright', coat: 'grey', mood: 'worried', prop: 'siren', tile: 'sun', shape: 'squircle' },
  },
  locations: {
    title: 'Two clinics, one big family',
    kicker: 'Locations',
    subtitle: 'Sunnyside Clinic and Northside Lodge, Denver.',
    art: { species: 'bird', breed: 'budgie', mood: 'happy', tile: 'tomato', shape: 'arch' },
  },
  journal: {
    title: 'The pet health library',
    kicker: 'Pet health',
    subtitle: 'Practical advice from our vets and nurses.',
    art: { species: 'cat', breed: 'plain', coat: 'black', accent: 'black', muzzle: 'charcoal', mood: 'curious', prop: 'glasses', tile: 'sun', shape: 'circle' },
  },
  reviews: {
    title: 'Happy tails',
    kicker: 'Reviews',
    subtitle: 'What clients say about Puddle Lane.',
    art: { species: 'guinea-pig', coat: 'caramel', accent: 'charcoal', muzzle: 'white', mood: 'happy', tile: 'lilac', shape: 'scallop' },
  },
  faq: {
    title: 'Questions & answers',
    kicker: 'FAQ',
    art: { species: 'bird', breed: 'cockatiel', coat: 'grey', accent: 'charcoal', muzzle: 'sun', mood: 'curious', tile: 'sky', shape: 'circle' },
  },
  about: {
    title: 'A neighbourhood vet since 2014',
    kicker: 'About us',
    subtitle: site.tagline,
    art: { species: 'tortoise', mood: 'happy', tile: 'sky', shape: 'blob' },
  },
  'legal/privacy': {
    title: 'Privacy policy',
    kicker: 'Legal',
    art: { species: 'cat', breed: 'plain', coat: 'grey', accent: 'charcoal', muzzle: 'white', mood: 'smug', collar: 'pink', tile: 'lilac', shape: 'circle' },
  },
  'legal/accessibility': {
    title: 'Accessibility statement',
    kicker: 'Legal',
    art: { species: 'dog', breed: 'fold', coat: 'golden', accent: 'caramel', mood: 'smile', collar: 'tomato', tile: 'grass', shape: 'circle' },
  },
};

export async function getOgEntries(): Promise<{ key: string; card: OgCardOptions }[]> {
  const entries = Object.entries(staticPages).map(([key, card]) => ({ key, card }));

  for (const service of await getCollection('services')) {
    entries.push({ key: `services/${service.id}`, card: { title: service.data.title, kicker: 'Services', subtitle: service.data.summary, art: service.data.art } });
  }
  for (const person of await getCollection('team')) {
    entries.push({
      key: `team/${person.id}`,
      card: { title: person.data.name, kicker: person.data.role, subtitle: person.data.summary, art: person.data.pets[0]?.art },
    });
  }
  for (const loc of await getCollection('locations')) {
    entries.push({
      key: `locations/${loc.id}`,
      card: {
        title: loc.data.name,
        kicker: loc.data.kind,
        subtitle: `${loc.data.street}, ${loc.data.locality} · ${loc.data.phone}`,
        art: { species: 'dog', breed: 'floppy', coat: 'white', accent: 'black', markings: true, mood: 'happy', collar: 'tomato', tile: loc.data.tile, shape: 'arch' },
      },
    });
  }
  for (const post of await getCollection('journal', ({ data }) => import.meta.env.DEV || !data.draft)) {
    entries.push({ key: `journal/${post.id}`, card: { title: post.data.title, kicker: post.data.category, art: post.data.art } });
  }
  return entries;
}

/** Map a page path to its OG image key: "/team/jane/" → "team/jane", "/" → "index". */
export function ogKeyFromPath(pathname: string): string {
  const trimmed = withoutBase(pathname).replace(/^\/+|\/+$/g, '');
  return trimmed || 'index';
}
