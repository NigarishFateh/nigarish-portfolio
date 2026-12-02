import { useState } from 'react'
import { Mail, MapPin } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import Reveal from './Reveal'
import { portfolioData } from '../data/portfolioData'

export default function Contact() {
  const { personal } = portfolioData
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const emailReady = Boolean(personal.email)
  const hasLinkedIn = Boolean(personal.social.linkedin)

  const onChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const onSubmit = (event) => {
    event.preventDefault()
    if (!emailReady) return

    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name || 'a visitor'}`)
    const body = encodeURIComponent(
      `${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`,
    )
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`
  }

  return (
    <Reveal as="section" id="contact" className="section" aria-labelledby="contact-heading">
      <div className="section__intro">
        <p className="eyebrow">Contact</p>
        <h2 id="contact-heading">Open to international remote AI &amp; Software Engineering roles.</h2>
        <p className="section__lede">
          Reach out directly via email or GitHub to discuss full-stack engineering, AI systems, or
          remote collaboration.
        </p>
      </div>

      <div className="contact">
        <div className="contact__sidebar">
          <div className="contact__info-card">
            <p className="contact__label">Location &amp; Availability</p>
            <p className="contact__location">
              <MapPin size={15} aria-hidden="true" />
              <span>{personal.location}</span>
            </p>
            <p className="contact__availability">{personal.availability}</p>
          </div>

          <div className="contact__links">
            <a className="btn btn--primary" href={`mailto:${personal.email}`}>
              <Mail size={16} />
              {personal.email}
            </a>
            <a
              className="btn btn--ghost"
              href={personal.social.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHubIcon />
              GitHub · {personal.social.githubHandle}
            </a>
            {hasLinkedIn ? (
              <a
                className="btn btn--ghost"
                href={personal.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <LinkedInIcon />
                LinkedIn · {personal.social.linkedinLabel}
              </a>
            ) : (
              <span
                className="btn btn--ghost btn--placeholder"
                title="LinkedIn URL placeholder — update personal.social.linkedin in src/data/portfolioData.js"
              >
                <LinkedInIcon />
                {personal.social.linkedinPlaceholderLabel}
              </span>
            )}
          </div>
        </div>

        <form className="contact__form" onSubmit={onSubmit}>
          <p className="contact__note">
            Submitting this form opens your default email client addressed to{' '}
            <span>{personal.email}</span>. No data is stored or sent to a backend server.
          </p>
          <label>
            Name
            <input
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              value={form.name}
              onChange={onChange}
              required
            />
          </label>
          <label>
            Email
            <input
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              value={form.email}
              onChange={onChange}
              required
            />
          </label>
          <label>
            Message
            <textarea
              name="message"
              rows="5"
              placeholder="Tell me about the role, team, or project..."
              value={form.message}
              onChange={onChange}
              required
            />
          </label>
          <button className="btn btn--primary" type="submit" disabled={!emailReady}>
            Open email draft
          </button>
        </form>
      </div>
    </Reveal>
  )
}
