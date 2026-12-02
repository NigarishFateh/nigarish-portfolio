export default function SenseHirePreview() {
  return (
    <div className="preview preview--sensehire" aria-hidden="true">
      <div className="preview__chrome">
        <span />
        <span />
        <span />
        <p>SenseHire · Interview Evaluation Workspace (UI Mockup)</p>
      </div>
      <div className="preview__grid">
        <div className="preview__candidate">
          <div className="preview__avatar">NF</div>
          <div>
            <strong>Candidate Session · Stage 02</strong>
            <p>FER · SER · TER Multimodal Timeline</p>
          </div>
          <div className="preview__pill">Human Review</div>
          <div className="preview__timeline">
            <span className="timeline__track">
              <i style={{ left: '6%', width: '24%' }} />
              <i style={{ left: '36%', width: '32%' }} />
              <i style={{ left: '72%', width: '22%' }} />
            </span>
            <div className="timeline__labels">
              <span>FER · Facial</span>
              <span>SER · Speech</span>
              <span>TER · Text</span>
            </div>
          </div>
        </div>

        <div className="preview__signals">
          <p className="preview__subhead">Behavioral Signal Modules</p>
          <div className="signal-row">
            <span>Facial Emotion Recognition (FER)</span>
            <em>Active</em>
          </div>
          <div className="signal-row">
            <span>Speech Emotion Recognition (SER)</span>
            <em>Synced</em>
          </div>
          <div className="signal-row">
            <span>Text Emotion &amp; Empathy Scoring</span>
            <em>Indexed</em>
          </div>
        </div>

        <div className="preview__report">
          <p className="preview__subhead">Evaluation Summary</p>
          <ul>
            <li>Aligned facial, vocal, and transcript timelines</li>
            <li>Structured behavioral notes prepared for panel</li>
            <li>Assistive signals only — reviewer decision required</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
