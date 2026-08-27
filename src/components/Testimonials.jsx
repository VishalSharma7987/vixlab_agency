import { useReveal } from '../lib/motion'
const testimonials = [
  {
    stars: 5,
    text: "We had been quoted twice as much elsewhere for half the scope. What stood out was that they pushed back on two features we did not need, which is not what you expect from an agency being paid by the hour.",
    role: 'Founder',
    sector: 'D2C fashion brand',
    color: '#4f46e5',
  },
  {
    stars: 5,
    text: "The automation work paid for itself in about two months. My ops team stopped copying order data between four tools and I stopped hearing about it in every stand-up.",
    role: 'Operations Director',
    sector: 'Logistics company',
    color: '#047857',
  },
  {
    stars: 5,
    text: "Good communication throughout, which sounds like faint praise until you have worked with an agency that goes quiet for three weeks. We had a demo every fortnight and the launch date did not move.",
    role: 'Product Lead',
    sector: 'Fitness app',
    color: '#be185d',
  },
  {
    stars: 4,
    text: "The automation build connected everything we use and killed our manual reporting. Onboarding took longer than we expected, mostly because our own data was a mess, and they were straight with us about that.",
    role: 'Marketing Director',
    sector: 'B2B services firm',
    color: '#0e7490',
  },
  {
    stars: 5,
    text: "They built our platform from scratch and handed over documentation our in-house team could actually pick up. A year later we are still running it without them, which I mean as a compliment.",
    role: 'CTO',
    sector: 'SaaS company',
    color: '#b45309',
  },
]

export default function Testimonials() {
  const reveal = useReveal()

  return (
    <section className="section testimonials reveal-group" id="testimonials" ref={reveal}>
      <div className="container">
        <div className="section-header reveal-head">
          <div className="section-label"><span>◈</span> Client Stories</div>
          <h2 className="section-title">
            What clients <span className="gradient-text">say afterwards</span>
          </h2>
          <p className="section-description">
            Collected after handover, unedited. Names and company names are withheld because the projects sit under NDA, which is also why you will not find logos on this page.
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div key={i} className="glass-card testimonial-card reveal-item" id={`testimonial-${i}`} style={{ '--i': i }}>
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
                  aria-hidden="true"
                >
                  ”
                </div>
                <div>
                  <div className="testimonial-name">{t.role}</div>
                  <div className="testimonial-role">{t.sector}</div>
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
            { value: '30+', label: 'Clients served' },
            { value: '50+', label: 'Projects delivered' },
            { value: '60%', label: 'Work from referrals' },
            { value: '24h', label: 'Average reply time' },
          ].map((stat, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '2rem',
                fontWeight: 800,
                background: 'linear-gradient(135deg, #6366f1, #7c3aed)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>{stat.value}</div>
              <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: 4 }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
