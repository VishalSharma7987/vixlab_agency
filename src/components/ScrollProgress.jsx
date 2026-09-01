import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../lib/motion'

/*
  A 2px bar across the top showing how far down the page you are.

  It writes a --progress scale factor rather than a width, so the browser
  can keep it on the compositor and never lay out during a scroll.

  Reads are rAF-throttled: scroll fires far more often than the screen
  refreshes, and measuring documentElement in the handler would force a
  reflow on every one of those events.
*/
export default function ScrollProgress() {
  const fill = useRef(null)

  useEffect(() => {
    const el = fill.current
    if (!el) return

    let raf = 0

    const update = () => {
      raf = 0
      const doc = document.documentElement
      const max = doc.scrollHeight - window.innerHeight
      // A page shorter than the viewport has nothing to report.
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      el.style.setProperty('--progress', p.toFixed(4))
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className="scroll-progress" aria-hidden="true">
      <div
        className="scroll-progress-fill"
        ref={fill}
        // Reduced motion still gets the indicator - it is information, not
        // decoration. Only the easing of everything else is dropped.
        style={prefersReducedMotion() ? { transition: 'none' } : undefined}
      />
    </div>
  )
}
