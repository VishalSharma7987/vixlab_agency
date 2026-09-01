import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../lib/motion'

/*
  A line that threads through the six process steps and draws itself as you
  scroll the section.

  The path cannot be hard-coded: the grid is three columns, then two, then
  one, and the cards are different heights at every width. So the points are
  measured from the rendered step markers and the path is rebuilt whenever
  the grid resizes.

  Drawing is stroke-dashoffset scrubbed against scroll position, which is
  the whole point - the line should feel tied to the reader's progress
  through the steps rather than playing once and finishing without them.
*/
export default function ProcessTrail({ containerRef, markerSelector, count }) {
  const [d, setD] = useState('')
  const pathRef = useRef(null)
  const boxRef = useRef({ w: 0, h: 0 })

  // --- Measure the markers and build the path -----------------------------
  useEffect(() => {
    const root = containerRef.current
    if (!root) return

    const measure = () => {
      const markers = root.querySelectorAll(markerSelector)
      if (markers.length < 2) {
        setD('')
        return
      }

      const box = root.getBoundingClientRect()
      boxRef.current = { w: box.width, h: box.height }

      const pts = Array.from(markers, m => {
        const r = m.getBoundingClientRect()
        return {
          x: r.left - box.left + r.width / 2,
          y: r.top - box.top + r.height / 2,
        }
      })

      // Cubic segments with horizontal control handles. Two markers on the
      // same row resolve to a straight line; the wrap from the end of one
      // row back to the start of the next becomes a smooth S instead of a
      // hard diagonal.
      let path = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`
      for (let i = 1; i < pts.length; i += 1) {
        const a = pts[i - 1]
        const b = pts[i]
        const dx = (b.x - a.x) * 0.5
        path += ` C ${(a.x + dx).toFixed(1)} ${a.y.toFixed(1)},`
        path += ` ${(b.x - dx).toFixed(1)} ${b.y.toFixed(1)},`
        path += ` ${b.x.toFixed(1)} ${b.y.toFixed(1)}`
      }
      setD(path)
    }

    measure()

    const ro = new ResizeObserver(measure)
    ro.observe(root)
    // Card heights change with their own content reflow, not just the
    // container, so watch the markers too.
    root.querySelectorAll(markerSelector).forEach(m => ro.observe(m))

    return () => ro.disconnect()
  }, [containerRef, markerSelector, count])

  // --- Scrub the draw against scroll --------------------------------------
  useEffect(() => {
    const path = pathRef.current
    const root = containerRef.current
    if (!path || !root || !d) return

    const len = path.getTotalLength()
    path.style.strokeDasharray = `${len}`

    if (prefersReducedMotion()) {
      path.style.strokeDashoffset = '0'
      return
    }

    let raf = 0

    const update = () => {
      raf = 0
      const r = root.getBoundingClientRect()
      const vh = window.innerHeight

      // 0 when the grid's top edge reaches the lower third of the screen,
      // 1 by the time its bottom edge passes the upper third. Drawing over
      // that band means the line finishes as the last card is read, not
      // when the section is already gone.
      const start = vh * 0.85
      const end = vh * 0.3
      const total = r.height + (start - end)
      const travelled = start - r.top
      const p = Math.min(1, Math.max(0, travelled / total))

      path.style.strokeDashoffset = `${(len * (1 - p)).toFixed(2)}`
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
  }, [d, containerRef])

  if (!d) return null

  return (
    <svg className="process-trail" aria-hidden="true">
      <defs>
        <linearGradient id="process-trail-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4f46e5" />
          <stop offset="50%" stopColor="#be185d" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
      </defs>
      <path className="process-trail-path" d={d} ref={pathRef} />
    </svg>
  )
}
