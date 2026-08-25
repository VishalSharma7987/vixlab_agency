export default function Footer() {
  const year = new Date().getFullYear()

  const quickLinks = [
    { label: 'About VixLabs', href: '#about' },
    { label: 'Our Services', href: '#services' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Our Process', href: '#process' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact Us', href: '#contact' },
  ]

  const serviceLinks = [
    { label: 'Website Development', href: '#services' },
    { label: 'Mobile App Development', href: '#services' },
    { label: 'UI/UX Design', href: '#services' },
    { label: 'AI Agents & Automation', href: '#services' },
    { label: 'n8n Workflow Automation', href: '#services' },
    { label: '3D Video & Animation', href: '#services' },
  ]

  const socialLinks = [
    { label: 'in', title: 'LinkedIn', href: '#' },
    { label: 'gh', title: 'GitHub', href: '#' },
    { label: 'tw', title: 'Twitter', href: '#' },
    { label: 'ig', title: 'Instagram', href: '#' },
    { label: 'yt', title: 'YouTube', href: '#' },
  ]

  const scrollTo = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <a
              href="#"
              className="footer-brand-logo"
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
            >
              <div className="footer-logo-icon">VL</div>
              <span style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                fontSize: '1.2rem',
                color: '#f8fafc',
              }}>
                <span style={{
                  background: 'linear-gradient(135deg, #6366f1, #a78bfa)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}>Vix</span>Labs
              </span>
            </a>
            <p className="footer-brand-desc">
              Premium technology solutions for businesses that demand excellence. Web, mobile, AI, and automation — all under one roof.
            </p>
            <div className="footer-social">
              {socialLinks.map(link => (
                <a
                  key={link.title}
                  href={link.href}
                  className="footer-social-link"
                  title={link.title}
                  id={`footer-social-${link.title.toLowerCase()}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div className="footer-col-title">Quick Links</div>
            <ul className="footer-links">
              {quickLinks.map(link => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollTo(link.href) }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <div className="footer-col-title">Services</div>
            <ul className="footer-links">
              {serviceLinks.map(link => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollTo(link.href) }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="footer-col-title">Contact Info</div>
            <div className="footer-contact-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
              </svg>
              <a href="mailto:vishal@vixlabs.in" style={{ color: '#475569', textDecoration: 'none', fontSize: '0.875rem' }}>
                vishal@vixlabs.in
              </a>
            </div>
            <div className="footer-contact-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.56 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              <a href="tel:+919876543210" style={{ color: '#475569', textDecoration: 'none', fontSize: '0.875rem' }}>
                +91 98765 43210
              </a>
            </div>
            <div className="footer-contact-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
              </svg>
              <span style={{ fontSize: '0.875rem' }}>Pune, Maharashtra, India</span>
            </div>

            {/* Newsletter */}
            <div style={{ marginTop: 20 }}>
              <div className="footer-col-title" style={{ marginBottom: 10, fontSize: '0.8rem' }}>
                Stay Updated
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <input
                  type="email"
                  placeholder="your@email.com"
                  id="footer-newsletter-email"
                  className="form-input"
                  style={{ fontSize: '0.8rem', padding: '10px 14px' }}
                />
                <button
                  id="footer-newsletter-submit"
                  className="btn btn-primary"
                  style={{ padding: '10px 14px', fontSize: '0.8rem', flexShrink: 0 }}
                  onClick={() => {}}
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="divider"></div>

        {/* Bottom */}
        <div className="footer-bottom">
          <div className="footer-copyright">
            © {year} <span>VixLabs</span>. All rights reserved. Built with ❤️ by{' '}
            <span style={{ color: '#6366f1' }}>Vishal Sharma</span>
          </div>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
