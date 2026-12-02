import { ArrowUp, Mail } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import { portfolioData } from '../data/portfolioData'

const currentYear = new Date().getFullYear()

export default function Footer() {
  const { personal } = portfolioData

  return (
    <footer className="footer">
      <div className="footer__identity">
        <p className="footer__name">
          {personal.name} · {currentYear}
        </p>
        <p className="footer__role">{personal.title}</p>
      </div>
      <div className="footer__actions">
        <a href={`mailto:${personal.email}`} aria-label={`Email ${personal.name}`}>
          <Mail size={15} aria-hidden="true" />
          Email
        </a>
        <a
          href={personal.social.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
        >
          <GitHubIcon size={15} />
          GitHub
        </a>
        {personal.social.linkedin && (
          <a
            href={personal.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
          >
            <LinkedInIcon size={15} />
            LinkedIn
          </a>
        )}
        <a className="footer__top" href="#top">
          <ArrowUp size={15} aria-hidden="true" />
          Back to top
        </a>
      </div>
    </footer>
  )
}
