import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ArrowIcon } from '../ui/Ornaments'
import { PROFILE } from '../../content'
import './Navbar.css'

// `href` overrides the default `#id` jump to a section on the page.
// In page order. Add Experience back once that section exists.
const LINKS: { id: string; label: string; href?: string }[] = [
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

/** Highlights the link whose section is currently in the middle of the screen. */
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null,
    )
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return active
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection()
  const toggleRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Mobile menu: lock scroll, move focus in, keep Tab inside, Escape closes.
  useEffect(() => {
    if (!open) return
    const menu = menuRef.current
    const toggle = toggleRef.current
    document.body.style.overflow = 'hidden'
    menu?.querySelector<HTMLElement>('a')?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        return
      }
      if (e.key !== 'Tab' || !menu) return
      const items = [toggle, ...menu.querySelectorAll<HTMLElement>('a')].filter(Boolean) as HTMLElement[]
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)

    const desktop = window.matchMedia('(min-width: 820px)')
    const onWide = () => desktop.matches && setOpen(false)
    desktop.addEventListener('change', onWide)

    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onWide)
      toggle?.focus()
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className={`nav${scrolled ? ' nav--scrolled' : ''}${open ? ' nav--open' : ''}`}>
      <div className="nav__bar">
        <a className="nav__name" href="#top" onClick={close}>
          M. Wardah
        </a>

        <nav className="nav__links" aria-label="Main">
          <ul>
            {LINKS.map((link) => (
              <li key={link.id}>
                <a
                  className="nav__link"
                  href={link.href ?? `#${link.id}`}
                  aria-current={active === link.id ? 'location' : undefined}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a className="btn nav__resume" href={PROFILE.resume} target="_blank" rel="noopener">
            Résumé
            <ArrowIcon direction="down" />
          </a>
        </nav>

        <button
          ref={toggleRef}
          className="nav__toggle"
          type="button"
          aria-expanded={open}
          aria-controls="nav-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="nav__toggle-label">{open ? 'Close' : 'Menu'}</span>
          <span className="nav__toggle-lines" aria-hidden="true" />
        </button>
      </div>

      <span className="nav__rule" aria-hidden="true" />

      <div id="nav-menu" ref={menuRef} className="nav__menu" hidden={!open}>
        <nav aria-label="Mobile">
          <ul>
            {LINKS.map((link, i) => (
              <li key={link.id} style={{ '--i': i } as CSSProperties}>
                <a
                  className="nav__menu-link"
                  href={link.href ?? `#${link.id}`}
                  aria-current={active === link.id ? 'location' : undefined}
                  onClick={close}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li style={{ '--i': LINKS.length } as CSSProperties}>
              <a
                className="btn nav__resume nav__resume--menu"
                href={PROFILE.resume}
                target="_blank"
                rel="noopener"
                onClick={close}
              >
                Résumé
                <ArrowIcon direction="down" />
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
