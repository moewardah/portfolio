import { useEffect } from 'react'

/** When the hero's title, rule and pitch have settled (see Hero.css). */
const HERO_INTRO_MS = 1900

/**
 * Reveals every [data-reveal] element once as it scrolls into view.
 *
 * The `reveal-ready` class on <html> arms the hidden states in reveal.css.
 * An inline script in index.html adds it before the first paint (so nothing
 * flashes visible first) and removes it again if the app never starts.
 * Reduced-motion visitors get `reveal-calm`, which swaps every movement for a
 * plain fade.
 */
export function useReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const root = document.documentElement
    // index.html armed the hidden states before first paint; tell its
    // fallback timer the app is live so it leaves them armed.
    root.setAttribute('data-reveal-live', '')
    root.classList.add('reveal-ready')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.classList.add('reveal-calm')
    }

    // Anything already on screen at load waits for the hero's title sequence
    // to finish, so the two entrances play one after the other, not on top of
    // each other.
    const calm = root.classList.contains('reveal-calm')
    const introEndsAt = performance.now() + (calm ? 0 : HERO_INTRO_MS)
    const timers: number[] = []

    const reveal = (el: Element) => {
      const wait = introEndsAt - performance.now()
      if (wait <= 0) el.classList.add('is-revealed')
      else timers.push(window.setTimeout(() => el.classList.add('is-revealed'), wait))
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          reveal(entry.target)
          observer.unobserve(entry.target)
        }
      },
      // Trigger a little before the element is fully in, so it lands as it settles.
      { rootMargin: '0px 0px -10% 0px', threshold: 0 },
    )

    document.querySelectorAll('[data-reveal]:not(.is-revealed)').forEach((el) => {
      // Already scrolled past (e.g. the page opened on #contact): show at once.
      if (el.getBoundingClientRect().bottom < 0) el.classList.add('is-revealed')
      else observer.observe(el)
    })

    return () => {
      observer.disconnect()
      timers.forEach((t) => window.clearTimeout(t))
    }
  }, [])
}
