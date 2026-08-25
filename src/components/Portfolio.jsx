import { useState } from 'react'

const projects = [
  {
    title: 'NeoCommerce Platform',
    category: 'Web Development',
    desc: 'Full-stack e-commerce platform with AI-powered product recommendations, real-time inventory management and React frontend.',
    tech: ['React', 'Node.js', 'MongoDB', 'AI'],
    emoji: '🛒',
    bg: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.1))',
    filter: 'web',
  },
  {
    title: 'HealthTrack Mobile App',
    category: 'Mobile App',
    desc: 'React Native fitness and health tracking app with wearable integrations, AI health insights, and gamified progress tracking.',
    tech: ['React Native', 'Firebase', 'HealthKit', 'TensorFlow'],
    emoji: '❤️',
    bg: 'linear-gradient(135deg, rgba(236,72,153,0.2), rgba(244,63,94,0.1))',
    filter: 'mobile',
  },
  {
    title: 'AutoFlow n8n Suite',
    category: 'Automation',
    desc: 'Complex n8n workflow automation system connecting CRM, email marketing, invoicing, and Slack — saving 40+ hours/week.',
    tech: ['n8n', 'HubSpot', 'Slack', 'APIs'],
    emoji: '⚡',
    bg: 'linear-gradient(135deg, rgba(245,158,11,0.2), rgba(16,185,129,0.1))',
    filter: 'automation',
  },
  {
    title: 'AI Customer Support Agent',
    category: 'AI & Automation',
    desc: 'GPT-4 powered customer support agent trained on product docs, handling 90% of tickets autonomously with seamless handoffs.',
    tech: ['GPT-4', 'LangChain', 'Python', 'Pinecone'],
    emoji: '🤖',
    bg: 'linear-gradient(135deg, rgba(16,185,129,0.2), rgba(6,182,212,0.1))',
    filter: 'ai',
  },
  {
    title: 'LuxeRealty Website',
    category: 'Web Design',
    desc: 'Premium real estate agency website with 3D property previews, virtual tours, and an AI-powered property recommendation engine.',
    tech: ['Next.js', 'Three.js', 'Tailwind', 'Vercel'],
    emoji: '🏠',
    bg: 'linear-gradient(135deg, rgba(59,130,246,0.2), rgba(99,102,241,0.1))',
    filter: 'web',
  },
  {
    title: 'Brand Manifesto Videos',
    category: '3D Animation',
    desc: 'Series of 3D animated brand videos and motion graphics for a tech startup, doubling their social media engagement rate.',
    tech: ['Blender', 'After Effects', 'Cinema 4D'],
    emoji: '🎬',
    bg: 'linear-gradient(135deg, rgba(139,92,246,0.2), rgba(236,72,153,0.1))',
    filter: 'design',
  },
]

const filters = [
  { label: 'All Projects', value: 'all' },
  { label: 'Web', value: 'web' },
  { label: 'Mobile', value: 'mobile' },
  { label: 'AI & Automation', value: 'ai' },
  { label: 'Automation', value: 'automation' },
  { label: 'Design', value: 'design' },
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
            Projects That <span className="gradient-text">Define Us</span>
          </h2>
          <p className="section-description">
            A handpicked selection of our best work — from web apps and mobile products to AI solutions and automation workflows.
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
                <span style={{ fontSize: '4rem' }}>{project.emoji}</span>
              </div>

              <div className="portfolio-info">
                <div className="portfolio-category">{project.category}</div>
                <h3 className="portfolio-title">{project.title}</h3>
                <p className="portfolio-desc">{project.desc}</p>
                <div className="portfolio-tech">
                  {project.tech.map(t => (
                    <span key={t} className="portfolio-tech-tag">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
