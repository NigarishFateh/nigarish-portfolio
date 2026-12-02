import { ArrowRight, Mail, MapPin } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import { portfolioData } from '../data/portfolioData'
import HeroVisual from './HeroVisual'

export default function Hero() {
  const { personal } = portfolioData
  const hasLinkedIn = Boolean(personal.social.linkedin)

  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero__copy">
        <p className="eyebrow">{personal.title}</p>
        <h1 id="hero-heading">{personal.headline}</h1>
        <p className="hero__intro">{personal.heroIntro}</p>

        <div className="hero__actions">
          <a className="btn btn--primary" href="#projects">
            View Projects
            <ArrowRight size={16} />
          </a>
          <a className="btn btn--ghost" href="#contact">
            <Mail size={16} />
            Contact Me
          </a>
          <a
            className="btn btn--ghost"
            href={personal.social.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitHubIcon />
            GitHub
          </a>
          {hasLinkedIn ? (
            <a
              className="btn btn--ghost"
              href={personal.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkedInIcon />
              LinkedIn
            </a>
          ) : (
            <span
              className="btn btn--ghost btn--placeholder"
              title="LinkedIn URL placeholder — update personal.social.linkedin in src/data/portfolioData.js"
            >
              <LinkedInIcon />
              LinkedIn (Add URL)
            </span>
          )}
        </div>

        <p className="hero__meta">
          <MapPin size={15} aria-hidden="true" />
          <span>{personal.location}</span>
          <span aria-hidden="true">·</span>
          <span>{personal.availability}</span>
        </p>
      </div>

      <HeroVisual />
    </section>
  )
}
