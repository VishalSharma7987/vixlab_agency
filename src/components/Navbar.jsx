import { useState, useEffect } from 'react'

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#portfolio', label: 'Work' },
  { href: '#process', label: 'Process' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (href) => {
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <div className="navbar-inner">
            {/* Logo */}
            <a href="#" className="navbar-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <div className="navbar-logo-icon">VL</div>
              <span className="navbar-logo-text"><span>Vix</span>Labs</span>
            </a>

            {/* Desktop Nav */}
            <ul className="navbar-nav">
              {navLinks.map(link => (
                <li key={link.href}>
                  <a href={link.href} onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Actions */}
            <div className="navbar-actions">
              <a href="#contact" className="btn btn-secondary navbar-cta"
                onClick={(e) => { e.preventDefault(); handleNavClick('#contact') }}>
                Let's Talk
              </a>
              <a href="#contact" className="btn btn-primary navbar-cta"
                onClick={(e) => { e.preventDefault(); handleNavClick('#contact') }}>
                Start Project ↗
              </a>
            </div>

            {/* Hamburger */}
            <button
              className={`navbar-hamburger ${menuOpen ? 'open' : ''}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle mobile menu"
              id="nav-hamburger"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        {navLinks.map(link => (
          <a
            key={link.href}
            href={link.href}
            onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
          >
            {link.label}
          </a>
        ))}
        <a
          href="#contact"
          className="btn btn-primary"
          onClick={(e) => { e.preventDefault(); handleNavClick('#contact') }}
          style={{ marginTop: '16px' }}
        >
          Start Your Project →
        </a>
      </div>
    </>
  )
}
