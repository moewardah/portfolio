import { Fragment, type CSSProperties } from 'react'
import { ArrowIcon, Diamond, SectionHeading } from '../components/ui/Ornaments'
import { PROFILE, QAYYIM } from '../content'
import './sections.css'
import './Projects.css'

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="section__inner">
        <SectionHeading id="projects-title">Projects</SectionHeading>

        <article className="project" aria-labelledby="qayyim-title">
          <div className="project__intro" data-reveal="ink" style={{ '--reveal-delay': '150ms' } as CSSProperties}>
            <h3 id="qayyim-title" className="project__name">
              <span className="project__latin">{QAYYIM.name}</span>
              <span className="project__arabic" lang="ar" dir="rtl">
                {QAYYIM.arabicName}
              </span>
            </h3>
            <p className="project__facts">
              {QAYYIM.facts.map((fact, i) => (
                <Fragment key={fact}>
                  {i > 0 && <Diamond small />}
                  <span>{fact}</span>
                </Fragment>
              ))}
            </p>
            <p className="project__summary">{QAYYIM.summary}</p>
            <a className="text-link project__visit" href={QAYYIM.url} target="_blank" rel="noopener">
              Visit {QAYYIM.urlLabel}
              <ArrowIcon />
            </a>
          </div>

          <ul className="project__highlights" data-reveal="list" style={{ '--reveal-delay': '300ms' } as CSSProperties}>
            {QAYYIM.highlights.map((h, i) => (
              <li key={h.title} style={{ '--i': i } as CSSProperties}>
                <h4>
                  <Diamond />
                  {h.title}
                </h4>
                <p>{h.body}</p>
              </li>
            ))}
          </ul>

          <div className="project__stack" data-reveal="ink">
            <h4>Built with</h4>
            <ul>
              {QAYYIM.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </div>
        </article>

        <p className="projects__more" data-reveal="ink">
          <a className="text-link" href={PROFILE.github} target="_blank" rel="noopener">
            More of my work on GitHub
            <ArrowIcon />
          </a>
        </p>
      </div>
    </section>
  )
}
