import {
  Brain,
  Code2,
  Database,
  Layers,
  Server,
  ShieldCheck,
  Wrench,
} from 'lucide-react'
import Reveal from './Reveal'
import { portfolioData } from '../data/portfolioData'

const icons = {
  languages: Code2,
  backend: Server,
  frontend: Layers,
  ai: Brain,
  database: Database,
  security: ShieldCheck,
  devops: Wrench,
}

export default function Skills() {
  return (
    <Reveal as="section" id="skills" className="section" aria-labelledby="skills-heading">
      <div className="section__intro">
        <p className="eyebrow">Technical Skills</p>
        <h2 id="skills-heading">Core stack across backend, frontend, AI/ML, and infrastructure.</h2>
      </div>
      <div className="skills">
        {portfolioData.skills.map((group, index) => {
          const Icon = icons[group.id] ?? Code2
          return (
            <article
              key={group.id}
              className="skill-card"
              style={{ '--stagger': `${index * 45}ms` }}
            >
              <div className="skill-card__head">
                <span className="skill-card__icon">
                  <Icon size={17} aria-hidden="true" />
                </span>
                <h3>{group.title}</h3>
              </div>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          )
        })}
      </div>
    </Reveal>
  )
}
