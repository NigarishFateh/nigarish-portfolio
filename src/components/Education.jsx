import { Calendar, GraduationCap, MapPin } from 'lucide-react'
import Reveal from './Reveal'
import { portfolioData } from '../data/portfolioData'

export default function Education() {
  const { education } = portfolioData

  return (
    <Reveal as="section" id="education" className="section" aria-labelledby="education-heading">
      <div className="section__intro">
        <p className="eyebrow">Education</p>
        <h2 id="education-heading">Academic foundation in Software Engineering.</h2>
      </div>

      <article className="edu-card">
        <div className="edu-card__header">
          <div className="edu-card__title-wrap">
            <span className="edu-card__icon" aria-hidden="true">
              <GraduationCap size={20} />
            </span>
            <div>
              <h3>{education.degree}</h3>
              <p className="edu-card__school">{education.institution}</p>
            </div>
          </div>
          <div className="edu-card__meta">
            <span>
              <Calendar size={14} aria-hidden="true" />
              {education.period}
            </span>
            <span>
              <MapPin size={14} aria-hidden="true" />
              {education.location}
            </span>
          </div>
        </div>

        <div className="edu-card__areas">
          <p className="edu-card__label">Relevant Areas of Study</p>
          <ul className="tags" aria-label="Relevant study areas">
            {education.relevantAreas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
        </div>
      </article>
    </Reveal>
  )
}
