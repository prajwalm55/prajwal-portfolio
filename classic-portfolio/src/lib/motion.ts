import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useSyncExternalStore } from 'react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export { gsap, ScrollTrigger, useGSAP }

export const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'
/** Desktop = wide viewport with a precise pointer. Touch devices keep native scrolling. */
export const DESKTOP = '(min-width: 1024px) and (pointer: fine)'

export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query)
      mql.addEventListener('change', onChange)
      return () => mql.removeEventListener('change', onChange)
    },
    () => window.matchMedia(query).matches,
    () => false,
  )
}
