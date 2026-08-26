import { useState } from 'react'
import Icon from './Icon'

const projects = [
  {
    title: 'NeoCommerce',
    category: 'Web Development',
    client: 'D2C retail, Mumbai',
    desc: 'Replaced a slow Shopify build with a custom storefront. Inventory syncs across three warehouses and checkout went from six steps to two.',
    result: 'Checkout completion up 31%',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    initials: 'NC',
    bg: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.1))',
    filter: 'web',
  },
  {
    title: 'HealthTrack',
    category: 'Mobile App',
    client: 'Fitness startup, Bengaluru',
    desc: 'React Native app for a coaching business. Syncs with Apple Health and Google Fit, and coaches get a web panel to review client progress.',
    result: '12k installs in the first quarter',
    tech: ['React Native', 'Firebase', 'HealthKit'],
    initials: 'HT',
    bg: 'linear-gradient(135deg, rgba(236,72,153,0.2), rgba(244,63,94,0.1))',
    filter: 'mobile',
  },
  {
    title: 'AutoFlow',
    category: 'Automation',
    client: 'Logistics firm, Pune',
    desc: 'Their ops team was rekeying orders between a CRM, an invoicing tool and Slack. We moved the whole chain into n8n with error alerting.',
    result: 'Around 40 hours a week returned to the team',
    tech: ['n8n', 'HubSpot', 'Slack', 'REST APIs'],
    initials: 'AF',
    bg: 'linear-gradient(135deg, rgba(245,158,11,0.2), rgba(16,185,129,0.1))',
    filter: 'automation',
  },
  {
    title: 'Support Agent',
    category: 'AI & Automation',
    client: 'SaaS company, Dubai',
    desc: 'A support assistant trained on their documentation and past tickets. It answers what it can and hands the rest to a human with context attached.',
    result: 'First-response time down from 6h to under a minute',
    tech: ['LLM APIs', 'LangChain', 'Python', 'Pinecone'],
    initials: 'SA',
    bg: 'linear-gradient(135deg, rgba(16,185,129,0.2), rgba(6,182,212,0.1))',
    filter: 'ai',
  },
  {
    title: 'LuxeRealty',
    category: 'Web Design',
    client: 'Real estate agency, Pune',
    desc: 'A listings site their agents can update without calling us. Virtual tours, saved searches and a CMS built around how the team already worked.',
    result: 'Enquiries doubled in four months',
    tech: ['Next.js', 'Sanity', 'Tailwind', 'Vercel'],
    initials: 'LR',
    bg: 'linear-gradient(135deg, rgba(59,130,246,0.2), rgba(99,102,241,0.1))',
    filter: 'web',
  },
]

const filters = [
  { label: 'All work', value: 'all' },
  { label: 'Web', value: 'web' },
  { label: 'Mobile', value: 'mobile' },
  { label: 'AI', value: 'ai' },
  { label: 'Automation', value: 'automation' },
]

export default function Portfolio() {
  const [active, setActive] = useState('all')

  const filtered = active === 'all'
    ? projects
    : projects.filter(p => p.filter === active)

  return (
    <section className="section portfolio" id="portfolio">
      <div className="container">
        <div className="section-header">
          <div className="section-label"><span>◈</span> Our Work</div>
          <h2 className="section-title">
            Recent <span className="gradient-text">work</span>
          </h2>
          <p className="section-description">
            Five projects from the last two years, with what changed for the client afterwards. All of them were built under NDA, so the screenshots and live links stay out of it.
          </p>
        </div>

        <div className="portfolio-filter">
          {filters.map(f => (
            <button
              key={f.value}
              className={`filter-btn ${active === f.value ? 'active' : ''}`}
              onClick={() => setActive(f.value)}
              id={`filter-${f.value}`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="portfolio-grid">
          {filtered.map((project, i) => (
            <div key={i} className="portfolio-card" id={`project-card-${i}`}>
              {/* Project Visual */}
              <div
                className="portfolio-img-placeholder"
                style={{ background: project.bg }}
              >
                <span style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: '2.4rem',
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                  color: 'rgba(248,250,252,0.85)',
                }}>{project.initials}</span>
              </div>

              <div className="portfolio-info">
                <div className="portfolio-category">{project.category} · {project.client}</div>
                <h3 className="portfolio-title">{project.title}</h3>
                <p className="portfolio-desc">{project.desc}</p>
                <p style={{
                  fontSize: '0.82rem',
                  color: '#10b981',
                  fontWeight: 500,
                  margin: 0,
                }}>{project.result}</p>
                <div className="portfolio-tech">
                  {project.tech.map(t => (
                    <span key={t} className="portfolio-tech-tag">{t}</span>
                  ))}
                </div>

                <div className="portfolio-note">
                  <Icon name="lock" size={13} strokeWidth={1.7} />
                  <span>
                    Private client project. The client has asked us not to publish
                    screenshots or a live link, so we have left them out. Happy to
                    walk you through it on a call.
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
