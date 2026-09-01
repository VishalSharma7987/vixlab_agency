import Icon from './Icon'
import { scrollToEl } from '../lib/smoothScroll'
import { LINKEDIN_URL } from '../lib/contact'

export default function CTASection() {
  const handleContact = () => {
    scrollToEl('#contact')
  }

  return (
    <section className="cta-section" id="cta">
      <div className="container">
        <div className="cta-box">
          {/* Decorative orbs */}
          <div className="cta-orb cta-orb-1" aria-hidden="true"></div>
          <div className="cta-orb cta-orb-2" aria-hidden="true"></div>

          <div style={{ position: 'relative', zIndex: 1 }}>
            <div className="section-label" style={{ margin: '0 auto 20px' }}>
              <span className="glow-dot"></span>
              Booking projects for next month
            </div>

            <h2 className="cta-title">
              Got something{' '}
              <span className="gradient-text">you need built?</span>
            </h2>

            <p className="cta-desc">
              Tell us what you are trying to do and we will come back with an honest view on scope, timeline and cost. If we are not the right fit, we will say that too.
            </p>

            <div className="cta-actions">
              <button id="cta-start-project" className="btn btn-primary" onClick={handleContact}>
                Start a project
              </button>
              <a
                href={LINKEDIN_URL}
                id="cta-linkedin"
                className="btn btn-secondary"
                target="_blank"
                rel="noopener noreferrer"
              >
                Message on LinkedIn
              </a>
            </div>

            <div className="cta-trust">
              {[
                'First call is free',
                'NDA on request',
                'Fixed price or hourly, your call',
                'You own the code',
              ].map((text, i) => (
                <div key={i} className="cta-trust-item">
                  <Icon name="check" size={15} color="#10b981" strokeWidth={2} />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
