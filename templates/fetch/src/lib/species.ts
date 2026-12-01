/**
 * The species groups used to tag services, team interests, plans and articles,
 * and to filter the services page. Labels and the little illustrated chips
 * for each group are defined here.
 */
import type { Bright, PetOptions } from './pets';

export const speciesTags = ['dog', 'cat', 'small-pets', 'exotics'] as const;
export type SpeciesTag = (typeof speciesTags)[number];

export const speciesInfo: Record<SpeciesTag, { label: string; plural: string; blurb: string; art: PetOptions; tile: Bright }> = {
  dog: {
    label: 'Dog',
    plural: 'Dogs',
    blurb: 'Puppies to grey-muzzled seniors',
    art: { species: 'dog', breed: 'floppy', coat: 'caramel', accent: 'chocolate', mood: 'happy', collar: 'sky' },
    tile: 'sun',
  },
  cat: {
    label: 'Cat',
    plural: 'Cats',
    blurb: 'Cat-only rooms, quiet handling',
    art: { species: 'cat', breed: 'tabby', coat: 'ginger', mood: 'smile', collar: 'grass' },
    tile: 'sky',
  },
  'small-pets': {
    label: 'Small pet',
    plural: 'Small pets',
    blurb: 'Rabbits, guinea pigs, rats & more',
    art: { species: 'rabbit', breed: 'lop', coat: 'cream', accent: 'caramel', muzzle: 'white', mood: 'happy' },
    tile: 'grass',
  },
  exotics: {
    label: 'Exotic',
    plural: 'Exotics',
    blurb: 'Birds, tortoises & reptiles',
    art: { species: 'bird', breed: 'budgie', mood: 'curious' },
    tile: 'tomato',
  },
};

/** "dog" → "Dogs" */
export function speciesLabel(tag: SpeciesTag, plural = true): string {
  return plural ? speciesInfo[tag].plural : speciesInfo[tag].label;
}
