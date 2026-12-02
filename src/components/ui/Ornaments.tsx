import type { ReactNode } from 'react'
import './ui.css'

export function Diamond({ small = false }: { small?: boolean }) {
  return <span className={`diamond${small ? ' diamond--small' : ''}`} aria-hidden="true" />
}

/** A fading gold rule with a cut diamond at its centre, as on the title screen. */
export function Rule({ className = '' }: { className?: string }) {
  return (
    <span className={`rule ${className}`} aria-hidden="true">
      <Diamond />
    </span>
  )
}

export function SectionHeading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <header className="section-heading" data-reveal="heading">
      <h2 id={id}>{children}</h2>
      <Rule />
    </header>
  )
}

export function ArrowIcon({ direction = 'out' }: { direction?: 'out' | 'down' }) {
  return (
    <svg className="icon" viewBox="0 0 16 16" aria-hidden="true">
      {direction === 'out' ? (
        <path d="M5 11 11 5M6 4.5h5.5V10" />
      ) : (
        <path d="M8 2.5v7.5M4.75 6.75 8 10l3.25-3.25M3 13.25h10" />
      )}
    </svg>
  )
}
