const reasons = [
  {
    icon: '✨',
    title: 'Modern Design',
    desc: 'We create visually stunning, on-trend interfaces that leave a lasting impression and elevate your brand identity.',
    color: '#8b5cf6',
    bg: 'rgba(139,92,246,0.12)',
  },
  {
    icon: '⚡',
    title: 'Fast Performance',
    desc: 'Optimized code, lazy loading, and CDN delivery ensures your digital products load instantly on every device.',
    color: '#f59e0b',
    bg: 'rgba(245,158,11,0.1)',
  },
  {
    icon: '🔍',
    title: 'SEO Friendly',
    desc: 'Built from the ground up with SEO best practices — semantic HTML, fast load times, and structured data.',
    color: '#10b981',
    bg: 'rgba(16,185,129,0.1)',
  },
  {
    icon: '🤖',
    title: 'AI-Powered Solutions',
    desc: 'We integrate intelligent AI agents and automation tools to give your business an unfair competitive advantage.',
    color: '#6366f1',
    bg: 'rgba(99,102,241,0.12)',
  },
  {
    icon: '🛡️',
    title: 'Reliable Support',
    desc: '24/7 technical support and dedicated account management. We\'re your long-term tech partner, not just a vendor.',
    color: '#06b6d4',
    bg: 'rgba(6,182,212,0.1)',
  },
  {
    icon: '🚀',
    title: 'Scalable Technology',
    desc: 'Infrastructure designed to grow with you. From 100 to 1 million users — our tech scales without breaking a sweat.',
    color: '#ec4899',
    bg: 'rgba(236,72,153,0.1)',
  },
]

export default function WhyChoose() {
  return (
    <section className="section why-choose" id="why-choose">
      <div className="container">
        <div className="section-header">
          <div className="section-label"><span>◈</span> Why VixLabs</div>
          <h2 className="section-title">
            Built Different,{' '}
            <span className="gradient-text">Designed to Win</span>
          </h2>
          <p className="section-description">
            We combine technical excellence with creative strategy to deliver outcomes that truly matter for your business.
          </p>
        </div>

        <div className="why-grid">
          {reasons.map((reason, i) => (
            <div key={i} className="glass-card why-card" id={`why-card-${i}`}>
              <div
                className="why-icon-wrap"
                style={{ background: reason.bg }}
              >
                <span style={{ fontSize: '1.8rem' }}>{reason.icon}</span>
              </div>
              <div className="why-title" style={{ color: '#f8fafc' }}>{reason.title}</div>
              <div className="why-desc">{reason.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
