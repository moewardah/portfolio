import type { CSSProperties } from 'react'
import { Diamond, SectionHeading } from '../components/ui/Ornaments'
import { EXPERIENCE } from '../content'
import './sections.css'
import './Experience.css'

export default function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="section__inner">
        <SectionHeading id="experience-title">Experience</SectionHeading>

        <ol className="xp" data-reveal="list" style={{ '--reveal-delay': '150ms' } as CSSProperties}>
          {EXPERIENCE.map((e, i) => (
            <li key={e.title} className="xp__item" style={{ '--i': i } as CSSProperties}>
              <p className="xp__when">{e.when}</p>
              <div className="xp__what">
                <h3>
                  <Diamond />
                  {e.title}
                </h3>
                {e.org && <p className="xp__org">{e.org}</p>}
                {e.body && <p className="xp__body">{e.body}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
