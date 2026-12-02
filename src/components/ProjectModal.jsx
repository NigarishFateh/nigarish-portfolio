import { useEffect, useRef } from 'react'
import { Award, Calendar, Layers, X } from 'lucide-react'
import ProjectLinks from './ProjectLinks'
import ProjectPreview from './ProjectPreviews'

export default function ProjectModal({ project, onClose }) {
  const closeButtonRef = useRef(null)

  useEffect(() => {
    if (!project) return undefined

    const previouslyFocused = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus()
      }
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <div className="modal__header">
          <div>
            <div className="modal__badges">
              <span className={`status-pill status-pill--${project.statusTone}`}>
                {project.status}
              </span>
              <span className="modal__category">{project.category}</span>
            </div>
            <h2 id="project-modal-title">{project.name}</h2>
            <p className="modal__date">
              <Calendar size={14} aria-hidden="true" />
              {project.date}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="modal__close"
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={20} />
          </button>
        </div>

        <div className="modal__body">
          <div className="modal__preview">
            <ProjectPreview previewKey={project.previewKey} />
            <p className="modal__preview-note">
              Interface mockup built with CSS to illustrate the project workflow.
            </p>
          </div>

          <div className="modal__content">
            <section className="modal__block">
              <h3>Overview</h3>
              <p>{project.description}</p>
              {project.architecture && (
                <p className="modal__arch">
                  <strong>Architecture:</strong> {project.architecture}
                </p>
              )}
              {project.achievement && (
                <p className="modal__achievement">
                  <Award size={16} aria-hidden="true" />
                  <span>{project.achievement}</span>
                </p>
              )}
              {project.disclaimer && (
                <p className="modal__disclaimer">{project.disclaimer}</p>
              )}
            </section>

            <section className="modal__block">
              <h3>
                <Layers size={16} aria-hidden="true" />
                Key Features &amp; Scope
              </h3>
              <ul className="modal__list">
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </section>

            {project.dataSources && (
              <section className="modal__block">
                <h3>Data Sources</h3>
                <ul className="tags">
                  {project.dataSources.map((source) => (
                    <li key={source}>{source}</li>
                  ))}
                </ul>
              </section>
            )}

            <section className="modal__block">
              <h3>Technologies &amp; Focus</h3>
              <ul className="tags">
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </section>

            <div className="modal__actions">
              <ProjectLinks githubUrl={project.githubUrl} liveUrl={project.liveUrl} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
