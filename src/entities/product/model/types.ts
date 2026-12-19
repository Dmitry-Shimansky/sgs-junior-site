export type ProductKind = 'boxershorts' | 'unterhemden'

export type ProductColourId = 'schwarz' | 'blau' | 'grau' | 'bordeauxrot' | 'petrol' | 'hellblau'

export type ProductColour = {
  id: ProductColourId
  /** German display name, e.g. "Bordeauxrot". */
  name: string
  hex: string
}

export type ProductSet = {
  id: string
  title: string
  subtitle?: string
  image: string
  /** `contain` shows the whole image; the default `cover` crops its top and bottom. */
  imageFit?: 'cover' | 'contain'
  alt: string
  composition: string
  amazonUrl: string
  kind: ProductKind
  /** Colours in the set, in palette order. */
  colours: ProductColourId[]
}
