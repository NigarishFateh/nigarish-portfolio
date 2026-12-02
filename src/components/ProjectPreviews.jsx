import SenseHirePreview from './SenseHirePreview'

function MailFlowPreview() {
  return (
    <div className="mini-ui mini-ui--mailflow" aria-hidden="true">
      <div className="preview__chrome">
        <span />
        <span />
        <span />
        <p>MailFlow · Multi-Company SaaS (UI Mockup)</p>
      </div>
      <div className="mini-ui__body">
        <div className="mini-ui__row mini-ui__row--between">
          <span className="mini-badge mini-badge--accent">Amazon SES + Listmonk</span>
          <span className="mini-badge">RBAC Enabled</span>
        </div>
        <div className="mini-flow">
          <span>CSV / Sheets</span>
          <em />
          <span>Gemini Draft</span>
          <em />
          <span>Campaign Dispatch</span>
        </div>
        <div className="mini-cards">
          <div className="mini-card">
            <strong>Segments</strong>
            <p>Filtered contacts &amp; workflows</p>
          </div>
          <div className="mini-card">
            <strong>Delivery</strong>
            <p>PostgreSQL · Redis · Ubuntu</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function MySahbiPreview() {
  return (
    <div className="mini-ui mini-ui--mysahbi" aria-hidden="true">
      <div className="preview__chrome">
        <span />
        <span />
        <span />
        <p>MySahbi / FriendBot · Memory RAG (UI Mockup)</p>
      </div>
      <div className="mini-ui__body">
        <div className="mini-chat">
          <div className="mini-chat__bubble mini-chat__bubble--user">
            Continuity check: recalling prior context
          </div>
          <div className="mini-chat__bubble mini-chat__bubble--ai">
            Memory Manager retrieved semantic context &amp; tone
          </div>
        </div>
        <div className="mini-ui__row">
          <span className="mini-badge mini-badge--accent">ChromaDB Vectors</span>
          <span className="mini-badge">PostgreSQL</span>
          <span className="mini-badge">Crisis Check</span>
        </div>
      </div>
    </div>
  )
}

function CompanyIntelPreview() {
  return (
    <div className="mini-ui mini-ui--intel" aria-hidden="true">
      <div className="preview__chrome">
        <span />
        <span />
        <span />
        <p>Chrome MV3 · Lead Intelligence (UI Mockup)</p>
      </div>
      <div className="mini-ui__body">
        <div className="mini-search">
          <span>Worldwide Company Discovery</span>
          <em>Ongoing</em>
        </div>
        <div className="mini-flow">
          <span>Scrape</span>
          <em />
          <span>Deduplicate</span>
          <em />
          <span>Enrich &amp; Export</span>
        </div>
        <div className="mini-ui__row">
          <span className="mini-badge">Websites</span>
          <span className="mini-badge">GitHub</span>
          <span className="mini-badge">Google News</span>
          <span className="mini-badge">Maps</span>
        </div>
      </div>
    </div>
  )
}

function PersonaSyncPreview() {
  return (
    <div className="mini-ui mini-ui--personasync" aria-hidden="true">
      <div className="preview__chrome">
        <span />
        <span />
        <span />
        <p>PersonaSync AI · Extension Concept (UI Mockup)</p>
      </div>
      <div className="mini-ui__body">
        <div className="mini-ui__row">
          <span className="mini-badge mini-badge--accent">WhatsApp Web</span>
          <span className="mini-badge">Discord</span>
          <span className="mini-badge">GChat</span>
          <span className="mini-badge">IG DMs</span>
        </div>
        <div className="mini-chat">
          <div className="mini-chat__bubble mini-chat__bubble--ai">
            Contextual reply draft · Privacy-first local tone
          </div>
        </div>
      </div>
    </div>
  )
}

function ConnectifyPreview() {
  return (
    <div className="mini-ui mini-ui--connectify" aria-hidden="true">
      <div className="preview__chrome">
        <span />
        <span />
        <span />
        <p>Connectify · Community &amp; Growth (UI Mockup)</p>
      </div>
      <div className="mini-ui__body">
        <div className="mini-cards">
          <div className="mini-card">
            <strong>Positioning</strong>
            <p>Launch messaging &amp; social content</p>
          </div>
          <div className="mini-card">
            <strong>Outreach</strong>
            <p>Instagram · LinkedIn · Campus</p>
          </div>
        </div>
        <div className="mini-ui__row">
          <span className="mini-badge mini-badge--accent">Early Active Community</span>
          <span className="mini-badge">Product-Led Campaigns</span>
        </div>
      </div>
    </div>
  )
}

export default function ProjectPreview({ previewKey }) {
  switch (previewKey) {
    case 'sensehire':
      return <SenseHirePreview />
    case 'mailflow':
      return <MailFlowPreview />
    case 'mysahbi':
      return <MySahbiPreview />
    case 'company-intelligence':
      return <CompanyIntelPreview />
    case 'personasync':
      return <PersonaSyncPreview />
    case 'connectify':
      return <ConnectifyPreview />
    default:
      return null
  }
}
