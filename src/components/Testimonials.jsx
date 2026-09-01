import { useReveal, useCountUp } from '../lib/motion'
import SplitHeading from './SplitText'

/* Counts up when it scrolls into view. useCountUp keeps any prefix and
   suffix, so '30+' and '24h' animate their digits and land on the exact
   source string. */
function Stat({ value, label }) {
  const ref = useCountUp(value)
  return (
    <div className="testimonial-stat">
      <div className="testimonial-stat-value" ref={ref}>{value}</div>
      <div className="testimonial-stat-label">{label}</div>
    </div>
  )
}

const testimonials = [
  {
    stars: 5,
    text: "We had been quoted twice as much elsewhere for half the scope. What stood out was that they pushed back on two features we did not need, which is not what you expect from an agency being paid by the hour.",
    role: 'Founder',
    color: '#4f46e5',
  },
  {
    stars: 5,
    text: "The automation work paid for itself in about two months. My ops team stopped copying order data between four tools and I stopped hearing about it in every stand-up.",
    role: 'Operations Director',
    color: '#047857',
  },
  {
    stars: 5,
    text: "Good communication throughout, which sounds like faint praise until you have worked with an agency that goes quiet for three weeks. We had a demo every fortnight and the launch date did not move.",
    role: 'Product Lead',
    color: '#be185d',
  },
  {
    stars: 4,
    text: "The automation build connected everything we use and killed our manual reporting. Onboarding took longer than we expected, mostly because our own data was a mess, and they were straight with us about that.",
    role: 'Marketing Director',
    color: '#0e7490',
  },
  {
    stars: 5,
    text: "They built our platform from scratch and handed over documentation our in-house team could actually pick up. A year later we are still running it without them, which I mean as a compliment.",
    role: 'CTO',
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
            <SplitHeading
              parts={[
                'What clients ',
                { word: 'say afterwards', className: 'gradient-text' },
              ]}
            />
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
                <div className="testimonial-name">{t.role}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Stats */}
        <div className="testimonial-stats">
          {[
            { value: '30+', label: 'Clients served' },
            { value: '50+', label: 'Projects delivered' },
            { value: '60%', label: 'Work from referrals' },
            { value: '24h', label: 'Average reply time' },
          ].map((stat) => (
            <Stat key={stat.label} value={stat.value} label={stat.label} />
          ))}
        </div>
      </div>
    </section>
  )
}
