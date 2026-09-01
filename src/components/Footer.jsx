import { EMAIL, EMAIL_HREF, LINKEDIN_URL } from '../lib/contact'
import { scrollToEl, scrollToTop } from '../lib/smoothScroll'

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
    { label: 'AI Development', href: '#services' },
    { label: 'Web Development', href: '#services' },
    { label: 'Mobile App Development', href: '#services' },
    { label: 'Automation & Integrations', href: '#services' },
    { label: 'UI/UX & Product Design', href: '#services' },
  ]

  const socialLinks = [
    { label: 'in', title: 'LinkedIn', href: LINKEDIN_URL },
  ]

  const scrollTo = (href) => {
    const el = document.querySelector(href)
    if (el) scrollToEl(el)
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
              onClick={(e) => { e.preventDefault(); scrollToTop() }}
            >
              <div className="footer-logo-icon">VL</div>
              <span style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                fontSize: '1.2rem',
                color: '#0f172a',
              }}>
                <span style={{
                  background: 'linear-gradient(135deg, #6366f1, #7c3aed)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}>Vix</span>Labs
              </span>
            </a>
            <p className="footer-brand-desc">
              An AI and software development studio building AI agents, web and mobile apps, and automation for growing businesses. Working with clients since 2024.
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
              <a href={EMAIL_HREF} style={{ color: '#64748b', textDecoration: 'none', fontSize: '0.875rem' }}>
                {EMAIL}
              </a>
            </div>
            <div className="footer-contact-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z"/><rect x="2" y="9" width="4" height="12" rx="1"/><circle cx="4" cy="4" r="2"/>
              </svg>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#64748b', textDecoration: 'none', fontSize: '0.875rem' }}
              >
                Message us on LinkedIn
              </a>
            </div>
            {/* Office hours */}
            <div style={{ marginTop: 20 }}>
              <div className="footer-col-title" style={{ marginBottom: 8, fontSize: '0.8rem' }}>
                Office Hours
              </div>
              <div style={{ fontSize: '0.825rem', color: '#64748b', lineHeight: 1.7 }}>
                Mon–Sat, 10am–7pm IST<br />
                Retainer clients can reach us outside these hours.
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="divider"></div>

        {/* Bottom */}
        <div className="footer-bottom">
          <div className="footer-copyright">
            © {year} <span>VixLabs</span>. All rights reserved.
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
