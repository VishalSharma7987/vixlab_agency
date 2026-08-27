import { scrollToEl } from '../lib/smoothScroll'

export default function About() {
  const values = [
    'Direct communication',
    'Proven, boring tech',
    'Weekly demos',
    'Design that ships',
    'Honest timelines',
    'Support after launch',
  ]

  const milestones = [
    { year: '2024', text: 'VixLabs founded' },
    { year: '2024', text: 'First web and mobile builds delivered' },
    { year: '2025', text: 'Moved into AI agents, RAG and voice' },
    { year: '2026', text: 'AI and automation, most of what we build' },
  ]

  return (
    <section className="section about" id="about">
      <div className="container">
        <div className="about-grid">
          {/* Visual Side */}
          <div className="about-visual">
            <div className="about-img-container">
              <div className="about-img-bg">
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
                  <div className="about-avatar">VL</div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '1.1rem', color: '#0f172a' }}>VixLabs Agency</div>
                    <div style={{ fontSize: '0.85rem', color: '#64748b', marginTop: 4 }}>AI & Software Development</div>
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center', padding: '0 20px' }}>
                    {['AI Agents', 'Web Apps', 'Mobile', 'Automation'].map(skill => (
                      <span key={skill} style={{
                        padding: '4px 12px',
                        borderRadius: '100px',
                        fontSize: '0.72rem',
                        fontWeight: 500,
                        background: 'rgba(99,102,241,0.12)',
                        color: '#7c3aed',
                        border: '1px solid rgba(99,102,241,0.2)'
                      }}>{skill}</span>
                    ))}
                  </div>

                  {/* Timeline */}
                  <div style={{ padding: '16px 24px', width: '100%' }}>
                    {milestones.map((m, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: i < milestones.length - 1 ? 12 : 0 }}>
                        <div style={{
                          width: 10, height: 10, borderRadius: '50%',
                          background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                          flexShrink: 0,
                          boxShadow: '0 0 8px rgba(99,102,241,0.5)'
                        }}></div>
                        <div>
                          <span style={{ fontSize: '0.75rem', color: '#4f46e5', fontWeight: 600 }}>{m.year} — </span>
                          <span style={{ fontSize: '0.8rem', color: '#475569' }}>{m.text}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="about-exp-badge">
              <div className="about-exp-number">2024</div>
              <div className="about-exp-text">Building<br/>since</div>
            </div>
          </div>

          {/* Text Side */}
          <div className="about-text">
            <div>
              <div className="section-label">
                <span>◈</span> About VixLabs
              </div>
              <h2 className="section-title">
                Turning ideas into<br />
                <span className="gradient-text">working products</span>
              </h2>
            </div>

            <p className="about-description">
              VixLabs started in 2024 with a shared frustration: too much agency work was slow, over-promised and thin once you looked under the hood. That is still the thing we try hardest not to become.
            </p>

            <p className="about-description">
              We work with startups, businesses and founders who need a reliable technology partner rather than a vendor. We start by understanding the problem, then pick the technology, whether that turns out to be an AI agent, a web app, a mobile build or an automation workflow. You talk to the people writing the code, you see progress every week, and nothing ships that we would not be happy to maintain ourselves.
            </p>

            <div className="about-values">
              {values.map(val => (
                <div key={val} className="about-value-item">
                  <div className="about-value-dot"></div>
                  {val}
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <button
                className="btn btn-primary"
                onClick={() => scrollToEl('#contact')}
                id="about-cta-primary"
              >
                Work with us
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => scrollToEl('#portfolio')}
                id="about-cta-secondary"
              >
                See our work
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
