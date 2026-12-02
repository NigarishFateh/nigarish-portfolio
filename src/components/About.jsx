import { Compass, MapPin } from 'lucide-react'
import Reveal from './Reveal'
import { portfolioData } from '../data/portfolioData'

export default function About() {
  const { personal, education } = portfolioData

  return (
    <Reveal as="section" id="about" className="section" aria-labelledby="about-heading">
      <div className="section__intro">
        <p className="eyebrow">About Me</p>
        <h2 id="about-heading">Practical engineering across AI systems and full-stack products.</h2>
      </div>
      <div className="about">
        <div className="about__copy">
          {personal.aboutParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <aside className="about__card">
          <div className="about__card-head">
            <Compass size={18} aria-hidden="true" />
            <h3>Engineering Focus</h3>
          </div>
          <ul>
            {personal.focusAreas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
          <div className="about__card-meta">
            <p>
              <MapPin size={14} aria-hidden="true" />
              <span>{personal.location}</span>
            </p>
            <p className="about__degree">{education.degree}</p>
          </div>
        </aside>
      </div>
    </Reveal>
  )
}
