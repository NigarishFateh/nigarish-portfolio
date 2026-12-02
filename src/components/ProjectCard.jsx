import { ArrowUpRight } from 'lucide-react'
import ProjectLinks from './ProjectLinks'
import ProjectPreview from './ProjectPreviews'

export default function ProjectCard({ project, onSelect, prominent = false }) {
  const featureLimit = prominent ? 5 : 4
  const tagLimit = prominent ? 7 : 5
  const hiddenFeatureCount = Math.max(0, project.features.length - featureLimit)

  return (
    <article
      className={`project-card ${prominent ? 'project-card--prominent' : ''}`}
    >
      <ProjectPreview previewKey={project.previewKey} />

      <div className="project-card__meta">
        <span className="project-card__category">{project.category}</span>
        <span className={`status-pill status-pill--${project.statusTone}`}>
          {project.status}
        </span>
      </div>

      <div className="project-card__head">
        <h3>{project.name}</h3>
        <p className="project-card__date">{project.date}</p>
      </div>

      <p className="project-card__desc">{project.description}</p>

      {project.architecture && (
        <p className="project-card__arch">{project.architecture}</p>
      )}

      <ul className="project-card__features">
        {project.features.slice(0, featureLimit).map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>

      {hiddenFeatureCount > 0 && (
        <p className="project-card__more">
          +{hiddenFeatureCount} more in project details
        </p>
      )}

      <ul className="tags" aria-label="Technologies and focus areas">
        {project.tags.slice(0, tagLimit).map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>

      <div className="project-card__footer">
        <ProjectLinks githubUrl={project.githubUrl} liveUrl={project.liveUrl} compact />
        <button
          type="button"
          className="btn btn--ghost btn--sm project-card__details-btn"
          onClick={() => onSelect(project)}
        >
          Details
          <ArrowUpRight size={15} />
        </button>
      </div>
    </article>
  )
}
