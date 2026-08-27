import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../lib/motion'

/*
  Counter 0 -> 100, then a curtain wipe off the top.

  The old loader sat for a flat 1200ms regardless of whether anything was
  loading. This one still has a floor (a counter that snaps to 100 instantly
  looks broken) but it is short, and it hands control back through onDone so
  the page can start its own entrance the moment the curtain leaves.
*/
export default function Preloader({ onDone }) {
  const [pct, setPct] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const doneRef = useRef(onDone)

  // Keep the latest callback without writing the ref during render.
  useEffect(() => {
    doneRef.current = onDone
  }, [onDone])

  useEffect(() => {
    // Motion turned down: no counter, no curtain, just get out of the way.
    if (prefersReducedMotion()) {
      doneRef.current?.()
      return
    }

    let raf = 0
    let start = 0
    const DURATION = 1100

    const tick = now => {
      if (!start) start = now
      const p = Math.min(1, (now - start) / DURATION)
      // Ease out so it sprints early and settles on 100 rather than
      // crawling the whole way.
      const eased = 1 - Math.pow(1 - p, 2.2)
      setPct(Math.round(eased * 100))
      if (p < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        setLeaving(true)
        // Matches the curtain transition below.
        window.setTimeout(() => doneRef.current?.(), 900)
      }
    }

    raf = requestAnimationFrame(tick)
    return () => {
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className={`preloader${leaving ? ' preloader-leaving' : ''}`}>
      <div className="preloader-inner">
        <div className="preloader-logo">
          <span className="preloader-vix">Vix</span>
          <span className="preloader-labs">Labs</span>
        </div>

        <div className="preloader-bar">
          <div className="preloader-bar-fill" style={{ width: `${pct}%` }} />
        </div>

        <div className="preloader-count">
          {String(pct).padStart(3, '0')}
          <span className="preloader-pct">%</span>
        </div>
      </div>

      {/* Curtain panels - slide apart once the count lands */}
      <div className="preloader-curtain preloader-curtain-top" />
      <div className="preloader-curtain preloader-curtain-bottom" />
    </div>
  )
}
