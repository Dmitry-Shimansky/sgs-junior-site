'use client'

import { useEffect, useId, useRef, useState } from 'react'
import clsx from 'clsx'
import styles from './SizeGuide.module.scss'

export type SizeGuideRow = {
  size: string
  age: string
}

export type SizeGuideProps = {
  /** Small label above the heading, e.g. "Größentabelle · Boxershorts". */
  eyebrow: string
  /** Accessible names: should start with the visible "Größentabelle". */
  toggleLabel: string
  closeLabel: string
  /** Line under the heading. */
  description?: string
  /** Header cells: [size column, age column]. */
  columns: [string, string]
  rows: SizeGuideRow[]
  /** Small print under the table. */
  note?: string
  /** Heading level inside the panel, to fit the surrounding outline. */
  headingLevel?: 'h3' | 'h4'
}

/**
 * Vertical "Größentabelle" tab on the right edge of its positioned parent. It slides a
 * size table in from the right over that parent and dims the rest.
 *
 * Panel width can be tuned from the parent with `--size-guide-width`,
 * `--size-guide-width-lg` and `--size-guide-width-md`.
 */
export const SizeGuide = (props: SizeGuideProps) => {
  const {
    eyebrow,
    toggleLabel,
    closeLabel,
    description,
    columns,
    rows,
    note,
    headingLevel: Heading = 'h4',
  } = props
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
        aria-label={toggleLabel}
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
          aria-label={closeLabel}
          onClick={() => setOpen(false)}
        >
          <span aria-hidden="true">×</span>
        </button>

        <p className={styles.eyebrow}>{eyebrow}</p>
        <Heading id={titleId} className={styles.title}>
          Welche Größe passt?
        </Heading>
        {description && <p className={styles.description}>{description}</p>}

        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">{columns[0]}</th>
              <th scope="col">{columns[1]}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ size, age }) => (
              <tr key={size}>
                <th scope="row">{size}</th>
                <td>{age}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {note && <p className={styles.note}>{note}</p>}
      </div>
    </div>
  )
}
