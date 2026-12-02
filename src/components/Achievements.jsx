import { Trophy } from 'lucide-react'
import Reveal from './Reveal'
import { portfolioData } from '../data/portfolioData'

export default function Achievements() {
  return (
    <Reveal
      as="section"
      id="achievements"
      className="section section--tight"
      aria-labelledby="achievements-heading"
    >
      <div className="section__intro">
        <p className="eyebrow">Standout Achievements</p>
        <h2 id="achievements-heading">Key milestones across academic, AI, and R&amp;D work.</h2>
      </div>

      <div className="achievement-grid">
        {portfolioData.achievements.map((item) => (
          <article key={item.id} className="achievement-card">
            <span className="achievement-card__icon" aria-hidden="true">
              <Trophy size={17} />
            </span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </Reveal>
  )
}
