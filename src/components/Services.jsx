const services = [
  {
    icon: '🌐',
    title: 'Website Design & Development',
    desc: 'We craft stunning, high-performance websites tailored to your brand. From landing pages to complex web apps — pixel-perfect, fast, and SEO-optimized.',
    tags: ['React', 'Next.js', 'WordPress', 'Webflow'],
    color1: '#6366f1',
    color2: '#8b5cf6',
    bg: 'rgba(99,102,241,0.1)',
  },
  {
    icon: '📱',
    title: 'Mobile App Development',
    desc: 'Cross-platform mobile apps for iOS and Android built with React Native. Smooth UX, powerful features, and seamless performance on all devices.',
    tags: ['React Native', 'Flutter', 'iOS', 'Android'],
    color1: '#06b6d4',
    color2: '#3b82f6',
    bg: 'rgba(6,182,212,0.1)',
  },
  {
    icon: '🎨',
    title: 'UI/UX Design',
    desc: 'Beautiful, intuitive interfaces that users love. We design comprehensive product experiences from wireframes to polished, production-ready designs.',
    tags: ['Figma', 'Prototyping', 'Research', 'Design Systems'],
    color1: '#ec4899',
    color2: '#f43f5e',
    bg: 'rgba(236,72,153,0.1)',
  },
  {
    icon: '📣',
    title: 'Social Media Management',
    desc: 'Full-stack social media strategy, content creation, and growth hacking. Build a powerful online presence and connect with your audience.',
    tags: ['Strategy', 'Content', 'Analytics', 'Ads'],
    color1: '#f59e0b',
    color2: '#ef4444',
    bg: 'rgba(245,158,11,0.1)',
  },
  {
    icon: '🎬',
    title: '3D Video & Animation',
    desc: 'Captivating 3D animations, product videos, explainer reels, and motion graphics that bring your brand to life and drive conversions.',
    tags: ['3D', 'After Effects', 'Motion', 'Blender'],
    color1: '#8b5cf6',
    color2: '#ec4899',
    bg: 'rgba(139,92,246,0.1)',
  },
  {
    icon: '🤖',
    title: 'AI Agents & Automation',
    desc: 'Custom AI agents, chatbots, and LLM-powered tools built to automate complex business workflows and supercharge your team\'s productivity.',
    tags: ['GPT-4', 'LangChain', 'AutoGen', 'Python'],
    color1: '#10b981',
    color2: '#06b6d4',
    bg: 'rgba(16,185,129,0.1)',
  },
  {
    icon: '⚡',
    title: 'n8n Workflow Automation',
    desc: 'Powerful no-code to full-code automation using n8n. Connect your tools, automate repetitive tasks, and build intelligent business workflows.',
    tags: ['n8n', 'Zapier', 'APIs', 'Integrations'],
    color1: '#f59e0b',
    color2: '#10b981',
    bg: 'rgba(245,158,11,0.08)',
  },
  {
    icon: '🛡️',
    title: 'Complete IT Support',
    desc: 'End-to-end technical support — cloud infrastructure, server management, cybersecurity, and ongoing maintenance. Your tech partner 24/7.',
    tags: ['Cloud', 'DevOps', 'Security', 'Support'],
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
            End-to-End <span className="gradient-text">Tech Solutions</span>
          </h2>
          <p className="section-description">
            From concept to launch, we deliver every layer of your digital stack — design, development, automation, and support.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, i) => (
            <div
              key={i}
              className="glass-card service-card"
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
                <span style={{ fontSize: '1.5rem' }}>{service.icon}</span>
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
