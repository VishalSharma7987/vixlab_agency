import { useEffect, useRef } from 'react'

/*
  Small scroll-motion layer. No animation library: framer-motion is in
  package.json but unused, and pulling it in for reveals and a parallax
  would add ~30 KB gzipped for behaviour that is a few lines of
  IntersectionObserver and one rAF-throttled scroll handler.

  Everything here is a no-op when the visitor has asked for reduced motion:
  content still appears, it just appears instantly.
*/

const REDUCED = '(prefers-reduced-motion: reduce)'

export function prefersReducedMotion() {
  return typeof window !== 'undefined'
    && typeof window.matchMedia === 'function'
    && window.matchMedia(REDUCED).matches
}

/**
 * Adds `in-view` to the element the first time it scrolls into view, then
 * stops observing. One-shot on purpose: re-hiding content when it scrolls
 * back out is the thing that makes animated sites feel cheap.
 *
 * threshold is 0 deliberately. A fractional threshold can never be reached
 * by a section taller than the viewport - the portfolio grid runs several
 * screens tall - and the content would stay at opacity 0 forever.
 */
export function useReveal({ threshold = 0, rootMargin = '0px 0px -10% 0px' } = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // No observer support, or motion turned down: show it and move on.
    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      el.classList.add('in-view')
      return
    }

    // Already on screen at mount (above the fold) - reveal without waiting
    // for a scroll event that may never come.
    const io = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          el.classList.add('in-view')
          io.disconnect()
        }
      }
    }, { threshold, rootMargin })

    io.observe(el)
    return () => io.disconnect()
  }, [threshold, rootMargin])

  return ref
}

/**
 * Scroll-linked parallax. Writes a `--parallax` offset in px onto the
 * element; the stylesheet decides what to do with it. Reads layout inside
 * a rAF so a fast scroll cannot thrash it.
 */
export function useParallax(strength = 0.12) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return

    let raf = 0

    const update = () => {
      raf = 0
      const rect = el.getBoundingClientRect()
      const fromCentre = rect.top + rect.height / 2 - window.innerHeight / 2
      el.style.setProperty('--parallax', `${(-fromCentre * strength).toFixed(2)}px`)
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
  }, [strength])

  return ref
}

/**
 * Pointer-follow tilt for a grid of cards. One delegated listener on the
 * grid rather than one per card - the portfolio renders 29 of them.
 * Skipped on touch, where there is no hover to respond to.
 */
export function useCardTilt(selector, max = 5) {
  const ref = useRef(null)

  useEffect(() => {
    const root = ref.current
    if (!root || prefersReducedMotion()) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    let raf = 0
    let pending = null
    let active = null

    const apply = () => {
      raf = 0
      if (!pending) return
      const { card, x, y } = pending
      card.style.setProperty('--tilt-x', `${(y * -max).toFixed(2)}deg`)
      card.style.setProperty('--tilt-y', `${(x * max).toFixed(2)}deg`)
      card.style.setProperty('--sheen-x', `${((x + 0.5) * 100).toFixed(1)}%`)
      card.style.setProperty('--sheen-y', `${((y + 0.5) * 100).toFixed(1)}%`)
    }

    const reset = card => {
      if (!card) return
      card.style.removeProperty('--tilt-x')
      card.style.removeProperty('--tilt-y')
    }

    const onMove = e => {
      const card = e.target.closest?.(selector)
      if (!card) return
      if (active && active !== card) reset(active)
      active = card
      const r = card.getBoundingClientRect()
      pending = {
        card,
        x: (e.clientX - r.left) / r.width - 0.5,
        y: (e.clientY - r.top) / r.height - 0.5,
      }
      if (!raf) raf = requestAnimationFrame(apply)
    }

    const onLeave = () => {
      reset(active)
      active = null
      pending = null
    }

    root.addEventListener('pointermove', onMove)
    root.addEventListener('pointerleave', onLeave)
    return () => {
      root.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerleave', onLeave)
      reset(active)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [selector, max])

  return ref
}

/**
 * Pulls an element toward the cursor while the pointer is near it.
 * Desktop only; on touch there is no cursor to be magnetic toward.
 */
export function useMagnetic(strength = 0.35, radius = 90) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    let raf = 0
    let target = { x: 0, y: 0 }

    const apply = () => {
      raf = 0
      el.style.setProperty('--mag-x', `${target.x.toFixed(2)}px`)
      el.style.setProperty('--mag-y', `${target.y.toFixed(2)}px`)
    }

    const onMove = e => {
      const r = el.getBoundingClientRect()
      const cx = r.left + r.width / 2
      const cy = r.top + r.height / 2
      const dx = e.clientX - cx
      const dy = e.clientY - cy
      const dist = Math.hypot(dx, dy)
      const reach = Math.max(r.width, r.height) / 2 + radius

      target = dist < reach
        ? { x: dx * strength, y: dy * strength }
        : { x: 0, y: 0 }

      if (!raf) raf = requestAnimationFrame(apply)
    }

    const onOut = () => {
      target = { x: 0, y: 0 }
      if (!raf) raf = requestAnimationFrame(apply)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onOut)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onOut)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [strength, radius])

  return ref
}

/**
 * Counts a number up once it scrolls into view.
 * Accepts values like '50+', '24h', '2 yrs', '98%' and animates only the
 * leading number, leaving whatever follows it intact.
 */
export function useCountUp(value, duration = 1400) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const raw = String(value)
    const match = raw.match(/^(\D*)([\d.,]+)(.*)$/s)
    if (!match) {
      el.textContent = raw
      return
    }

    const [, prefix, digits, suffix] = match
    const endNum = parseFloat(digits.replace(/,/g, ''))
    if (!isFinite(endNum)) {
      el.textContent = raw
      return
    }

    const decimals = (digits.split('.')[1] || '').length
    const render = n => {
      el.textContent = prefix + n.toFixed(decimals) + suffix
    }

    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      el.textContent = raw
      return
    }

    render(0)
    let frame = 0
    let start = 0

    const step = now => {
      if (!start) start = now
      const p = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      render(endNum * eased)
      if (p < 1) {
        frame = requestAnimationFrame(step)
      } else {
        el.textContent = raw            // land on the exact source string
      }
    }

    const io = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          io.disconnect()
          frame = requestAnimationFrame(step)
        }
      }
    }, { threshold: 0 })

    io.observe(el)
    return () => {
      io.disconnect()
      if (frame) cancelAnimationFrame(frame)
    }
  }, [value, duration])

  return ref
}

/**
 * Marks a horizontal scroller with how far it can still scroll, so the
 * stylesheet can fade whichever edge has content beyond it.
 *
 * Without this a scroller with a hidden scrollbar gives no clue that more
 * content exists - on a narrow screen the portfolio filters simply looked
 * like they ended at the right edge.
 */
export function useEdgeFade(deps = []) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const FADE = 30

    const update = () => {
      const max = el.scrollWidth - el.clientWidth
      // 1px of slack: sub-pixel layout means scrollLeft rarely hits max exactly.
      const left = el.scrollLeft > 1
      const right = el.scrollLeft < max - 1
      el.style.setProperty('--fade-l', left ? `${FADE}px` : '0px')
      el.style.setProperty('--fade-r', right ? `${FADE}px` : '0px')
      el.classList.toggle('is-scrollable', max > 1)
    }

    update()
    el.addEventListener('scroll', update, { passive: true })

    const ro = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(update)
      : null
    ro?.observe(el)
    window.addEventListener('resize', update, { passive: true })

    return () => {
      el.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      ro?.disconnect()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return ref
}

/** Keeps the active item of a horizontal scroller in view. */
export function scrollItemIntoView(scroller, item) {
  if (!scroller || !item) return
  const s = scroller.getBoundingClientRect()
  const i = item.getBoundingClientRect()
  if (i.left >= s.left && i.right <= s.right) return
  scroller.scrollTo({
    left: scroller.scrollLeft + (i.left - s.left) - (s.width - i.width) / 2,
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
  })
}
