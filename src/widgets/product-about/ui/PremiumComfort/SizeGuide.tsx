'use client'

import { useEffect, useId, useRef, useState } from 'react'
import clsx from 'clsx'
import styles from './SizeGuide.module.scss'

const SIZES = [
  { size: '98/104', age: '2–4 Jahre' },
  { size: '110/116', age: '4–6 Jahre' },
  { size: '122/128', age: '6–8 Jahre' },
  { size: '134/140', age: '8–10 Jahre' },
  { size: '146/152', age: '10–12 Jahre' },
  { size: '158/164', age: '12–14 Jahre' },
  { size: '170/176', age: '14–16 Jahre' },
]

/**
 * Vertical "Größentabelle" tab on the photo's right edge. It slides a size table
 * in from the right over the photo (a side sheet on phones).
 */
export const SizeGuide = () => {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const titleId = useId()
  const toggleRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const wasOpen = useRef(false)

  // Move focus into the panel on open and back to the tab on close; Esc closes.
  useEffect(() => {
    if (open) {
      closeRef.current?.focus({ preventScroll: true })
    } else if (wasOpen.current) {
      toggleRef.current?.focus({ preventScroll: true })
    }
    wasOpen.current = open
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <div className={clsx(styles.sizeGuide, open && styles.open)}>
      {/* Click outside the panel to close (keyboard users have Esc and the close button). */}
      <div className={styles.backdrop} aria-hidden="true" onClick={() => setOpen(false)} />

      <button
        ref={toggleRef}
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(value => !value)}
      >
        {/* Inline: the sprite's arrow-left has a fixed black fill, invisible on navy. */}
        <svg
          className={styles.toggleIcon}
          viewBox="0 0 16 16"
          width="14"
          height="14"
          aria-hidden="true"
          focusable="false"
        >
          <polyline
            points="10,3 5,8 10,13"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className={styles.toggleLabel}>Größentabelle</span>
      </button>

      <div id={panelId} className={styles.panel} role="dialog" aria-labelledby={titleId}>
        <button
          ref={closeRef}
          type="button"
          className={styles.close}
          aria-label="Größentabelle schließen"
          onClick={() => setOpen(false)}
        >
          <span aria-hidden="true">×</span>
        </button>

        <p className={styles.eyebrow}>Größentabelle</p>
        <h4 id={titleId} className={styles.title}>
          Welche Größe passt?
        </h4>

        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Größe</th>
              <th scope="col">Alter</th>
            </tr>
          </thead>
          <tbody>
            {SIZES.map(({ size, age }) => (
              <tr key={size}>
                <th scope="row">{size}</th>
                <td>{age}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <p className={styles.note}>
          Altersangaben sind Richtwerte – maßgeblich ist die Körpergröße in cm.
        </p>
      </div>
    </div>
  )
}
