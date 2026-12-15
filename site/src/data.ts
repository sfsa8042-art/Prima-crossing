// Content for the unofficial concept. Every fact cites research/SOURCES.json ids.
// Unknowns use [[PLACEHOLDER: …]] and match a client question in PROJECT_STATE.md.

export const BUSINESS = {
  name: 'Kustom Tires',
  legalName: 'Kustom Tires LLC', // S1, S6
  phoneDisplay: '(800) 499-4169', // S0, S6 — not on current website; client to confirm
  phoneHref: 'tel:+18004994169',
  shopUrl: 'https://www.kustomtires.com/collections/all', // S1c
  facebookUrl: 'https://www.facebook.com/kustomtires/', // S9 — title "Kustom Tires LLC | Scottsdale AZ"
  city: 'Scottsdale, Arizona', // S0, S5, S9
  serviceArea: ['Phoenix', 'Glendale', 'Goodyear', 'Peoria', 'Tempe', 'Scottsdale', 'Mesa'], // S6
  since: 2017, // S6 business started 1/10/2017 (listed, not shown as a claim on the page)
}

// Colors as named in the store's variants (S2). Hex values are approximations [Proposal].
export const COLORS = [
  { name: 'Mustard', hex: '#D4A017' },
  { name: 'Silver', hex: '#B9BDC4' },
  { name: 'Yellow', hex: '#F2D22E' },
  { name: 'Green', hex: '#1F9D55' },
  { name: 'Orange', hex: '#EE7D1B' },
  { name: 'Pink', hex: '#EC6FA6' },
  { name: 'Purple', hex: '#7A4DC8' },
  { name: 'Blue', hex: '#2F6EDF' },
  { name: 'Red', hex: '#D3261F' },
  { name: 'White', hex: '#FFFFFF' },
] as const
export type ColorName = (typeof COLORS)[number]['name']

export const STYLES = [
  { id: 'stripe', label: 'Whitewall with stripe', spec: '5/8" whitewall with a 1/4" colored stripe', usesColor: true },
  { id: 'solid', label: 'Solid color band', spec: 'One solid color around the existing whitewall', usesColor: true },
  { id: 'enlarged', label: 'Enlarged whitewall', spec: 'Whitewall enlarged to 1-1/8"', usesColor: false },
] as const
export type StyleId = (typeof STYLES)[number]['id']

// Price register, observed 2026-12-15 (S2). Copied exactly as published. Availability notes from the store grid/variants (S1, S2).
export const PRICE_OBSERVED = '15 Dec 2026'
export const SETS = [
  { size: '155/80R13', tire: 'Travelstar', style: '5/8" whitewall with 1/4" colored stripe, 10 colors', price: 550, styleId: 'stripe',
    url: 'https://www.kustomtires.com/products/4-13-travelstar-155-80-13-1558013-custom-whitewalls-with-mustard-and-mayo', note: 'Mustard was listed as unavailable when observed.' },
  { size: '155/80R13', tire: 'Vemon Power', style: 'Colored stripes, 10 colors', price: 580, styleId: 'stripe',
    url: 'https://www.kustomtires.com/products/155-80-13-vemon-power-with-colored-stripes', note: '' },
  { size: '155/80R13', tire: 'Vemon Power', style: 'Solid color around the whitewall, 10 colors', price: 580, styleId: 'solid',
    url: 'https://www.kustomtires.com/products/vemon-power-155-80-13-solid-color', note: '' },
  { size: '155/80R13', tire: 'Travelstar', style: 'Enlarged 1-1/8" whitewall', price: 550, styleId: 'enlarged',
    url: 'https://www.kustomtires.com/products/155-80-13-travelstar-enlarged-whitewall', note: '' },
  { size: '175/70R14', tire: 'Travelstar', style: 'Two-color combo', price: 625, styleId: 'stripe',
    url: 'https://www.kustomtires.com/products/travelstar-175-70-14-2-two-color-combo', note: '' },
] as const

export const FAQ: { q: string; a: string }[] = [
  { q: 'Which tire sizes can you do?',
    a: 'The sets listed now are 155/80R13 and 175/70R14. [[PLACEHOLDER: other sizes Kustom Tires can stripe]]' },
  { q: 'What is the stripe made of?',
    a: 'The colored stripes are a clean-cut, high-quality liquid rubber coating applied to the tire’s sidewall.' }, // S2
  { q: 'How many tires come in a set?',
    a: '[[PLACEHOLDER: number of tires in a set, and whether mounting or balancing is included]]' },
  { q: 'Will the white and the color turn brown?',
    a: '[[PLACEHOLDER: durability and browning answer, plus care and cleaning instructions]]' },
  { q: 'Can you stripe tires I already own?',
    a: '[[PLACEHOLDER: whether customers can bring their own tires, and the price]]' },
  { q: 'Do you ship, or can I pick up?',
    a: '[[PLACEHOLDER: shipping area and cost, local pickup address and hours]]' },
  { q: 'How do I pay?',
    a: 'Sets are ordered through the Kustom Tires online store, which offers Shop Pay installments at checkout.' }, // S1 observed
]
