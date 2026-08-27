import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../lib/motion'

/*
  Custom cursor: a small dot that tracks exactly, and a larger blob that
  lags behind it. The blob expands over anything interactive.

  Deliberately never rendered on touch or coarse pointers, and never when
  reduced motion is on. The real cursor is left visible until we know we
  can replace it, so a failure here can't leave someone without a pointer.
*/

function canUseCustomCursor() {
  if (typeof window === 'undefined') return false
  if (prefersReducedMotion()) return false
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches
}

const INTERACTIVE =
  'a, button, input, textarea, select, [role="button"], .portfolio-card, .service-card, .why-card'

export default function Cursor() {
  const dot = useRef(null)
  const blob = useRef(null)
  // Decided once during the first render rather than in an effect: setting
  // state from an effect body would mount the cursor, then immediately
  // re-render to mount it again.
  const [enabled] = useState(canUseCustomCursor)

  useEffect(() => {
    if (!enabled) return

    const d = dot.current
    const b = blob.current
    if (!d || !b) return

    document.body.classList.add('has-custom-cursor')

    let mx = window.innerWidth / 2
    let my = window.innerHeight / 2
    let bx = mx
    let by = my
    let raf = 0
    let visible = false

    const loop = () => {
      // Blob eases toward the pointer; the dot is pinned to it.
      bx += (mx - bx) * 0.16
      by += (my - by) * 0.16
      d.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`
      b.style.transform = `translate3d(${bx}px, ${by}px, 0) translate(-50%, -50%)`
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    const onMove = e => {
      mx = e.clientX
      my = e.clientY
      if (!visible) {
        visible = true
        d.classList.add('is-visible')
        b.classList.add('is-visible')
      }
    }

    const onOver = e => {
      const hit = e.target.closest?.(INTERACTIVE)
      b.classList.toggle('is-active', Boolean(hit))
    }

    const onLeave = () => {
      visible = false
      d.classList.remove('is-visible')
      b.classList.remove('is-visible')
    }

    const onDown = () => b.classList.add('is-down')
    const onUp = () => b.classList.remove('is-down')

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerover', onOver, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)

    return () => {
      document.body.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerover', onOver)
      document.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <>
      <div ref={blob} className="cursor-blob" aria-hidden="true" />
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  )
}
