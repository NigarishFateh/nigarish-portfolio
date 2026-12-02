import { ExternalLink } from 'lucide-react'
import { GitHubIcon } from './BrandIcons'

export default function ProjectLinks({ githubUrl, liveUrl, compact = false }) {
  return (
    <div className="project-links">
      {liveUrl && (
        <a
          className={`btn btn--primary ${compact ? 'btn--sm' : ''}`}
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <ExternalLink size={15} />
          Visit Live Site
        </a>
      )}
      {githubUrl ? (
        <a
          className={`btn btn--ghost ${compact ? 'btn--sm' : ''}`}
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <GitHubIcon size={15} />
          GitHub
        </a>
      ) : (
        <span
          className={`btn btn--ghost btn--placeholder ${compact ? 'btn--sm' : ''}`}
          title="GitHub link placeholder — update githubUrl in src/data/portfolioData.js"
        >
          <GitHubIcon size={15} />
          GitHub (Repo Placeholder)
        </span>
      )}
    </div>
  )
}
