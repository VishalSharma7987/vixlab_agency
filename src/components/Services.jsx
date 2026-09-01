import Icon from './Icon'
import { useReveal, useCardTilt } from '../lib/motion'
import SplitHeading from './SplitText'

const services = [
  {
    icon: 'cpu',
    title: 'AI Development',
    desc: 'AI agents, RAG systems over your own documents, chatbots and voice assistants. We scope them around one job that pays for itself, then widen from there.',
    tags: ['AI Agents', 'RAG', 'Chatbots', 'Voice AI'],
    color1: '#047857',
    color2: '#06b6d4',
    bg: 'rgba(16,185,129,0.1)',
  },
  {
    icon: 'monitor',
    title: 'Web Development',
    desc: 'Business sites, web apps and SaaS platforms in React and Next.js, plus the dashboards, admin panels and APIs that sit behind them.',
    tags: ['React', 'Next.js', 'SaaS', 'APIs'],
    color1: '#4f46e5',
    color2: '#8b5cf6',
    bg: 'rgba(99,102,241,0.1)',
  },
  {
    icon: 'smartphone',
    title: 'Mobile App Development',
    desc: 'Android and iOS from one codebase in React Native or Flutter, so you are not paying twice for the same feature. We handle release and store review.',
    tags: ['React Native', 'Flutter', 'iOS', 'Android'],
    color1: '#0e7490',
    color2: '#3b82f6',
    bg: 'rgba(6,182,212,0.1)',
  },
  {
    icon: 'workflow',
    title: 'Automation & Integrations',
    desc: 'The repetitive work between your CRM, inbox, invoicing and WhatsApp, handled by a workflow instead of a person. AI-assisted where it genuinely helps.',
    tags: ['Workflows', 'API Integrations', 'WhatsApp', 'n8n'],
    color1: '#b45309',
    color2: '#10b981',
    bg: 'rgba(245,158,11,0.08)',
  },
  {
    icon: 'pen',
    title: 'UI/UX & Product Design',
    desc: 'Figma prototypes and responsive interfaces designed around how people actually use the thing, handed to developers in a state they can build from.',
    tags: ['UI/UX', 'Figma', 'Prototyping', 'Design Systems'],
    color1: '#be185d',
    color2: '#f43f5e',
    bg: 'rgba(236,72,153,0.1)',
  },
]

export default function Services() {
  const reveal = useReveal()
  const tilt = useCardTilt('.service-card')

  return (
    <section className="section services reveal-group" id="services" ref={reveal}>
      <div className="container">
        <div className="section-header reveal-head">
          <div className="section-label"><span>◈</span> What We Do</div>
          <h2 className="section-title">
            <SplitHeading
              parts={[
                'Services we ',
                { word: 'actually deliver', className: 'gradient-text' },
              ]}
            />
          </h2>
          <p className="section-description">
            Five things, done properly. We start with the problem rather than the tech, and if a project needs something outside this list we will tell you and point you to someone better.
          </p>
        </div>

        <div className="services-grid tilt-grid" ref={tilt}>
          {services.map((service, i) => (
            <div
              key={i}
              className="glass-card service-card reveal-item"
              id={`service-card-${i}`}
              style={{
                '--card-color1': service.color1,
                '--card-color2': service.color2,
                '--i': i,
              }}
            >
              <div
                className="service-icon-wrap"
                style={{ background: service.bg }}
              >
                <Icon name={service.icon} size={24} color={service.color1} />
              </div>

              <div className="service-title">{service.title}</div>
              <div className="service-desc">{service.desc}</div>

              <div className="service-tags">
                {service.tags.map(tag => (
                  <span
                    key={tag}
                    className="service-tag"
                    style={{
                      background: service.bg,
                      color: service.color1,
                      border: `1px solid ${service.color1}30`,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
