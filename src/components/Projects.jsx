import Reveal from './Reveal'
import ProjectCard from './ProjectCard'
import { portfolioData } from '../data/portfolioData'

export default function Projects({ onSelectProject }) {
  const otherProjects = portfolioData.projects.filter((p) => p.tier === 'other')

  return (
    <Reveal
      as="section"
      id="other-projects"
      className="section section--tight"
      aria-labelledby="other-projects-heading"
    >
      <div className="section__intro">
        <p className="eyebrow">Other Projects</p>
        <h2 id="other-projects-heading">Ongoing engineering, extension concepts, and product growth.</h2>
        <p className="section__lede">
          Active development work, browser extension prototypes, and community-driven product
          launches — each clearly marked by current stage and scope.
        </p>
      </div>
      <div className="project-grid project-grid--three">
        {otherProjects.map((project) => (
          <ProjectCard key={project.id} project={project} onSelect={onSelectProject} />
        ))}
      </div>
    </Reveal>
  )
}
