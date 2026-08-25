import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import WhyChoose from './components/WhyChoose'
import Portfolio from './components/Portfolio'
import Process from './components/Process'
import Testimonials from './components/Testimonials'
import CTASection from './components/CTASection'
import Founder from './components/Founder'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './index.css'
import './App.css'

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200)
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return (
      <div className="loader-screen">
        <div className="loader-content">
          <div className="loader-logo">
            <span className="loader-v">V</span>
            <span className="loader-ix">ix</span>
            <span className="loader-labs">Labs</span>
          </div>
          <div className="loader-bar">
            <div className="loader-bar-fill"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="app">
      <div className="noise-overlay"></div>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyChoose />
        <Portfolio />
        <Process />
        <Testimonials />
        <CTASection />
        <Founder />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
