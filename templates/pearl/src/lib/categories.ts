/**
 * Treatment categories.
 *
 * The keys are the values allowed in each treatment's `category` frontmatter
 * field. Labels and descriptions appear on the treatments index, the filter
 * chips and the price list. `tone` picks the card colour ('brand' or 'warm').
 * To add a category, add an entry here — the filter and price list pick it up.
 */
export const treatmentCategories = {
  general: {
    label: 'General & preventive',
    short: 'General',
    description: 'Checkups, cleans, fillings and the everyday care that keeps small problems small.',
    tone: 'brand',
  },
  cosmetic: {
    label: 'Cosmetic',
    short: 'Cosmetic',
    description: 'Whitening, bonding and veneers, designed around your face and your smile.',
    tone: 'warm',
  },
  orthodontics: {
    label: 'Orthodontics',
    short: 'Orthodontics',
    description: 'Clear aligners and braces for teens and adults, planned with a 3D scan.',
    tone: 'brand',
  },
  implants: {
    label: 'Implants & restorative',
    short: 'Implants',
    description: 'Implants, crowns and bridges that look, feel and work like your own teeth.',
    tone: 'warm',
  },
  emergency: {
    label: 'Emergency care',
    short: 'Emergency',
    description: 'Same-day help for toothache, swelling and broken teeth.',
    tone: 'warm',
  },
} as const;

export type TreatmentCategory = keyof typeof treatmentCategories;
export const categoryKeys = Object.keys(treatmentCategories) as [TreatmentCategory, ...TreatmentCategory[]];
