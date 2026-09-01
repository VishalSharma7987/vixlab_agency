import Icon from './Icon'
import { useReveal, useCardTilt } from '../lib/motion'
import SplitHeading from './SplitText'

const reasons = [
  {
    icon: 'layers',
    title: 'Design that fits the brand',
    desc: 'No template look. We design around what your business actually sells and who is buying it, then build the components to match.',
    color: '#7c3aed',
    bg: 'rgba(139,92,246,0.12)',
  },
  {
    icon: 'gauge',
    title: 'Fast where it counts',
    desc: 'We budget page weight the same way we budget hours. Lazy loading, image pipelines and a CDN come standard, not as an upsell.',
    color: '#b45309',
    bg: 'rgba(245,158,11,0.1)',
  },
  {
    icon: 'search',
    title: 'Search-friendly by default',
    desc: 'Semantic markup, clean URLs, real metadata and structured data from day one. Retrofitting SEO after launch is always more expensive.',
    color: '#047857',
    bg: 'rgba(16,185,129,0.1)',
  },
  {
    icon: 'cpu',
    title: 'Automation that saves real hours',
    desc: 'We start by asking which task eats your week. If an AI agent or an n8n workflow does not clearly beat the manual version, we say so.',
    color: '#4f46e5',
    bg: 'rgba(99,102,241,0.12)',
  },
  {
    icon: 'headset',
    title: 'You get a person, not a ticket',
    desc: 'One point of contact who knows your project. Retainer clients get same-day responses on weekdays and a number to call when it is urgent.',
    color: '#0e7490',
    bg: 'rgba(6,182,212,0.1)',
  },
  {
    icon: 'trending',
    title: 'Built to grow into',
    desc: 'Sensible architecture, documented decisions and code your next developer can read. We would rather be replaceable than indispensable.',
    color: '#be185d',
    bg: 'rgba(236,72,153,0.1)',
  },
]

export default function WhyChoose() {
  const reveal = useReveal()
  const tilt = useCardTilt('.why-card')

  return (
    <section className="section why-choose reveal-group" id="why-choose" ref={reveal}>
      <div className="container">
        <div className="section-header reveal-head">
          <div className="section-label"><span>◈</span> Why VixLabs</div>
          <h2 className="section-title">
            <SplitHeading
              parts={[
                'Why clients ',
                { word: 'stay with us', className: 'gradient-text' },
              ]}
            />
          </h2>
          <p className="section-description">
            Most of our work comes from repeat clients and referrals. These are the reasons they give.
          </p>
        </div>

        <div className="why-grid tilt-grid" ref={tilt}>
          {reasons.map((reason, i) => (
            <div key={i} className="glass-card why-card reveal-item" id={`why-card-${i}`} style={{ '--i': i }}>
              <div
                className="why-icon-wrap"
                style={{ background: reason.bg }}
              >
                <Icon name={reason.icon} size={28} color={reason.color} />
              </div>
              <div className="why-title" style={{ color: '#0f172a' }}>{reason.title}</div>
              <div className="why-desc">{reason.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
