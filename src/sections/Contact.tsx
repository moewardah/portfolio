import type { CSSProperties } from 'react'
import { ArrowIcon, SectionHeading } from '../components/ui/Ornaments'
import { PROFILE } from '../content'
import './sections.css'
import './Contact.css'

const delay = (ms: number) => ({ '--reveal-delay': `${ms}ms` }) as CSSProperties

export default function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="section__inner">
        <SectionHeading id="contact-title">Contact</SectionHeading>

        <p className="contact__lead" data-reveal="ink" style={delay(150)}>
          Open to software engineering roles. Email is the quickest way to reach me.
        </p>
        <a className="contact__email" href={`mailto:${PROFILE.email}`} data-reveal="ink" style={delay(300)}>
          {PROFILE.email}
        </a>
        <div className="contact__actions" data-reveal="ink" style={delay(450)}>
          <a className="btn btn--solid" href={`mailto:${PROFILE.email}`}>
            Email me
          </a>
          <a className="btn" href={PROFILE.resume} target="_blank" rel="noopener">
            Résumé
            <ArrowIcon direction="down" />
          </a>
        </div>
      </div>
    </section>
  )
}
