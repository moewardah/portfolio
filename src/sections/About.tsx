import type { CSSProperties } from 'react'
import { SectionHeading } from '../components/ui/Ornaments'
import { ABOUT } from '../content'
import { SKILL_ICONS } from './skillIcons'
import './sections.css'
import './About.css'

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="section__inner">
        <SectionHeading id="about-title">About</SectionHeading>

        <div className="about">
          <div className="about__story" data-reveal="ink" style={{ '--reveal-delay': '150ms' } as CSSProperties}>
            {ABOUT.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}

            <div className="about__langs">
              <h3>Languages</h3>
              <ul>
                {ABOUT.languages.map((l) => (
                  <li key={l.name}>
                    {l.name} <span>{l.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <dl className="about__skills" data-reveal="list" style={{ '--reveal-delay': '300ms' } as CSSProperties}>
            {ABOUT.skills.map((s, i) => (
              <div key={s.group} className="about__skill" style={{ '--i': i } as CSSProperties}>
                <dt>{s.group}</dt>
                <dd>
                  <ul>
                    {s.items.map((item) => (
                      <li key={item} className="about__chip">
                        {SKILL_ICONS[item] && (
                          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                            <path d={SKILL_ICONS[item]} />
                          </svg>
                        )}
                        {item}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
