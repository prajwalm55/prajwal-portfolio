import { ChevronDown } from 'lucide-react'
import { useId, useState } from 'react'
import { education, experience, formatRange, type Role } from '../data/portfolio'
import SectionHeading from './SectionHeading'

function RoleEntry({ role, current }: { role: Role; current: boolean }) {
  const [open, setOpen] = useState(false)
  const detailsId = useId()

  return (
    <li className="grid gap-4 border-t border-line py-8 lg:grid-cols-12 lg:gap-12 lg:py-10">
      <div className="lg:col-span-4">
        <p className="label flex flex-wrap items-center gap-x-3 gap-y-1 text-muted">
          <span className="text-paper">{formatRange(role.start, role.end)}</span>
          {current && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-lime/60 px-2 py-0.5 text-lime">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-lime" />
              Current
            </span>
          )}
        </p>
        {role.location && <p className="mt-2 text-sm text-muted">{role.location}</p>}
      </div>

      <div className="lg:col-span-8">
        <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
          {role.title}
          {role.company && (
            <>
              <span className="text-dim"> · </span>
              <span className="text-muted">{role.company}</span>
            </>
          )}
        </h3>
        <ul className="mt-4 max-w-[44rem] space-y-3 text-[1.05rem] leading-relaxed text-muted">
          {role.highlights.map((point) => (
            <li key={point} className="flex gap-3">
              <span aria-hidden="true" className="mt-[0.75em] h-px w-3 shrink-0 bg-muted" />
              {point}
            </li>
          ))}
        </ul>

        {role.details.length > 0 && (
          <>
            <ul id={detailsId} hidden={!open} className="mt-3 max-w-[44rem] space-y-3 text-[1.05rem] leading-relaxed text-muted">
              {role.details.map((point) => (
                <li key={point} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[0.75em] h-px w-3 shrink-0 bg-muted" />
                  {point}
                </li>
              ))}
            </ul>
            <button
              type="button"
              aria-expanded={open}
              aria-controls={detailsId}
              onClick={() => setOpen((v) => !v)}
              className="label mt-4 inline-flex min-h-11 items-center gap-1.5 text-paper hover:text-lime"
            >
              {open ? 'Fewer details' : `More details (${role.details.length})`}
              <ChevronDown size={15} aria-hidden="true" className={`transition-transform ${open ? 'rotate-180' : ''}`} />
            </button>
          </>
        )}
      </div>
    </li>
  )
}

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="mx-auto max-w-[90rem] px-4 py-16 sm:px-8 lg:px-12 lg:py-24"
    >
      <SectionHeading id="experience-title" index="02 / Experience" title="Experience" />
      <ol className="mt-10">
        {experience.map((role, i) => (
          <RoleEntry key={role.id} role={role} current={i === 0 && !role.end} />
        ))}
      </ol>

      <div className="grid gap-4 border-t border-line py-8 lg:grid-cols-12 lg:gap-12 lg:py-10">
        <div className="lg:col-span-4">
          <h3 className="label text-muted">Education</h3>
          <p className="label mt-2 text-paper">
            {education.start} – {education.end}
          </p>
        </div>
        <div className="lg:col-span-8">
          <p className="text-2xl font-bold tracking-tight sm:text-3xl">{education.degree}</p>
          <p className="mt-3 text-[1.05rem] leading-relaxed text-muted">
            {education.school}
            <br />
            {education.university}
          </p>
        </div>
      </div>
    </section>
  )
}
