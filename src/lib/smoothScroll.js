import Lenis from 'lenis'
import { prefersReducedMotion } from './motion'

/*
  One Lenis instance for the whole page.

  It lives outside React because anchor handlers all over the site need to
  reach it, and because two instances would fight over the scroll position.

  Anything that used to call el.scrollIntoView({ behavior: 'smooth' }) must
  go through scrollToEl() instead: native smooth scrolling and Lenis both
  try to drive the scroll position on the same frames and the result stutters.
*/

let lenis = null
let raf = 0

export function initSmoothScroll() {
  if (lenis) return lenis

  // Honour the visitor's setting - a hijacked scroll is exactly the kind of
  // motion people turn this off to avoid.
  if (prefersReducedMotion()) return null

  lenis = new Lenis({
    duration: 1.05,
    easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    // Leave touch alone. Native momentum scrolling on phones beats anything
    // we can fake, and overriding it feels broken. (smoothTouch was removed
    // in Lenis 1.x; syncTouch off is the current equivalent.)
    syncTouch: false,
    touchMultiplier: 1.6,
  })

  const loop = time => {
    lenis.raf(time)
    raf = requestAnimationFrame(loop)
  }
  raf = requestAnimationFrame(loop)

  return lenis
}

export function destroySmoothScroll() {
  if (raf) cancelAnimationFrame(raf)
  raf = 0
  if (lenis) {
    lenis.destroy()
    lenis = null
  }
}

export function getLenis() {
  return lenis
}

/** Scroll to an element, through Lenis when it is running. */
export function scrollToEl(target, offset = -70) {
  const el = typeof target === 'string' ? document.querySelector(target) : target
  if (!el) return
  if (lenis) {
    lenis.scrollTo(el, { offset, duration: 1.2 })
  } else {
    el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }
}

/** Scroll back to the very top. */
export function scrollToTop() {
  if (lenis) {
    lenis.scrollTo(0, { duration: 1.2 })
  } else {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }
}
