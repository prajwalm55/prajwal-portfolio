import { Plus } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import type { Project } from '../data/portfolio'
import { gsap, ScrollTrigger, useGSAP } from '../lib/motion'
import LessonAssistantDemo from './demos/LessonAssistantDemo'
import OrganiserDemo from './demos/OrganiserDemo'

type Props = { project: Project; reverse?: boolean }

export default function ProjectStory({ project, reverse = false }: Props) {
  const scope = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(false)
  const detailsId = useId()

  // Expanding details changes the page height; keep trigger positions accurate.
  useEffect(() => {
    ScrollTrigger.refresh()
  }, [open])

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      // Desktop: the preview settles from a slight tilt as its story scrolls into
      // view, and the text steps in beside it. The preview column is sticky (CSS).
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '[data-preview-frame]',
          { rotateY: reverse ? 7 : -7, rotateX: 4, y: 60, transformPerspective: 1400 },
          {
            rotateY: 0,
            rotateX: 0,
            y: 0,
            ease: 'none',
            scrollTrigger: { trigger: scope.current, start: 'top 85%', end: 'top 20%', scrub: 0.6 },
          },
        )
        gsap.utils.toArray<HTMLElement>('[data-story-step]').forEach((step) => {
          gsap.from(step, {
            opacity: 0,
            y: 32,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: step, start: 'top 88%', once: true },
          })
        })
      })

      // Smaller screens: one simple fade per story.
      mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-story-steps]', {
          opacity: 0,
          y: 24,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: { trigger: scope.current, start: 'top 85%', once: true },
        })
      })

      return () => mm.revert()
    },
    { scope, dependencies: [reverse] },
  )

  const titleId = `${project.id}-title`

  return (
    <article ref={scope} aria-labelledby={titleId} className="grid gap-10 py-16 lg:grid-cols-12 lg:gap-12 lg:py-28">
      <div className={`lg:col-span-7 ${reverse ? 'lg:order-2' : ''}`}>
        <div className="motion-safe:lg:sticky motion-safe:lg:top-28">
          {project.demo === 'lesson-assistant' ? <LessonAssistantDemo /> : <OrganiserDemo />}
        </div>
      </div>

      <div data-story-steps className={`lg:col-span-5 ${reverse ? 'lg:order-1' : ''} lg:pt-4`}>
        <div data-story-step>
          <p className="label flex items-center gap-3 text-muted">
            <span className="text-paper">{project.number}</span>
            <span aria-hidden="true" className="h-px w-6 bg-line" />
            {project.year}
          </p>
          <h3 id={titleId} className="mt-4 text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.04] font-bold tracking-[-0.03em]">
            {project.title}
          </h3>
          <p className="mt-5 text-lg leading-relaxed text-muted">{project.lead}</p>
        </div>

        <div data-story-step className="mt-10 border-t border-line pt-6">
          <p className="label text-muted">Result</p>
          <p className="mt-3 flex flex-wrap items-baseline gap-x-3">
            <span className="text-[clamp(3.5rem,7vw,5.5rem)] leading-none font-extrabold tracking-[-0.04em] text-lime">
              {project.result.figure}
            </span>
            <span className="text-xl font-semibold tracking-tight">{project.result.label}</span>
          </p>
        </div>

        <div data-story-step className="mt-10 border-y border-line">
          <h4 className="m-0">
            <button
              type="button"
              aria-expanded={open}
              aria-controls={detailsId}
              onClick={() => setOpen((v) => !v)}
              className="flex min-h-14 w-full items-center justify-between gap-4 text-left text-base font-semibold"
            >
              Implementation details
              <Plus
                size={20}
                aria-hidden="true"
                className={`shrink-0 transition-transform duration-300 ${open ? 'rotate-45' : ''}`}
              />
            </button>
          </h4>
          <div id={detailsId} hidden={!open} className="pb-6">
            <ul className="space-y-3 text-[1.02rem] leading-relaxed text-muted">
              {project.implementation.map((point) => (
                <li key={point} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-muted" />
                  {point}
                </li>
              ))}
            </ul>
            {project.stack.length > 0 && (
              <p className="mt-5 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-paper">
                <span className="sr-only">Stack: </span>
                {project.stack.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </p>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
