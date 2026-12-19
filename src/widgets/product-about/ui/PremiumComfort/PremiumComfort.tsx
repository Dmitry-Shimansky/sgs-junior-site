import { withBasePath } from '@/src/shared/lib'
import { Icon } from '@/src/shared/ui/Icon/Icon'
import { ColourPicker, type ColourPickerRow } from '../ColourPicker'
import { SizeGuide, type SizeGuideRow } from '../SizeGuide'
import styles from './PremiumComfort.module.scss'

type Feature = {
  title: string
  text: string
  /** Symbol id in `public/icons-sprite.svg` (70 × 70 navy disc). */
  iconId: string
}

const FEATURES: Feature[] = [
  {
    title: 'Premium-Baumwolle',
    text: 'Weich, hautfreundlich und angenehm den ganzen Tag.',
    iconId: 'cotton-badge',
  },
  {
    title: 'Vielseitiger Stil',
    text: 'Als Unterhemd oder Top – passt unter jedes Outfit.',
    iconId: 'tshirt-badge',
  },
  {
    title: 'Perfekte Passform',
    text: 'Passt sich dem Körper an, viel Bewegungsfreiheit.',
    iconId: 'stretch-badge',
  },
  {
    title: 'Hochwertige Verarbeitung',
    text: 'Bleibt nach vielen Wäschen in Form und Farbe stabil.',
    iconId: 'brush-badge',
  },
  {
    title: 'Vielseitige Größen',
    text: 'Von Größe 98/104 bis 164 – für Kleine und Große.',
    iconId: 'ruler-badge',
  },
]

const SIZES: SizeGuideRow[] = [
  { size: '98/104', age: '2–4 Jahre' },
  { size: '110/116', age: '4–6 Jahre' },
  { size: '122/128', age: '6–8 Jahre' },
  { size: '134/140', age: '8–10 Jahre' },
  { size: '146/152', age: '10–12 Jahre' },
  { size: '158/164', age: '12–14 Jahre' },
  { size: '170/176', age: '14–16 Jahre' },
]

// Defaults match the photo: grey tank top, black boxer shorts.
const COLOUR_ROWS: ColourPickerRow[] = [
  { kind: 'unterhemden', label: 'Unterhemd', defaultColour: 'grau' },
  { kind: 'boxershorts', label: 'Boxershorts', defaultColour: 'schwarz' },
]

/** Tank tops / undershirts teaser: photo with feature cards laid over its faded left side. */
export const PremiumComfort = () => {
  return (
    <div className={styles.premium}>
      <div className={styles.header}>
        <div className={styles.heading}>
          <h3 className={styles.title}>Premium Komfort für jeden Tag</h3>
          <p className={styles.subtitle}>Unterhemden &amp; Tanktops für Jungen</p>
        </div>
        <ColourPicker rows={COLOUR_ROWS} />
      </div>

      <div className={styles.stage}>
        <div className={styles.media}>
          <img
            className={styles.image}
            src={withBasePath('/images/set-blue-kid.png')}
            alt="Lachender Junge in grauem Tanktop und schwarzen Boxershorts zeigt stolz seine Muskeln"
            width="1024"
            height="1054"
            loading="lazy"
          />
          <p className={styles.sizes}>Größen 98/104 – 164</p>
          <SizeGuide
            eyebrow="Größentabelle"
            toggleLabel="Größentabelle Unterhemden & Tanktops"
            closeLabel="Größentabelle Unterhemden & Tanktops schließen"
            columns={['Größe', 'Alter']}
            rows={SIZES}
            note="Altersangaben sind Richtwerte – maßgeblich ist die Körpergröße in cm."
          />
        </div>

        <ul className={styles.features}>
          {FEATURES.map(feature => (
            <li key={feature.title} className={styles.feature}>
              {/* Decorative: the title next to it names the feature. */}
              <span className={styles.badge} aria-hidden="true">
                <Icon iconId={feature.iconId} viewBox="0 0 70 70" className={styles.icon} />
              </span>
              <h4 className={styles.featureTitle}>{feature.title}</h4>
              <p className={styles.featureText}>{feature.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
