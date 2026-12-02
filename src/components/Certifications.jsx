import { BadgeCheck, Calendar, Globe } from 'lucide-react'
import Reveal from './Reveal'
import { portfolioData } from '../data/portfolioData'

export default function Certifications() {
  return (
    <Reveal
      as="section"
      id="certifications"
      className="section section--tight"
      aria-labelledby="certifications-heading"
    >
      <div className="section__intro">
        <p className="eyebrow">Certifications</p>
        <h2 id="certifications-heading">Verified coursework and design foundations.</h2>
      </div>

      <div className="cert-grid">
        {portfolioData.certifications.map((cert) => (
          <article key={cert.id} className="cert-card">
            <div className="cert-card__head">
              <span className="cert-card__icon" aria-hidden="true">
                <BadgeCheck size={18} />
              </span>
              <div>
                <h3>{cert.title}</h3>
                <p className="cert-card__issuer">{cert.issuer}</p>
              </div>
            </div>
            <div className="cert-card__meta">
              <span>
                <Calendar size={13} aria-hidden="true" />
                {cert.date}
              </span>
              <span>
                <Globe size={13} aria-hidden="true" />
                {cert.mode}
              </span>
            </div>
          </article>
        ))}
      </div>
    </Reveal>
  )
}
