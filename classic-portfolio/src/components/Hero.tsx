import { ArrowDown, ArrowUpRight, FileText } from 'lucide-react'
import { useRef } from 'react'
import { profile } from '../data/portfolio'
import { gsap, useGSAP } from '../lib/motion'
import AssessmentQuestion from './AssessmentQuestion'
import FreelanceStats from './FreelanceStats'
import SplitText from './reactbits/SplitText'

export default function Hero() {
  const scope = useRef<HTMLElement>(null)

  // Entrance: the name is handled by Split Text; this brings the sheets in once.
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-hero-sheets]', {
          y: 48,
          opacity: 0,
          duration: 1.1,
          delay: 0.35,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        })
      })
      return () => mm.revert()
    },
    { scope },
  )

  return (
    <section
      ref={scope}
      aria-labelledby="hero-title"
      className="relative mx-auto grid max-w-[90rem] gap-12 px-4 pt-28 pb-20 sm:px-8 sm:pt-32 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:pt-40 lg:pb-32"
    >
      <div className="lg:col-span-7">
        <p className="label mb-6 flex items-center gap-3 text-muted">
          <span aria-hidden="true" className="h-px w-8 bg-lime" />
          {profile.location}
        </p>

        <div id="hero-title">
          <SplitText
            text={profile.name}
            tag="h1"
            trigger="load"
            splitType="chars"
            textAlign="left"
            delay={45}
            duration={0.9}
            className="pb-[0.14em] text-[clamp(4.1rem,17vw,8rem)] lg:text-[clamp(5rem,10.5vw,9.5rem)] leading-[0.92] font-extrabold tracking-[-0.045em]"
          />
        </div>

        <p className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">{profile.role}</p>
        <p className="mt-6 max-w-[36rem] text-lg leading-relaxed text-muted sm:text-xl">{profile.intro}</p>

        <FreelanceStats className="mt-8" />

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href="#work"
            className="inline-flex min-h-13 items-center gap-2 rounded-full bg-lime px-6 text-base font-semibold text-ink transition-transform hover:-translate-y-0.5 focus-visible:outline-paper"
          >
            View my work
            <ArrowDown size={18} aria-hidden="true" />
          </a>
          <a
            href="#resume"
            className="inline-flex min-h-13 items-center gap-2 rounded-full border border-paper/30 px-6 text-base font-medium transition-colors hover:border-paper"
          >
            <FileText size={18} aria-hidden="true" />
            View résumé
          </a>
        </div>

        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2" aria-label="Profiles">
          {Object.values(profile.links).map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="label inline-flex min-h-11 items-center gap-1.5 text-muted transition-colors hover:text-paper"
              >
                {link.label}
                <ArrowUpRight size={14} aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative lg:col-span-5 lg:pt-6">
        <a
          href="#work"
          className="label mb-4 inline-flex min-h-11 items-center gap-2 text-muted hover:text-paper lg:absolute lg:-top-8 lg:right-0 lg:mb-0"
        >
          Skip the demo
          <span aria-hidden="true">→</span>
        </a>

        <div data-hero-sheets className="relative">
          {/* Second sheet, lime-edged, sitting underneath */}
          <div
            aria-hidden="true"
            className="absolute inset-0 hidden rounded-[6px] border-2 border-lime bg-ink-2 lg:block lg:translate-x-5 lg:translate-y-5 lg:rotate-[3.5deg]"
          />
          <AssessmentQuestion className="relative shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] lg:rotate-[-2.5deg]" />
        </div>
        <p className="label mt-6 text-muted lg:mt-10">Try it. Nothing you choose leaves this page.</p>
      </div>
    </section>
  )
}
