import Icon from './Icon'

const reasons = [
  {
    icon: 'layers',
    title: 'Design that fits the brand',
    desc: 'No template look. We design around what your business actually sells and who is buying it, then build the components to match.',
    color: '#8b5cf6',
    bg: 'rgba(139,92,246,0.12)',
  },
  {
    icon: 'gauge',
    title: 'Fast where it counts',
    desc: 'We budget page weight the same way we budget hours. Lazy loading, image pipelines and a CDN come standard, not as an upsell.',
    color: '#f59e0b',
    bg: 'rgba(245,158,11,0.1)',
  },
  {
    icon: 'search',
    title: 'Search-friendly by default',
    desc: 'Semantic markup, clean URLs, real metadata and structured data from day one. Retrofitting SEO after launch is always more expensive.',
    color: '#10b981',
    bg: 'rgba(16,185,129,0.1)',
  },
  {
    icon: 'cpu',
    title: 'Automation that saves real hours',
    desc: 'We start by asking which task eats your week. If an AI agent or an n8n workflow does not clearly beat the manual version, we say so.',
    color: '#6366f1',
    bg: 'rgba(99,102,241,0.12)',
  },
  {
    icon: 'headset',
    title: 'You get a person, not a ticket',
    desc: 'One point of contact who knows your project. Retainer clients get same-day responses on weekdays and a number to call when it is urgent.',
    color: '#06b6d4',
    bg: 'rgba(6,182,212,0.1)',
  },
  {
    icon: 'trending',
    title: 'Built to grow into',
    desc: 'Sensible architecture, documented decisions and code your next developer can read. We would rather be replaceable than indispensable.',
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
            Why clients{' '}
            <span className="gradient-text">stay with us</span>
          </h2>
          <p className="section-description">
            Most of our work comes from repeat clients and referrals. These are the reasons they give.
          </p>
        </div>

        <div className="why-grid">
          {reasons.map((reason, i) => (
            <div key={i} className="glass-card why-card" id={`why-card-${i}`}>
              <div
                className="why-icon-wrap"
                style={{ background: reason.bg }}
              >
                <Icon name={reason.icon} size={28} color={reason.color} />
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
