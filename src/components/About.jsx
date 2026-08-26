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
    { year: '2022', text: 'Started as two freelancers' },
    { year: '2023', text: 'Took on our first automation work' },
    { year: '2024', text: 'Crossed 50 delivered projects' },
    { year: '2025', text: 'Team of eight, still no middlemen' },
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
                  <div className="about-avatar">VS</div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '1.1rem', color: '#f8fafc' }}>VixLabs Agency</div>
                    <div style={{ fontSize: '0.85rem', color: '#64748b', marginTop: 4 }}>Pune, India</div>
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center', padding: '0 20px' }}>
                    {['Web Dev', 'AI Builder', 'UI/UX', 'Automation'].map(skill => (
                      <span key={skill} style={{
                        padding: '4px 12px',
                        borderRadius: '100px',
                        fontSize: '0.72rem',
                        fontWeight: 500,
                        background: 'rgba(99,102,241,0.12)',
                        color: '#a78bfa',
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
                          <span style={{ fontSize: '0.75rem', color: '#6366f1', fontWeight: 600 }}>{m.year} — </span>
                          <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{m.text}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="about-exp-badge">
              <div className="about-exp-number">3+</div>
              <div className="about-exp-text">Years<br/>in business</div>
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
              VixLabs started in 2022 with two people and a shared frustration: too much agency work was slow, over-promised and thin once you looked under the hood. We are eight now, and that is still the thing we try hardest not to become.
            </p>

            <p className="about-description">
              We work with founders and small teams who need a product built well and explained clearly. You talk to the people writing the code, you see progress every week, and nothing gets shipped that we would not be happy to maintain ourselves.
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
                onClick={() => document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' })}
                id="about-cta-primary"
              >
                Work with us
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => document.querySelector('#portfolio').scrollIntoView({ behavior: 'smooth' })}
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
