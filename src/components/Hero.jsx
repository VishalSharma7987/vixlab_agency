import { useEffect, useRef } from 'react'
import { useParallax, useMagnetic, useCountUp } from '../lib/motion'
import { scrollToEl } from '../lib/smoothScroll'

/* Splits a phrase into per-character spans so the headline can rise
   letter by letter. `from` keeps the stagger running across lines. */
function Split({ text, from = 0 }) {
  let n = from
  return text.split('').map((ch, i) => {
    if (ch === ' ') return <span className="split-space" key={i} />
    const el = (
      <span className="split-char" style={{ '--c': n }} key={i}>
        {ch}
      </span>
    )
    n += 1
    return el
  })
}

function Stat({ value, label }) {
  const ref = useCountUp(value)
  return (
    <div className="hero-stat">
      <span className="hero-stat-value" ref={ref}>{value}</span>
      <span className="hero-stat-label">{label}</span>
    </div>
  )
}
import Icon from './Icon'

export default function Hero() {
  const progressRef = useRef(null)
  const orb1 = useParallax(0.06)
  const orb2 = useParallax(-0.09)
  const orb3 = useParallax(0.04)
  const magA = useMagnetic()
  const magB = useMagnetic()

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

  const handleScroll = (href) => scrollToEl(href)

  return (
    <section className="hero" id="hero">
      <div className="hero-bg">
        <div className="hero-grid"></div>
        <div className="hero-orb-1" ref={orb1}></div>
        <div className="hero-orb-2" ref={orb2}></div>
        <div className="hero-orb-3" ref={orb3}></div>
      </div>

      <div className="container">
        <div className="hero-content">
          {/* Left: Text */}
          <div className="hero-text hero-in">
            <div className="hero-badge">
              <span className="glow-dot"></span>
              AI & software development · Taking on new projects
            </div>

            <h1 className="hero-title">
              <span className="split-line">
                <Split text="We build " />
                <span className="split-word" style={{ '--c': 9 }}>
                  <span className="shimmer-text">AI</span>
                </span>
                <Split text=" and software" from={11} />
              </span>
              <span className="split-line">
                <Split text="businesses " from={23} />
                <span className="split-word" style={{ '--c': 33 }}>
                  <span className="gradient-text">depend on</span>
                </span>
              </span>
            </h1>

            <p className="hero-desc">
              VixLabs is an AI and software development studio. We build AI agents, web and mobile apps, and automation that fits how your business already works, then stay involved long after launch.
            </p>

            <div className="hero-actions">
              <span className="magnetic" ref={magA}>
                <button
                  id="hero-start-project"
                  className="btn btn-primary"
                  onClick={() => handleScroll('#contact')}
                >
                  Start a project
                </button>
              </span>
              <span className="magnetic" ref={magB}>
                <button
                  id="hero-view-work"
                  className="btn btn-secondary"
                  onClick={() => handleScroll('#portfolio')}
                >
                  See our work
                  <Icon name="arrowDown" size={16} style={{ marginLeft: 8, verticalAlign: '-3px' }} />
                </button>
              </span>
            </div>

            <div className="hero-stats">
              {[
                { value: '50+', label: 'Projects shipped' },
                { value: '30+', label: 'Clients served' },
                { value: '2 yrs', label: 'In business' },
              ].map(stat => (
                <Stat key={stat.label} value={stat.value} label={stat.label} />
              ))}
            </div>
          </div>

          {/* Right: Visual Dashboard Card */}
          <div className="hero-visual hero-visual-in">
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
                  { value: '2024', label: 'Founded' },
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
                color: '#64748b',
                fontWeight: 600,
                marginBottom: 2,
              }}>
                Where our work goes
              </div>

              {[
                { label: 'AI & automation', pct: '45%' },
                { label: 'Web & product build', pct: '35%' },
                { label: 'Mobile & design', pct: '20%' },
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
              <span style={{ color: '#047857' }}>●</span>
              <span style={{ color: '#475569' }}>React + Node</span>
            </div>
            <div className="hero-floating-badge hero-floating-badge-2">
              <Icon name="cpu" size={14} color="#475569" />
              <span style={{ color: '#475569' }}>AI agents & RAG</span>
            </div>
            <div className="hero-floating-badge hero-floating-badge-3">
              <Icon name="workflow" size={14} color="#475569" />
              <span style={{ color: '#475569' }}>n8n workflows</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
