import { AMAZON_URL, AMAZON_URLS } from '@/src/shared/constants'
import type { ProductColour, ProductColourId, ProductKind, ProductSet } from './types'

/** Every colour the sets come in, in display order. */
export const PRODUCT_COLOURS: ProductColour[] = [
  { id: 'schwarz', name: 'Schwarz', hex: '#1f2228' },
  { id: 'blau', name: 'Blau', hex: '#27306b' },
  { id: 'grau', name: 'Grau', hex: '#9a9897' },
  { id: 'bordeauxrot', name: 'Bordeauxrot', hex: '#8e2338' },
  { id: 'petrol', name: 'Petrol', hex: '#4f8084' },
  { id: 'hellblau', name: 'Hellblau', hex: '#bcd9e6' },
]

// Sets without their own listing point to AMAZON_URL; swap per-variant URLs here when available.
// TODO: the `*-unterhemden` sets still use the boxer shorts listing as a placeholder.
export const PRODUCT_SETS: ProductSet[] = [
  {
    id: 'bunter-mix',
    title: 'Bunter Mix',
    image: '/images/COLOR_SET.png',
    alt: 'Zehn SGS Jungen-Boxershorts: je zwei in Bordeauxrot, Petrol, Blau, Grau und Hellblau',
    composition: 'je 2 × Bordeauxrot · Petrol · Blau · Grau · Hellblau',
    amazonUrl: AMAZON_URL,
    kind: 'boxershorts',
    colours: ['bordeauxrot', 'petrol', 'blau', 'grau', 'hellblau'],
  },
  {
    id: 'klassischer-mix',
    title: 'Klassischer Mix',
    subtitle: '(Schwarz/Blau/Grau)',
    image: '/images/GRAY_TOP_SET.png',
    alt: 'Zehn SGS Jungen-Boxershorts: vier schwarze, drei blaue und drei graue',
    composition: '4 × Schwarz · 3 × Blau · 3 × Grau',
    amazonUrl: AMAZON_URL,
    kind: 'boxershorts',
    colours: ['schwarz', 'blau', 'grau'],
  },
  {
    id: 'farbenfroher-mix-unterhemden',
    title: 'Neu: Farbenfroher Mix',
    image: '/images/COLOR_SET_FOLDED.png',
    imageFit: 'contain',
    alt: 'Fünf SGS Junior Unterhemden in Blau, Bordeauxrot, Grau, Petrol und Hellblau',
    composition: '5er-Pack',
    amazonUrl: AMAZON_URL,
    kind: 'unterhemden',
    colours: ['blau', 'bordeauxrot', 'grau', 'petrol', 'hellblau'],
  },
  {
    id: 'ganz-in-schwarz',
    title: 'Ganz in Schwarz',
    subtitle: '(10 × Schwarz)',
    image: '/images/BLACK_SET.png',
    alt: 'Zehn schwarze SGS Jungen-Boxershorts',
    composition: '10 × Schwarz',
    amazonUrl: AMAZON_URLS.black_set,
    kind: 'boxershorts',
    colours: ['schwarz'],
  },
  {
    id: 'klassischer-mix-unterhemden',
    title: 'Neu: Klassischer Mix',
    subtitle: '(Schwarz/Grau/Blau)',
    image: '/images/BLACK_GRAY_NAVY_SET.png',
    imageFit: 'contain',
    alt: 'Fünf SGS Junior Unterhemden: zwei schwarze, zwei graue und ein blaues',
    composition: '5er-Pack',
    amazonUrl: AMAZON_URL,
    kind: 'unterhemden',
    colours: ['schwarz', 'grau', 'blau'],
  },
  {
    id: 'ganz-in-schwarz-unterhemden',
    title: 'Neu: Ganz in Schwarz',
    subtitle: '(5 × Schwarz)',
    image: '/images/BLACK_SET_FOLDED.png',
    imageFit: 'contain',
    alt: 'Fünf schwarze SGS Junior Unterhemden',
    composition: '5er-Pack',
    amazonUrl: AMAZON_URL,
    kind: 'unterhemden',
    colours: ['schwarz'],
  },
]

/** Distinct colours across all sets of one kind, in `PRODUCT_COLOURS` order. */
export const getProductColours = (kind: ProductKind): ProductColour[] => {
  const used = new Set<ProductColourId>(
    PRODUCT_SETS.filter(set => set.kind === kind).flatMap(set => set.colours)
  )

  return PRODUCT_COLOURS.filter(colour => used.has(colour.id))
}
