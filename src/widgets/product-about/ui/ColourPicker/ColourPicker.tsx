'use client'

import { useId, useState } from 'react'
import { type ProductColourId, type ProductKind, getProductColours } from '@/src/entities/product'
import styles from './ColourPicker.module.scss'

export type ColourPickerRow = {
  kind: ProductKind
  /** Row label, e.g. "Unterhemd". */
  label: string
  /** Colour selected on first render; falls back to the first available one. */
  defaultColour?: ProductColourId
}

export type ColourPickerProps = {
  rows: ColourPickerRow[]
  title?: string
  hint?: string
}

/**
 * Colour swatches per product kind, taken from the product sets. Selecting a swatch
 * only updates the picker itself.
 */
export const ColourPicker = (props: ColourPickerProps) => {
  const { rows, title = 'Farbe wählen', hint = 'Vorschau am Foto' } = props
  const titleId = useId()

  return (
    <div className={styles.picker} role="group" aria-labelledby={titleId}>
      <div className={styles.header}>
        <p id={titleId} className={styles.title}>
          {title}
        </p>
        {hint && <p className={styles.hint}>{hint}</p>}
      </div>
      {rows.map(row => (
        <ColourRow key={row.kind} {...row} />
      ))}
    </div>
  )
}

const ColourRow = (props: ColourPickerRow) => {
  const { kind, label, defaultColour } = props
  const colours = getProductColours(kind)
  const [selectedId, setSelectedId] = useState(defaultColour ?? colours[0]?.id)
  const selected = colours.find(colour => colour.id === selectedId)
  const name = useId()
  const labelId = useId()

  return (
    <div className={styles.row} role="radiogroup" aria-labelledby={labelId}>
      <p className={styles.legend}>
        <span id={labelId} className={styles.label}>
          {label}
        </span>
        <span className={styles.value}>{selected?.name}</span>
      </p>
      <div className={styles.swatches}>
        {colours.map(colour => (
          <label key={colour.id} className={styles.swatch} title={colour.name}>
            <input
              className={styles.input}
              type="radio"
              name={name}
              value={colour.id}
              checked={colour.id === selectedId}
              onChange={() => setSelectedId(colour.id)}
              aria-label={colour.name}
            />
            <span
              className={styles.dot}
              style={{ backgroundColor: colour.hex }}
              aria-hidden="true"
            />
          </label>
        ))}
      </div>
    </div>
  )
}
