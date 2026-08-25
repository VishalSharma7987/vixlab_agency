const steps = [
  {
    number: '01',
    title: 'Discovery',
    desc: 'We start by deeply understanding your business goals, target audience, competitive landscape, and technical requirements through structured workshops.',
    icon: '🔍',
    color: '#6366f1',
  },
  {
    number: '02',
    title: 'Strategy',
    desc: 'We craft a detailed project roadmap, technology stack selection, architecture planning, and a precise timeline with clear deliverables.',
    icon: '🗺️',
    color: '#8b5cf6',
  },
  {
    number: '03',
    title: 'Design',
    desc: 'Our designers create wireframes, interactive prototypes, and high-fidelity designs that perfectly balance aesthetics with usability.',
    icon: '🎨',
    color: '#ec4899',
  },
  {
    number: '04',
    title: 'Development',
    desc: 'Our engineers build robust, scalable solutions using modern tech stacks with daily progress updates and agile sprint cycles.',
    icon: '⚙️',
    color: '#06b6d4',
  },
  {
    number: '05',
    title: 'Launch',
    desc: 'After rigorous QA testing, performance optimization, and security audits — your product goes live with a smooth deployment.',
    icon: '🚀',
    color: '#10b981',
  },
  {
    number: '06',
    title: 'Support',
    desc: 'Post-launch, we provide continuous monitoring, regular updates, feature enhancements, and dedicated technical support.',
    icon: '🛡️',
    color: '#f59e0b',
  },
]

export default function Process() {
  return (
    <section className="section process" id="process">
      <div className="container">
        <div className="section-header">
          <div className="section-label"><span>◈</span> How We Work</div>
          <h2 className="section-title">
            Our <span className="gradient-text">Proven Process</span>
          </h2>
          <p className="section-description">
            A battle-tested, six-step framework that ensures every project is delivered on time, on budget, and beyond expectations.
          </p>
        </div>

        <div className="process-steps">
          {steps.map((step, i) => (
            <div key={i} className="glass-card process-step" id={`process-step-${i}`}>
              <div
                className="process-number"
                style={{
                  background: `linear-gradient(135deg, ${step.color}, ${step.color}99)`,
                  boxShadow: `0 4px 20px ${step.color}40`,
                }}
              >
                {step.number}
              </div>
              <div style={{ fontSize: '1.8rem' }}>{step.icon}</div>
              <div className="process-step-title">{step.title}</div>
              <div className="process-step-desc">{step.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
