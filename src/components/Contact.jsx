import { useState } from 'react'
import emailjs from '@emailjs/browser'
import Icon from './Icon'

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

const ERROR_MESSAGE =
  'Sorry, your enquiry could not be sent. Please try again or contact us directly on WhatsApp.'

const EMPTY_FORM = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  service: '',
  budget: '',
  message: '',
}

export default function Contact() {
  const [formData, setFormData] = useState(EMPTY_FORM)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    // Capture the form node before any await. currentTarget is only valid
    // while the event is still being dispatched.
    const form = e.currentTarget

    if (!serviceId || !templateId || !publicKey) {
      console.error(
        'EmailJS Error: missing credentials. Set VITE_EMAILJS_SERVICE_ID, ' +
        'VITE_EMAILJS_TEMPLATE_ID and VITE_EMAILJS_PUBLIC_KEY in .env.local, ' +
        'then restart the dev server.'
      )
      alert(ERROR_MESSAGE)
      return
    }

    setLoading(true)

    try {
      await emailjs.sendForm(serviceId, templateId, form, { publicKey })

      setLoading(false)
      setSubmitted(true)
      setFormData(EMPTY_FORM)
    } catch (error) {
      console.error('EmailJS Error:', error)
      setLoading(false)
      alert(ERROR_MESSAGE)
    }
  }

  const contactItems = [
    {
      icon: 'mail',
      label: 'Email',
      value: 'info.vixlab@gmail.com',
      href: 'mailto:info.vixlab@gmail.com',
      color: '#6366f1',
      bg: 'rgba(99,102,241,0.12)',
    },
    {
      icon: 'phone',
      label: 'Phone',
      value: '+91 79876 93324',
      href: 'tel:+917987693324',
      color: '#10b981',
      bg: 'rgba(16,185,129,0.12)',
    },
    {
      icon: 'message',
      label: 'WhatsApp',
      value: 'Usually the fastest way',
      href: 'https://wa.me/917987693324',
      color: '#25d366',
      bg: 'rgba(37,211,102,0.1)',
    },
    {
      icon: 'pin',
      label: 'Office',
      value: 'Pune, Maharashtra, India',
      href: '#',
      color: '#f59e0b',
      bg: 'rgba(245,158,11,0.1)',
    },
  ]

 
  return (
    <section className="section contact" id="contact">
      <div className="container">
        <div className="section-header">
          <div className="section-label"><span>◈</span> Get In Touch</div>
          <h2 className="section-title">
            Tell us about <span className="gradient-text">the project</span>
          </h2>
          <p className="section-description">
            The more detail you give us, the more useful our first reply will be. We answer every enquiry within one working day.
          </p>
        </div>

        <div className="contact-grid">
          {/* Info Side */}
          <div className="contact-info">
            <div className="contact-info-title">Prefer to skip the form?</div>
            <div className="contact-info-desc">
              Email or WhatsApp works just as well. You will get a reply from one of us, not an autoresponder.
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
                    <Icon name={item.icon} size={20} color={item.color} />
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
                <Icon name="checkCircle" size={56} color="#10b981" strokeWidth={1.4} />
                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.4rem', fontWeight: 700 }}>
                  Thanks, that came through
                </h3>
                <p style={{ color: '#64748b', lineHeight: 1.7 }}>
                  One of us will read it properly and get back to you within a working day. If it is urgent, WhatsApp is faster.
                </p>
                <button
                  className="btn btn-secondary"
                  onClick={() => setSubmitted(false)}
                  style={{ marginTop: 8 }}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <div>
                  <h3>Project enquiry</h3>
                  <p style={{ fontSize: '0.875rem', color: '#475569', marginTop: 4 }}>
                    Takes two minutes · No obligation
                  </p>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div className="contact-form-grid">
                    <div className="form-group">
                      <label htmlFor="contact-firstName">First name</label>
                      <input
                        className="form-input"
                        type="text"
                        id="contact-firstName"
                        name="firstName"
                        placeholder="Your first name"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="contact-lastName">Last name</label>
                      <input
                        className="form-input"
                        type="text"
                        id="contact-lastName"
                        name="lastName"
                        placeholder="Your last name"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="contact-form-grid">
                    <div className="form-group">
                      <label htmlFor="contact-email">Email address</label>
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
                        placeholder="+91 00000 00000"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="contact-form-grid">
                    <div className="form-group">
                      <label htmlFor="contact-service">What do you need?</label>
                      <select
                        className="form-input form-select"
                        id="contact-service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        required
                        style={{ background: 'rgba(255,255,255,0.04)', cursor: 'pointer' }}
                      >
                        <option value="" style={{ background: '#070d1f' }}>Pick the closest one</option>
                        <option value="Website Development" style={{ background: '#070d1f' }}>Website Development</option>
                        <option value="Mobile App" style={{ background: '#070d1f' }}>Mobile App</option>
                        <option value="UI/UX Design" style={{ background: '#070d1f' }}>UI/UX Design</option>
                        <option value="AI Agents & Automation" style={{ background: '#070d1f' }}>AI Agents & Automation</option>
                        <option value="n8n Workflow Automation" style={{ background: '#070d1f' }}>n8n Workflow Automation</option>
                        <option value="Social Media Management" style={{ background: '#070d1f' }}>Social Media Management</option>
                        <option value="IT Support & Hosting" style={{ background: '#070d1f' }}>IT Support & Hosting</option>
                        <option value="Other" style={{ background: '#070d1f' }}>Other</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="contact-budget">Rough budget</label>
                      <select
                        className="form-input form-select"
                        id="contact-budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        style={{ background: 'rgba(255,255,255,0.04)', cursor: 'pointer' }}
                      >
                        <option value="" style={{ background: '#070d1f' }}>Not sure yet is fine</option>
                        <option value="Under ₹50,000" style={{ background: '#070d1f' }}>Under ₹50,000</option>
                        <option value="₹50K – ₹1 Lakh" style={{ background: '#070d1f' }}>₹50k – ₹1 Lakh</option>
                        <option value="₹1L – ₹2.5 Lakh" style={{ background: '#070d1f' }}>₹1L – ₹2.5 Lakh</option>
                        <option value="₹2.5L – ₹5 Lakh" style={{ background: '#070d1f' }}>₹2.5L – ₹5 Lakh</option>
                        <option value="₹5L+" style={{ background: '#070d1f' }}>₹5L+</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-message">A bit about the project</label>
                    <textarea
                      className="form-textarea"
                      id="contact-message"
                      name="message"
                      placeholder="What are you building, what does it need to do, and when do you need it live?"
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
                    {loading ? 'Sending...' : 'Send enquiry'}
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
