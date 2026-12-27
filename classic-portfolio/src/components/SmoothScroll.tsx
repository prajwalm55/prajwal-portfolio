import Lenis from 'lenis'
import { useEffect } from 'react'
import { DESKTOP, gsap, REDUCED_MOTION, ScrollTrigger, useMediaQuery } from '../lib/motion'

/**
 * One Lenis instance, desktop only. The GSAP ticker is its only animation loop
 * (autoRaf disabled), and every scroll updates ScrollTrigger. Touch devices and
 * reduced-motion users keep native scrolling.
 */
export default function SmoothScroll() {
  const desktop = useMediaQuery(DESKTOP)
  const reduced = useMediaQuery(REDUCED_MOTION)

  useEffect(() => {
    if (!desktop || reduced) return

    const lenis = new Lenis({ autoRaf: false })
    const onScroll = () => ScrollTrigger.update()
    lenis.on('scroll', onScroll)

    // GSAP ticker time is in seconds; Lenis expects milliseconds.
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    // Same-page anchors scroll smoothly, update the URL and move focus to the target.
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const anchor = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]')
      const hash = anchor?.getAttribute('href')
      if (!anchor || !hash || hash === '#' || hash === '#resume') return
      const target = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (!target) return
      event.preventDefault()
      history.pushState(null, '', hash)
      // Lenis honours the CSS scroll-margin-top that clears the fixed header.
      lenis.scrollTo(target)
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
      target.focus({ preventScroll: true })
    }
    document.addEventListener('click', onClick)

    return () => {
      document.removeEventListener('click', onClick)
      lenis.off('scroll', onScroll)
      gsap.ticker.remove(tick)
      gsap.ticker.lagSmoothing(500, 33)
      lenis.destroy()
    }
  }, [desktop, reduced])

  return null
}
