import { ArrowUpRight, Award } from 'lucide-react'
import Reveal from './Reveal'
import ProjectLinks from './ProjectLinks'
import ProjectCard from './ProjectCard'
import SenseHirePreview from './SenseHirePreview'
import { portfolioData } from '../data/portfolioData'

export default function FeaturedProject({ onSelectProject }) {
  const primary = portfolioData.projects.find((p) => p.tier === 'primary-featured')
  const featuredSecondary = portfolioData.projects.filter((p) => p.tier === 'featured')

  return (
    <Reveal as="section" id="projects" className="section" aria-labelledby="projects-heading">
      <div className="section__intro">
        <p className="eyebrow">Featured Projects</p>
        <h2 id="projects-heading">Selected AI systems and full-stack platforms.</h2>
        <p className="section__lede">
          Highlighting completed engineering work across multimodal AI evaluation, full-stack SaaS
          architecture, and memory-first conversational systems.
        </p>
      </div>

      {primary && (
        <article className="featured">
          <div className="featured__visual">
            <SenseHirePreview />
          </div>
          <div className="featured__body">
            <div className="project-card__meta">
              <span className="project-card__category">{primary.category}</span>
              <span className={`status-pill status-pill--${primary.statusTone}`}>
                {primary.badge}
              </span>
            </div>

            <h3>{primary.name}</h3>
            <p className="project-card__date">{primary.date}</p>
            <p className="featured__desc">{primary.description}</p>

            {primary.achievement && (
              <p className="featured__achievement">
                <Award size={16} aria-hidden="true" />
                <span>{primary.achievement}</span>
              </p>
            )}

            <ul className="featured__list">
              {primary.features.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            {primary.disclaimer && (
              <p className="featured__disclaimer">{primary.disclaimer}</p>
            )}

            <ul className="tags" aria-label="Capabilities and focus areas">
              {primary.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>

            <div className="featured__actions">
              <ProjectLinks githubUrl={primary.githubUrl} liveUrl={primary.liveUrl} />
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => onSelectProject(primary)}
              >
                Project Details
                <ArrowUpRight size={16} />
              </button>
            </div>
          </div>
        </article>
      )}

      <div className="featured-grid">
        {featuredSecondary.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onSelect={onSelectProject}
            prominent
          />
        ))}
      </div>
    </Reveal>
  )
}
