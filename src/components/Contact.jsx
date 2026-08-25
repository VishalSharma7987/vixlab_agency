import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    service: '',
    budget: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    // Simulate submission
    await new Promise(res => setTimeout(res, 1500))
    setLoading(false)
    setSubmitted(true)
  }

  const contactItems = [
    {
      icon: '📧',
      label: 'Email Us',
      value: 'vishalq88@gmail.com',
      href: 'mailto:vishalq88@gmail.com',
      bg: 'rgba(99,102,241,0.12)',
    },
    {
      icon: '📞',
      label: 'Call Us',
      value: '+91 7987 693324',
      href: 'tel:+917987693324',
      bg: 'rgba(16,185,129,0.12)',
    },
    {
      icon: '💬',
      label: 'WhatsApp',
      value: 'Chat on WhatsApp',
      href: 'https://wa.me/917987693324',
      bg: 'rgba(37,211,102,0.1)',
    },
    {
      icon: '📍',
      label: 'Location',
      value: 'Pune, Maharashtra, India',
      href: '#',
      bg: 'rgba(245,158,11,0.1)',
    },
  ]

 
  return (
    <section className="section contact" id="contact">
      <div className="container">
        <div className="section-header">
          <div className="section-label"><span>◈</span> Get In Touch</div>
          <h2 className="section-title">
            Let's Build Something <span className="gradient-text">Together</span>
          </h2>
          <p className="section-description">
            Have a project in mind? We'd love to hear about it. Fill in the form or reach out directly — we respond within 24 hours.
          </p>
        </div>

        <div className="contact-grid">
          {/* Info Side */}
          <div className="contact-info">
            <div className="contact-info-title">We're Here to Help 🙌</div>
            <div className="contact-info-desc">
              Whether you're a startup looking to launch fast or an enterprise wanting to modernize — we've got the expertise to make it happen.
            </div>

            <div className="contact-items">
              {contactItems.map((item, i) => (
                <a
                  key={i}
                  href={item.href}
                  className="contact-item"
                  id={`contact-item-${i}`}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                >
                  <div className="contact-item-icon" style={{ background: item.bg }}>
                    <span style={{ fontSize: '1.3rem' }}>{item.icon}</span>
                  </div>
                  <div>
                    <div className="contact-item-label">{item.label}</div>
                    <div className="contact-item-value">{item.value}</div>
                  </div>
                </a>
              ))}
            </div>

          
          </div>

          {/* Form Side */}
          <div className="glass-card contact-form">
            {submitted ? (
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                gap: 16,
                padding: '40px 0',
                flex: 1,
              }}>
                <div style={{ fontSize: '4rem' }}>🎉</div>
                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.4rem', fontWeight: 700 }}>
                  Message Sent!
                </h3>
                <p style={{ color: '#64748b', lineHeight: 1.7 }}>
                  Thank you for reaching out. We'll review your project details and get back to you within 24 hours.
                </p>
                <button
                  className="btn btn-primary"
                  onClick={() => setSubmitted(false)}
                  style={{ marginTop: 8 }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <>
                <div>
                  <h3>Start Your Project</h3>
                  <p style={{ fontSize: '0.875rem', color: '#475569', marginTop: 4 }}>
                    Free consultation · Fast response · No commitment
                  </p>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div className="contact-form-grid">
                    <div className="form-group">
                      <label htmlFor="contact-firstName">First Name</label>
                      <input
                        className="form-input"
                        type="text"
                        id="contact-firstName"
                        name="firstName"
                        placeholder="Vishal"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="contact-lastName">Last Name</label>
                      <input
                        className="form-input"
                        type="text"
                        id="contact-lastName"
                        name="lastName"
                        placeholder="Sharma"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="contact-form-grid">
                    <div className="form-group">
                      <label htmlFor="contact-email">Email Address</label>
                      <input
                        className="form-input"
                        type="email"
                        id="contact-email"
                        name="email"
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="contact-phone">Phone (optional)</label>
                      <input
                        className="form-input"
                        type="tel"
                        id="contact-phone"
                        name="phone"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="contact-form-grid">
                    <div className="form-group">
                      <label htmlFor="contact-service">Service Needed</label>
                      <select
                        className="form-input form-select"
                        id="contact-service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        required
                        style={{ background: 'rgba(255,255,255,0.04)', cursor: 'pointer' }}
                      >
                        <option value="" style={{ background: '#070d1f' }}>Select a service</option>
                        <option value="web" style={{ background: '#070d1f' }}>Website Development</option>
                        <option value="mobile" style={{ background: '#070d1f' }}>Mobile App</option>
                        <option value="design" style={{ background: '#070d1f' }}>UI/UX Design</option>
                        <option value="ai" style={{ background: '#070d1f' }}>AI Agents & Automation</option>
                        <option value="n8n" style={{ background: '#070d1f' }}>n8n Workflow</option>
                        <option value="social" style={{ background: '#070d1f' }}>Social Media</option>
                        <option value="animation" style={{ background: '#070d1f' }}>3D Animation</option>
                        <option value="it" style={{ background: '#070d1f' }}>IT Support</option>
                        <option value="other" style={{ background: '#070d1f' }}>Other</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="contact-budget">Project Budget</label>
                      <select
                        className="form-input form-select"
                        id="contact-budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        style={{ background: 'rgba(255,255,255,0.04)', cursor: 'pointer' }}
                      >
                        <option value="" style={{ background: '#070d1f' }}>Select budget range</option>
                        <option value="5k" style={{ background: '#070d1f' }}>Under ₹50,000</option>
                        <option value="10k" style={{ background: '#070d1f' }}>₹50k – ₹1 Lakh</option>
                        <option value="25k" style={{ background: '#070d1f' }}>₹1L – ₹2.5 Lakh</option>
                        <option value="50k" style={{ background: '#070d1f' }}>₹2.5L – ₹5 Lakh</option>
                        <option value="100k" style={{ background: '#070d1f' }}>₹5L+</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-message">Tell Us About Your Project</label>
                    <textarea
                      className="form-textarea"
                      id="contact-message"
                      name="message"
                      placeholder="Describe your project, goals, timeline, and any specific requirements..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    id="contact-submit"
                    className="btn btn-primary contact-form-submit"
                    disabled={loading}
                    style={{ opacity: loading ? 0.7 : 1, cursor: loading ? 'wait' : 'pointer' }}
                  >
                    {loading ? '⏳ Sending...' : '🚀 Send Message & Start Project'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
