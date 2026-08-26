import Icon from './Icon'

const services = [
  {
    icon: 'monitor',
    title: 'Website Design & Development',
    desc: 'Marketing sites, dashboards and full web apps. Built to load fast, rank well, and stay easy to update once we hand it over.',
    tags: ['React', 'Next.js', 'WordPress', 'Webflow'],
    color1: '#6366f1',
    color2: '#8b5cf6',
    bg: 'rgba(99,102,241,0.1)',
  },
  {
    icon: 'smartphone',
    title: 'Mobile App Development',
    desc: 'One codebase, both stores. We build in React Native so you are not paying twice for the same feature, and we handle release and review.',
    tags: ['React Native', 'Flutter', 'iOS', 'Android'],
    color1: '#06b6d4',
    color2: '#3b82f6',
    bg: 'rgba(6,182,212,0.1)',
  },
  {
    icon: 'pen',
    title: 'UI/UX Design',
    desc: 'Wireframes, prototypes and a design system your developers can actually build from. We design in Figma and stay involved through build.',
    tags: ['Figma', 'Prototyping', 'Research', 'Design Systems'],
    color1: '#ec4899',
    color2: '#f43f5e',
    bg: 'rgba(236,72,153,0.1)',
  },
  {
    icon: 'megaphone',
    title: 'Social Media Management',
    desc: 'Content calendars, creative and paid campaigns for teams that do not have someone in-house. Monthly reporting on what worked.',
    tags: ['Strategy', 'Content', 'Analytics', 'Ads'],
    color1: '#f59e0b',
    color2: '#ef4444',
    bg: 'rgba(245,158,11,0.1)',
  },
  {
    icon: 'cpu',
    title: 'AI Agents & Automation',
    desc: 'Support agents, internal assistants and document tooling built on the OpenAI and Claude APIs. Scoped around one job first, then expanded.',
    tags: ['LLM APIs', 'LangChain', 'RAG', 'Python'],
    color1: '#10b981',
    color2: '#06b6d4',
    bg: 'rgba(16,185,129,0.1)',
  },
  {
    icon: 'workflow',
    title: 'n8n Workflow Automation',
    desc: 'The repetitive work between your CRM, inbox, invoicing and spreadsheets, handled by a workflow instead of a person. Self-hosted or cloud.',
    tags: ['n8n', 'Zapier', 'APIs', 'Integrations'],
    color1: '#f59e0b',
    color2: '#10b981',
    bg: 'rgba(245,158,11,0.08)',
  },
  {
    icon: 'shield',
    title: 'Complete IT Support',
    desc: 'Hosting, servers, backups, security patches and the small fixes nobody wants to own. Monthly retainer, one person who knows your setup.',
    tags: ['Cloud', 'DevOps', 'Security', 'Support'],
    wide: true,
    color1: '#3b82f6',
    color2: '#6366f1',
    bg: 'rgba(59,130,246,0.1)',
  },
]

export default function Services() {
  return (
    <section className="section services" id="services">
      <div className="container">
        <div className="section-header">
          <div className="section-label"><span>◈</span> What We Do</div>
          <h2 className="section-title">
            Services we <span className="gradient-text">actually deliver</span>
          </h2>
          <p className="section-description">
            Seven things, done properly. If a project needs something outside this list, we will tell you and point you to someone better.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, i) => (
            <div
              key={i}
              className={`glass-card service-card${service.wide ? ' service-card--wide' : ''}`}
              id={`service-card-${i}`}
              style={{
                '--card-color1': service.color1,
                '--card-color2': service.color2,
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
