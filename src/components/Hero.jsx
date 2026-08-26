import { useEffect, useRef } from 'react'
import Icon from './Icon'

export default function Hero() {
  const progressRef = useRef(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      if (progressRef.current) {
        const fills = progressRef.current.querySelectorAll('.hero-progress-fill')
        fills.forEach(fill => {
          fill.style.width = fill.getAttribute('data-width')
        })
      }
    }, 300)
    return () => clearTimeout(timer)
  }, [])

  const handleScroll = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero" id="hero">
      <div className="hero-bg">
        <div className="hero-grid"></div>
        <div className="hero-orb-1"></div>
        <div className="hero-orb-2"></div>
        <div className="hero-orb-3"></div>
      </div>

      <div className="container">
        <div className="hero-content">
          {/* Left: Text */}
          <div className="hero-text">
            <div className="hero-badge">
              <span className="glow-dot"></span>
              Pune, India · Taking on new projects
            </div>

            <h1 className="hero-title">
              We design and build{' '}
              <span className="shimmer-text">software</span>
              <br />
              businesses{' '}
              <span className="gradient-text">depend on</span>
            </h1>

            <p className="hero-desc">
              VixLabs is a technology studio in Pune. We build websites, mobile apps and automation systems for growing companies, and we stay involved long after launch.
            </p>

            <div className="hero-actions">
              <button
                id="hero-start-project"
                className="btn btn-primary"
                onClick={() => handleScroll('#contact')}
              >
                Start a project
              </button>
              <button
                id="hero-view-work"
                className="btn btn-secondary"
                onClick={() => handleScroll('#portfolio')}
              >
                See our work
                <Icon name="arrowDown" size={16} style={{ marginLeft: 8, verticalAlign: '-3px' }} />
              </button>
            </div>

            <div className="hero-stats">
              {[
                { value: '50+', label: 'Projects shipped' },
                { value: '30+', label: 'Clients served' },
                { value: '3 yrs', label: 'In business' },
              ].map(stat => (
                <div key={stat.label} className="hero-stat">
                  <span className="hero-stat-value">{stat.value}</span>
                  <span className="hero-stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Visual Dashboard Card */}
          <div className="hero-visual">
            <div className="hero-card-main" ref={progressRef}>
              <div className="hero-card-header">
                <div className="hero-card-icon">
                  <Icon name="trending" size={20} color="white" strokeWidth={2} />
                </div>
                <div>
                  <div className="hero-card-title">The studio right now</div>
                  <div className="hero-card-subtitle">Updated this quarter</div>
                </div>
              </div>

              <div className="hero-stats-grid">
                {[
                  { value: '8', label: 'Active projects' },
                  { value: '50+', label: 'Delivered' },
                  { value: '24h', label: 'Reply time' },
                  { value: '2022', label: 'Founded' },
                ].map(item => (
                  <div key={item.label} className="hero-mini-stat">
                    <div className="hero-mini-stat-value">{item.value}</div>
                    <div className="hero-mini-stat-label">{item.label}</div>
                  </div>
                ))}
              </div>

              <div style={{
                fontSize: '0.7rem',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: '#475569',
                fontWeight: 600,
                marginBottom: 2,
              }}>
                Where our work goes
              </div>

              {[
                { label: 'Web & product build', pct: '45%' },
                { label: 'Automation & AI', pct: '30%' },
                { label: 'Design & mobile', pct: '25%' },
              ].map(item => (
                <div key={item.label} className="hero-progress-item">
                  <div className="hero-progress-header">
                    <span>{item.label}</span>
                    <span>{item.pct}</span>
                  </div>
                  <div className="hero-progress-bar">
                    <div
                      className="hero-progress-fill"
                      style={{ width: '0%' }}
                      data-width={item.pct}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            {/* Floating Badges */}
            <div className="hero-floating-badge hero-floating-badge-1">
              <span style={{ color: '#10b981' }}>●</span>
              <span style={{ color: '#94a3b8' }}>React + Node</span>
            </div>
            <div className="hero-floating-badge hero-floating-badge-2">
              <Icon name="cpu" size={14} color="#94a3b8" />
              <span style={{ color: '#94a3b8' }}>AI integrations</span>
            </div>
            <div className="hero-floating-badge hero-floating-badge-3">
              <Icon name="workflow" size={14} color="#94a3b8" />
              <span style={{ color: '#94a3b8' }}>n8n workflows</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
