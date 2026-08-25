const testimonials = [
  {
    stars: 5,
    text: "VixLabs completely transformed our online presence. The website they built for us is not just beautiful — it's converting visitors into customers at 3x our previous rate. Outstanding work!",
    name: 'Priya Mehta',
    role: 'CEO, StyleVault India',
    initials: 'PM',
    color: '#6366f1',
  },
  {
    stars: 5,
    text: "The AI automation workflows Vishal built for our business saved us 50+ hours of manual work every single week. The ROI was visible within the first month. Truly game-changing.",
    name: 'Rahul Joshi',
    role: 'Founder, LogisTech Solutions',
    initials: 'RJ',
    color: '#10b981',
  },
  {
    stars: 5,
    text: "We hired VixLabs for our mobile app and they delivered something even better than we imagined. The UI is stunning, it's fast, and our users absolutely love it. Will work with them again!",
    name: 'Sarah K.',
    role: 'Product Lead, FitPulse App',
    initials: 'SK',
    color: '#ec4899',
  },
  {
    stars: 5,
    text: "Vishal and his team are genuinely talented. Their n8n automation setup connected all our tools and completely eliminated our manual reporting. Fantastic communication throughout.",
    name: 'Arjun Verma',
    role: 'Marketing Director, GrowthCo',
    initials: 'AV',
    color: '#06b6d4',
  },
  {
    stars: 5,
    text: "The 3D animation videos VixLabs created for our product launch got over 500K views in 2 weeks. Professional, creative, and delivered ahead of schedule. Highly recommended!",
    name: 'Deepika Nair',
    role: 'Brand Manager, LuxeWear',
    initials: 'DN',
    color: '#8b5cf6',
  },
  {
    stars: 5,
    text: "From initial consultation to final delivery, VixLabs was professional, responsive, and technically brilliant. They built our SaaS platform from scratch and it's performing beyond expectations.",
    name: 'Mohammed Al-Rashid',
    role: 'CTO, CloudStack MENA',
    initials: 'MA',
    color: '#f59e0b',
  },
]

export default function Testimonials() {
  return (
    <section className="section testimonials" id="testimonials">
      <div className="container">
        <div className="section-header">
          <div className="section-label"><span>◈</span> Client Stories</div>
          <h2 className="section-title">
            Loved by <span className="gradient-text">Clients Worldwide</span>
          </h2>
          <p className="section-description">
            Don't take our word for it — hear directly from the businesses we've helped transform with technology.
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div key={i} className="glass-card testimonial-card" id={`testimonial-${i}`}>
              <div className="testimonial-stars">
                {Array.from({ length: t.stars }).map((_, j) => (
                  <span key={j} className="star">★</span>
                ))}
              </div>

              <p className="testimonial-text">"{t.text}"</p>

              <div className="testimonial-author">
                <div
                  className="testimonial-avatar"
                  style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}99)` }}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="testimonial-name">{t.name}</div>
                  <div className="testimonial-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Stats */}
        <div style={{
          marginTop: 48,
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 20,
          padding: '32px',
          background: 'rgba(99,102,241,0.05)',
          border: '1px solid rgba(99,102,241,0.12)',
          borderRadius: 20,
        }}>
          {[
            { value: '30+', label: 'Happy Clients' },
            { value: '98%', label: 'Satisfaction Rate' },
            { value: '50+', label: 'Projects Done' },
            { value: '5.0★', label: 'Average Rating' },
          ].map((stat, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '2rem',
                fontWeight: 800,
                background: 'linear-gradient(135deg, #6366f1, #a78bfa)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>{stat.value}</div>
              <div style={{ fontSize: '0.8rem', color: '#475569', marginTop: 4 }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
