import { Fragment } from 'react'
import './Footer.css'

// Fill these in. A link with an empty href is not shown.
const CONTACTS = [
  { label: 'GitHub', href: 'https://github.com/moewardah' },
  // TODO: placeholder, replace with https://www.linkedin.com/in/<your-handle>
  { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  { label: 'Email', href: 'mailto:wardah-m@outlook.com' },
]

function Diamond() {
  return <span className="footer__diamond" aria-hidden="true" />
}

export default function Footer() {
  const contacts = CONTACTS.filter((c) => c.href)

  return (
    <footer className="footer" data-reveal="footer">
      <div className="footer__rule" aria-hidden="true">
        <Diamond />
      </div>

      {contacts.length > 0 && (
        <nav className="footer__contacts" aria-label="Contact">
          {contacts.map((c, i) => (
            <Fragment key={c.label}>
              {i > 0 && <Diamond />}
              <a
                className="footer__link"
                href={c.href}
                {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}
              >
                {c.label}
              </a>
            </Fragment>
          ))}
        </nav>
      )}

      <p className="footer__copy">© 2027 M. Wardah</p>
    </footer>
  )
}
