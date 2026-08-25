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
              Limited Spots Available
            </div>

            <h2 className="cta-title">
              Ready to Build Something{' '}
              <span className="gradient-text">Extraordinary?</span>
            </h2>

            <p className="cta-desc">
              Join 30+ businesses that trust VixLabs to deliver world-class digital products. Let's turn your vision into a product that dominates your market.
            </p>

            <div className="cta-actions">
              <button id="cta-start-project" className="btn btn-primary" onClick={handleContact} style={{ fontSize: '1rem', padding: '16px 32px' }}>
                🚀 Start Your Project Today
              </button>
              <a
                href="https://wa.me/919876543210"
                id="cta-whatsapp"
                className="btn btn-secondary"
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: '1rem', padding: '16px 32px' }}
              >
                💬 Chat on WhatsApp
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
                { icon: '✅', text: 'Free Consultation' },
                { icon: '⚡', text: 'Fast Turnaround' },
                { icon: '🔒', text: 'NDA Protected' },
                { icon: '💰', text: 'Flexible Pricing' },
              ].map((item, i) => (
                <div key={i} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: '0.875rem',
                  color: '#64748b',
                }}>
                  <span>{item.icon}</span>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
