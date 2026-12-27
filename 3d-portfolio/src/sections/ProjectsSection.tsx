import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useRef, type CSSProperties } from 'react'
import { projects, type Panel, type Project } from '../data/content'

const radius = 'rounded-[28px] sm:rounded-[40px] md:rounded-[48px]'

function PanelView({ panel, project, style, className = '' }: { panel: Panel; project: Project; style?: CSSProperties; className?: string }) {
  const base = `w-full overflow-hidden ${radius} ${className}`
  switch (panel.type) {
    case 'image':
      return (
        <img
          src={panel.src}
          alt={panel.alt}
          loading="lazy"
          className={`${base} ${panel.fit === 'contain' ? 'object-contain py-3' : 'object-cover'}`}
          style={{ ...style, objectPosition: panel.position, background: panel.bg }}
        />
      )
    case 'result':
      return (
        <div className={`${base} flex flex-col justify-end p-6 md:p-8`} style={{ ...style, background: 'linear-gradient(123deg, #18011F 7%, #B600A8 45%, #7621B0 80%, #BE4C00 120%)' }}>
          <p className="font-black leading-none text-white" style={{ fontSize: 'clamp(3rem, 7vw, 6.5rem)' }}>{project.result?.figure}</p>
          <p className="mt-2 font-medium uppercase tracking-wide text-white/90" style={{ fontSize: 'clamp(0.8rem, 1.3vw, 1.15rem)' }}>{project.result?.label}</p>
        </div>
      )
    case 'stack':
      return (
        <div className={`${base} flex flex-col justify-between bg-[#16181C] p-6 md:p-8`} style={style}>
          <p className="text-xs font-light uppercase tracking-widest text-[#D7E2EA]/60">Built with</p>
          <ul className="flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <li key={s} className="rounded-full border border-[#D7E2EA]/40 px-3 py-1 text-sm text-[#D7E2EA] md:text-base">{s}</li>
            ))}
          </ul>
        </div>
      )
    case 'points':
      return (
        <div className={`${base} bg-[#D7E2EA] p-6 text-[#0C0C0C] md:p-8`} style={style}>
          <ul className="space-y-3">
            {project.points.map((p) => (
              <li key={p} className="flex gap-3 font-light leading-snug" style={{ fontSize: 'clamp(0.85rem, 1.15vw, 1.1rem)' }}>
                <span aria-hidden="true" className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-[#B600A8]" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      )
    case 'code':
      return (
        <div className={`${base} flex flex-col justify-center gap-4 bg-[#F5F5F2] p-6 text-[#0C0C0C] md:p-10`} style={style} role="img" aria-label="Sample coding question from the platform, illustrative">
          <p className="text-xs uppercase tracking-widest opacity-60">Sample question · illustrative</p>
          <p className="font-medium" style={{ fontSize: 'clamp(1rem, 1.8vw, 1.6rem)' }}>What does this JavaScript expression return?</p>
          <pre className="rounded-2xl bg-[#0C0C0C] px-5 py-4 font-mono text-sm text-[#D7E2EA] md:text-lg">[2, 4, 6].map(n =&gt; n / 2)</pre>
          <div className="grid gap-2 font-mono text-sm md:text-base">
            {['[2, 4, 6]', '[1, 2, 3]', '12'].map((a, i) => (
              <span key={a} className={`rounded-full border px-4 py-2 ${i === 1 ? 'border-[#0C0C0C] bg-[#0C0C0C] text-white' : 'border-[#0C0C0C]/25'}`}>
                {String.fromCharCode(65 + i)}. {a} {i === 1 && <span className="ml-2 font-sans text-xs uppercase tracking-widest">✓ correct</span>}
              </span>
            ))}
          </div>
        </div>
      )
  }
}

type CardProps = { project: Project; index: number; progress: MotionValue<number>; range: [number, number]; targetScale: number }

function ProjectCard({ project, index, progress, range, targetScale }: CardProps) {
  const scale = useTransform(progress, range, [1, targetScale])
  const [a, b, c] = project.panels

  return (
    <div className="sticky top-20 flex h-[88vh] items-start justify-center md:top-28">
      <motion.article
        style={{ scale, top: `${index * 28}px` }}
        aria-labelledby={`project-${index}`}
        className="relative w-full max-w-6xl origin-top rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-2 sm:mb-6">
          <div className="flex items-center gap-4 sm:gap-6">
            <span className="hero-heading font-black leading-none" style={{ fontSize: 'clamp(3rem, 8vw, 120px)' }}>
              {String(index + 1).padStart(2, '0')}
            </span>
            <div>
              <p className="text-xs font-light uppercase tracking-widest text-[#D7E2EA]/60 sm:text-sm">
                {project.category}
                {project.period && ` · ${project.period}`}
              </p>
              <h3 id={`project-${index}`} className="font-medium uppercase text-[#D7E2EA]" style={{ fontSize: 'clamp(1.1rem, 2.4vw, 2.2rem)' }}>
                {project.name}
              </h3>
            </div>
          </div>
          <p className="max-w-md font-light leading-snug text-[#D7E2EA]/80" style={{ fontSize: 'clamp(0.85rem, 1.2vw, 1.1rem)' }}>
            {project.summary}
          </p>
        </div>

        {/* Phones: the main visual plus the feature list */}
        <div className="flex flex-col gap-3 md:hidden">
          <PanelView panel={c.type === 'image' ? c : a} project={project} style={{ height: 200 }} />
          <PanelView panel={{ type: 'points' }} project={project} />
        </div>

        {/* Tablet and up: the template's 40/60 grid */}
        <div className="hidden gap-4 md:flex">
          <div className="flex w-[40%] flex-col gap-4">
            <PanelView panel={a} project={project} style={{ height: 'clamp(130px, 16vw, 230px)' }} />
            <PanelView panel={b} project={project} style={{ height: 'clamp(160px, 22vw, 340px)' }} />
          </div>
          <div className="w-[60%]">
            <PanelView panel={c} project={project} className="h-full" />
          </div>
        </div>
      </motion.article>
    </div>
  )
}

export default function ProjectsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const total = projects.length

  return (
    <section
      id="work"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 pb-20 pt-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:pt-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pt-32"
    >
      <h2
        className="hero-heading mb-16 text-center font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-24"
        style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
      >
        Projects
      </h2>
      <div ref={ref}>
        {projects.map((p, i) => (
          <ProjectCard
            key={p.name}
            project={p}
            index={i}
            progress={scrollYProgress}
            range={[i / total, 1]}
            targetScale={1 - (total - 1 - i) * 0.03}
          />
        ))}
      </div>
    </section>
  )
}
