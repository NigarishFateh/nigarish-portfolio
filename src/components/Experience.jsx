import { Briefcase, Calendar, MapPin } from 'lucide-react'
import Reveal from './Reveal'
import { portfolioData } from '../data/portfolioData'

export default function Experience() {
  return (
    <Reveal as="section" id="experience" className="section" aria-labelledby="experience-heading">
      <div className="section__intro">
        <p className="eyebrow">Professional Experience</p>
        <h2 id="experience-heading">Industry roles, incubation, and technical community leadership.</h2>
      </div>

      <ol className="timeline">
        {portfolioData.experience.map((item) => (
          <li key={item.id} className="timeline__item">
            <div className="timeline__marker" aria-hidden="true">
              <span className={`timeline__dot ${item.current ? 'timeline__dot--active' : ''}`} />
            </div>
            <article className="timeline__card">
              <div className="timeline__top">
                <div>
                  <h3>{item.role}</h3>
                  <p className="timeline__org">
                    <Briefcase size={14} aria-hidden="true" />
                    <span>{item.organization}</span>
                    <span className="timeline__sep" aria-hidden="true">·</span>
                    <span className="timeline__type">{item.employmentType}</span>
                  </p>
                </div>
                <div className="timeline__meta">
                  <span className={`timeline__period ${item.current ? 'timeline__period--current' : ''}`}>
                    <Calendar size={13} aria-hidden="true" />
                    {item.period}
                  </span>
                  <span className="timeline__location">
                    <MapPin size={13} aria-hidden="true" />
                    {item.location}
                  </span>
                </div>
              </div>
              <p className="timeline__desc">{item.description}</p>
            </article>
          </li>
        ))}
      </ol>
    </Reveal>
  )
}
