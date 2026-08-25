import { useEffect, useRef } from 'react'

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
              Full-Service Tech Agency — Pune, India
            </div>

            <h1 className="hero-title">
              We Build{' '}
              <span className="shimmer-text">Digital</span>
              <br />
              Products That{' '}
              <span className="gradient-text">Inspire</span>
            </h1>

            <p className="hero-desc">
              VixLabs is a premium technology agency delivering cutting-edge web apps, mobile solutions, AI automation, and world-class design to businesses worldwide.
            </p>

            <div className="hero-actions">
              <button
                id="hero-start-project"
                className="btn btn-primary"
                onClick={() => handleScroll('#contact')}
              >
                🚀 Start Your Project
              </button>
              <button
                id="hero-view-work"
                className="btn btn-secondary"
                onClick={() => handleScroll('#portfolio')}
              >
                View Our Work ↓
              </button>
            </div>

            <div className="hero-stats">
              {[
                { value: '50+', label: 'Projects Delivered' },
                { value: '30+', label: 'Happy Clients' },
                { value: '5★', label: 'Avg. Rating' },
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
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                  </svg>
                </div>
                <div>
                  <div className="hero-card-title">Project Dashboard</div>
                  <div className="hero-card-subtitle">VixLabs Analytics</div>
                </div>
              </div>

              <div className="hero-stats-grid">
                {[
                  { value: '98%', label: 'Client Satisfaction' },
                  { value: '50+', label: 'Live Projects' },
                  { value: '24/7', label: 'Support' },
                  { value: '3x', label: 'Avg Growth' },
                ].map(item => (
                  <div key={item.label} className="hero-mini-stat">
                    <div className="hero-mini-stat-value">{item.value}</div>
                    <div className="hero-mini-stat-label">{item.label}</div>
                  </div>
                ))}
              </div>

              {[
                { label: 'Web Development', pct: '92%' },
                { label: 'UI/UX Design', pct: '88%' },
                { label: 'AI Automation', pct: '85%' },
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
              <span style={{ color: '#94a3b8' }}>React + Vite</span>
            </div>
            <div className="hero-floating-badge hero-floating-badge-2">
              <span>🤖</span>
              <span style={{ color: '#94a3b8' }}>AI-Powered</span>
            </div>
            <div className="hero-floating-badge hero-floating-badge-3">
              <span>⚡</span>
              <span style={{ color: '#94a3b8' }}>n8n Automation</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
