import Icon from './Icon'

export default function CTASection() {
  const handleContact = () => {
    document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="cta-section" id="cta">
      <div className="container">
        <div className="cta-box">
          {/* Decorative orbs */}
          <div style={{
            position: 'absolute',
            width: '300px',
            height: '300px',
            top: '-100px',
            right: '-50px',
            background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)',
            borderRadius: '50%',
            pointerEvents: 'none',
          }}></div>
          <div style={{
            position: 'absolute',
            width: '200px',
            height: '200px',
            bottom: '-50px',
            left: '5%',
            background: 'radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)',
            borderRadius: '50%',
            pointerEvents: 'none',
          }}></div>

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
              <button id="cta-start-project" className="btn btn-primary" onClick={handleContact} style={{ fontSize: '1rem', padding: '16px 32px' }}>
                Start a project
              </button>
              <a
                href="https://wa.me/917987693324"
                id="cta-whatsapp"
                className="btn btn-secondary"
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: '1rem', padding: '16px 32px' }}
              >
                Message on WhatsApp
              </a>
            </div>

            <div style={{
              marginTop: 40,
              display: 'flex',
              gap: 32,
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}>
              {[
                'First call is free',
                'NDA on request',
                'Fixed price or hourly, your call',
                'You own the code',
              ].map((text, i) => (
                <div key={i} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: '0.875rem',
                  color: '#64748b',
                }}>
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
