import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../lib/motion'

/*
  Infinite ticker that speeds up while the page is scrolling.

  Driven by one rAF writing a transform rather than a CSS keyframe, because
  the whole point is that the speed responds to scroll. The track is
  rendered twice and the offset wraps at half its width, so the seam never
  shows.

  Velocity is read from window.scrollY rather than from Lenis: child effects
  run before parent effects in React, so this component mounts before App
  has created the Lenis instance. scrollY reflects the smoothed position
  Lenis is driving anyway, so the reading is the same either way.
*/
export default function Marquee({ items, speed = 0.05 }) {
  const trackRef = useRef(null)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    // Static and evenly spaced when motion is turned down.
    if (prefersReducedMotion()) return

    let raf = 0
    let offset = 0
    let velocity = 0
    let lastY = window.scrollY
    let lastT = 0

    const onScroll = () => {
      velocity = window.scrollY - lastY
      lastY = window.scrollY
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    const loop = now => {
      const dt = lastT ? Math.min(48, now - lastT) : 16
      lastT = now

      // Base leftward drift, plus a nudge proportional to scroll speed.
      // Clamped so a flick of the wheel cannot fling the track across.
      const boost = Math.max(-40, Math.min(40, velocity)) * 0.35
      offset -= speed * dt
      offset -= boost

      // Wrap against one copy of the content.
      const half = track.scrollWidth / 2
      if (half > 0) {
        while (offset <= -half) offset += half
        while (offset > 0) offset -= half
      }

      track.style.transform = `translate3d(${offset.toFixed(2)}px, 0, 0)`

      velocity *= 0.9   // decay back to the base drift
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [speed])

  // Rendered twice so the loop is seamless.
  const run = [...items, ...items]

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track" ref={trackRef}>
        {run.map((item, i) => (
          <span className="marquee-item" key={`${item}-${i}`}>
            {item}
            <span className="marquee-sep">◈</span>
          </span>
        ))}
      </div>
    </div>
  )
}
