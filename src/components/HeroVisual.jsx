import { BrainCircuit, Database, Globe, Layers } from 'lucide-react'

export default function HeroVisual() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="hero-visual__glow" />
      <div className="hero-visual__panel">
        <div className="hero-visual__bar">
          <span />
          <span />
          <span />
          <p>system.architecture · full-stack &amp; ai</p>
        </div>

        <div className="hero-visual__body">
          <p className="hero-visual__label">Engineering Architecture</p>

          <div className="arch-stack">
            <div className="arch-layer">
              <div className="arch-layer__head">
                <Globe size={15} />
                <span>Client &amp; Extension Layer</span>
              </div>
              <div className="arch-layer__items">
                <span>React.js</span>
                <span>Next.js</span>
                <span>React Native</span>
                <span>Chrome MV3</span>
              </div>
            </div>

            <div className="arch-connector">
              <span />
              <em>REST APIs · Async Pipelines</em>
              <span />
            </div>

            <div className="arch-grid">
              <article className="arch-node">
                <BrainCircuit size={16} />
                <strong>AI &amp; RAG Systems</strong>
                <span>Multimodal FER/SER/TER · ChromaDB · Gemini &amp; OpenAI</span>
              </article>
              <article className="arch-node">
                <Layers size={16} />
                <strong>Backend Services</strong>
                <span>Spring Boot · FastAPI · NestJS · Microservices</span>
              </article>
            </div>

            <div className="arch-connector">
              <span />
              <em>Persistence &amp; Delivery</em>
              <span />
            </div>

            <div className="arch-layer">
              <div className="arch-layer__head">
                <Database size={15} />
                <span>Data &amp; Infrastructure</span>
              </div>
              <div className="arch-layer__items">
                <span>PostgreSQL</span>
                <span>Redis</span>
                <span>MongoDB</span>
                <span>Docker</span>
                <span>Kubernetes</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
