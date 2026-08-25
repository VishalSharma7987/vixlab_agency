const skills = [
  { name: 'Frontend Engineering', level: 95 },
  { name: 'Backend Systems', level: 88 },
  { name: 'AI & Automation', level: 90 },
  { name: 'Workflow Automation (n8n)', level: 93 },
  { name: 'UI/UX Design', level: 85 },
  { name: 'Mobile Development', level: 82 },
]

const techStack = [
  'React', 'Next.js', 'Node.js', 'Python', 'React Native',
  'GPT-4', 'LangChain', 'n8n', 'Figma', 'MongoDB', 'Firebase',
  'Three.js', 'Tailwind', 'Docker', 'AWS', 'Vercel'
]

export default function Team() {
  return (
    <section className="section team" id="team">
      <div className="container">
        <div className="section-header">
          <div className="section-label"><span>◈</span> Who We Are</div>
          <h2 className="section-title">
            The Team Behind <span className="gradient-text">VixLabs</span>
          </h2>
        </div>

        <div className="founder-grid">
          {/* Team Card */}
          <div className="glass-card founder-card">
            <div className="founder-avatar">VL</div>

            <div>
              <div className="founder-name">VixLabs Team</div>
              <div className="founder-title">
                Designers · Developers · AI Engineers
              </div>
            </div>

            <div className="founder-skills">
              {['Frontend', 'AI Systems', 'Automation', 'UI/UX', 'Backend', 'Mobile'].map(skill => (
                <span key={skill} className="founder-skill">{skill}</span>
              ))}
            </div>

            <div className="founder-achievements">
              <div className="founder-achievement">
                <div className="founder-achievement-value">50+</div>
                <div className="founder-achievement-label">Projects</div>
              </div>
              <div className="founder-achievement">
                <div className="founder-achievement-value">3+</div>
                <div className="founder-achievement-label">Years Experience</div>
              </div>
              <div className="founder-achievement">
                <div className="founder-achievement-value">30+</div>
                <div className="founder-achievement-label">Clients</div>
              </div>
            </div>
          </div>

          {/* Team Description */}
          <div className="founder-text">
            <p className="founder-bio">
              We are a small but focused team of builders who genuinely enjoy creating things that work in the real world. At VixLabs, we don’t just design interfaces — we build complete systems that help businesses grow, automate, and scale.
            </p>
            <p className="founder-bio">
              Our team works across frontend, backend, AI, and automation. From clean React interfaces to intelligent workflows and integrations, everything we build is designed with performance and usability in mind.
            </p>
            <p className="founder-bio">
              What makes us different is simple — we care about outcomes. Every project we take on is approached with a problem-solving mindset, not just a development checklist.
            </p>

            {/* Skill Bars */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 8 }}>
              {skills.map(skill => (
                <div key={skill.name} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                    <span style={{ color: '#7e858d', fontWeight: 500 }}>{skill.name}</span>
                    <span style={{ color: '#6366f1', fontWeight: 600 }}>{skill.level}%</span>
                  </div>
                  <div style={{ height: 6, background: 'rgba(255,255,255,0.06)', borderRadius: 6, overflow: 'hidden' }}>
                    <div style={{
                      height: '100%',
                      width: `${skill.level}%`,
                      background: 'linear-gradient(90deg, #6366f1, #8b5cf6)',
                      borderRadius: 6,
                      transition: 'width 1.5s ease',
                    }}></div>
                  </div>
                </div>
              ))}
            </div>

            {/* Tech Stack */}
            <div>
              <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#475569', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Technologies We Use
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {techStack.map(tech => (
                  <span key={tech} style={{
                    padding: '5px 14px',
                    borderRadius: '100px',
                    fontSize: '0.775rem',
                    fontWeight: 500,
                    background: 'rgba(255,255,255,0.04)',
                    color: '#94a3b8',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}>{tech}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}