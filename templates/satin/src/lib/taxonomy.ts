/**
 * Treatment categories and skin concerns.
 *
 * Categories group the treatment menu; concerns power the "filter by concern"
 * controls on /treatments/. Treatment files reference both by key, and the
 * schemas in content.config.ts only accept keys listed here — so add a new
 * category or concern here first, then use it in your content.
 */

export const categories = [
  {
    key: 'injectables',
    label: 'Injectables',
    intro: 'Wrinkle relaxers, fillers and collagen stimulators, placed with a light hand by our physician and nurse injectors.',
    art: 'droplets',
  },
  {
    key: 'lasers-and-light',
    label: 'Lasers & Light',
    intro: 'Energy-based treatments for tone, texture, redness and unwanted hair, matched carefully to your skin type.',
    art: 'ripple',
  },
  {
    key: 'facials-and-peels',
    label: 'Facials & Peels',
    intro: 'Medical-grade facials, peels and microneedling for clarity, glow and the long-term health of your skin.',
    art: 'petals',
  },
  {
    key: 'body',
    label: 'Body',
    intro: 'Non-surgical contouring, tightening and lymphatic treatments for the body, with no time away from life.',
    art: 'silk',
  },
  {
    key: 'wellness',
    label: 'Wellness',
    intro: 'Skin-health consultations and supportive therapies that look after the whole of you, not just the surface.',
    art: 'pearls',
  },
] as const;

export type CategoryKey = (typeof categories)[number]['key'];
export const categoryKeys = categories.map((c) => c.key) as [CategoryKey, ...CategoryKey[]];

export function category(key: CategoryKey) {
  return categories.find((c) => c.key === key)!;
}

export const concerns = [
  { key: 'fine-lines', label: 'Fine lines & wrinkles' },
  { key: 'volume', label: 'Volume & contour' },
  { key: 'texture', label: 'Texture & scarring' },
  { key: 'pigmentation', label: 'Sun spots & pigment' },
  { key: 'redness', label: 'Redness & flushing' },
  { key: 'firmness', label: 'Laxity & firmness' },
  { key: 'glow', label: 'Dullness & hydration' },
  { key: 'congestion', label: 'Breakouts & pores' },
  { key: 'hair', label: 'Unwanted hair' },
  { key: 'body', label: 'Body contour' },
  { key: 'wellbeing', label: 'Rest & wellbeing' },
] as const;

export type ConcernKey = (typeof concerns)[number]['key'];
export const concernKeys = concerns.map((c) => c.key) as [ConcernKey, ...ConcernKey[]];

export function concernLabel(key: ConcernKey): string {
  return concerns.find((c) => c.key === key)?.label ?? key;
}
