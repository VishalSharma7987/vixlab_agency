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
import Contact from './components/Contact'
import Footer from './components/Footer'
import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import Marquee from './components/Marquee'
import ScrollProgress from './components/ScrollProgress'
import { initSmoothScroll, destroySmoothScroll, getLenis } from './lib/smoothScroll'
import 'lenis/dist/lenis.css'
import './index.css'
import './App.css'
import './motion.css'

const MARQUEE = [
  'AI Agents', 'React', 'Next.js', 'Automation', 'RAG',
  'React Native', 'n8n', 'Shopify', 'Figma', 'Node.js',
]

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    initSmoothScroll()
    return destroySmoothScroll
  }, [])

  // Failsafe. The preloader locks scrolling while it runs, so if it ever
  // fails to call onDone the page would be frozen behind it. Never fires
  // in the normal path - the loader finishes in ~2s.
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 4000)
    return () => clearTimeout(t)
  }, [])

  // Hold the page still behind the preloader, then hand scrolling back.
  useEffect(() => {
    const lenis = getLenis()
    if (loading) {
      document.body.style.overflow = 'hidden'
      lenis?.stop()
    } else {
      document.body.style.overflow = ''
      lenis?.start()
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [loading])

  return (
    <>
      {loading && <Preloader onDone={() => setLoading(false)} />}
      <Cursor />
      <ScrollProgress />

      <div className="app" aria-hidden={loading ? 'true' : undefined}>
        <div className="noise-overlay"></div>
        <Navbar />
        <main>
          <Hero />
          <About />
          <Services />
          <Marquee items={MARQUEE} />
          <WhyChoose />
          <Portfolio />
          <Process />
          <Testimonials />
          <CTASection />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}

export default App
