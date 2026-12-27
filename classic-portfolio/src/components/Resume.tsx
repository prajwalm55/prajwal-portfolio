import { education, experience, formatRange, profile, projects, skills } from '../data/portfolio'

type Props = {
  headingId?: string
  /** The résumé view uses h1; the print-only copy inside the site must not add a second h1. */
  nameAs?: 'h1' | 'p'
}

/**
 * The résumé document, built from the same content as the site.
 * Used on screen in the résumé view and as the print layout everywhere.
 */
export default function Resume({ headingId, nameAs: Name = 'h1' }: Props) {
  const links = Object.values(profile.links)

  return (
    <article
      aria-labelledby={headingId}
      className="resume mx-auto w-full max-w-[52rem] bg-paper print:bg-white px-6 py-10 text-ink sm:px-12 sm:py-14 print:max-w-none print:p-0 print:text-[10pt]"
    >
      <header className="border-b-2 border-ink pb-5 print:pb-3">
        <Name id={headingId} tabIndex={headingId ? -1 : undefined} className="text-4xl font-extrabold tracking-[-0.03em] outline-none sm:text-5xl print:text-[24pt]">
          {profile.name}
        </Name>
        <p className="mt-1 text-lg font-semibold print:text-[12pt]">{profile.role}</p>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-paper-muted print:text-[9pt] print:text-black">
          <li>{profile.location}</li>
          <li>
            <a className="underline underline-offset-2" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </li>
          {links.map((l) => (
            <li key={l.href}>
              <a className="underline underline-offset-2" href={l.href}>
                {l.display}
              </a>
            </li>
          ))}
        </ul>
      </header>

      <section aria-labelledby="r-summary" className="mt-6 print:mt-4">
        <h2 id="r-summary" className="resume-h2">
          Summary
        </h2>
        <p className="mt-2 leading-relaxed">{profile.intro}</p>
      </section>

      <section aria-labelledby="r-experience" className="mt-6 print:mt-4">
        <h2 id="r-experience" className="resume-h2">
          Experience
        </h2>
        <ol className="mt-1">
          {experience.map((role) => (
            <li key={role.id} className="break-inside-avoid border-b border-ink/15 py-3 last:border-0 print:py-2">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="font-bold">
                  {role.title}
                  {role.company && <span className="font-normal"> · {role.company}</span>}
                </h3>
                <p className="font-mono text-xs text-paper-muted print:text-[8.5pt] print:text-black">
                  {formatRange(role.start, role.end)}
                  {role.location && ` · ${role.location}`}
                </p>
              </div>
              <ul className="mt-1.5 list-disc space-y-1 pl-5 leading-snug">
                {[...role.highlights, ...role.details].map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="r-projects" className="mt-6 print:mt-3">
        <h2 id="r-projects" className="resume-h2">
          Selected projects
        </h2>
        <ul className="mt-1">
          {projects.map((p) => (
            <li key={p.id} className="break-inside-avoid border-b border-ink/15 py-3 last:border-0 print:py-2">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="font-bold">{p.title}</h3>
                <p className="font-mono text-xs text-paper-muted print:text-[8.5pt] print:text-black">{p.year}</p>
              </div>
              <p className="mt-1 leading-snug">
                {p.lead} <strong>Result: {p.result.figure} {p.result.label}.</strong>
              </p>
              <p className="mt-1 leading-snug text-paper-muted print:text-black">{p.implementation.join(' ')}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="r-skills" className="mt-6 break-inside-avoid print:mt-3">
        <h2 id="r-skills" className="resume-h2">
          Technical skills
        </h2>
        <dl className="mt-2 space-y-1 leading-snug">
          {skills.map((g) => (
            <div key={g.label} className="grid gap-x-4 sm:grid-cols-[13rem_1fr] print:grid-cols-[38mm_1fr]">
              <dt className="font-semibold">{g.label}</dt>
              <dd>{g.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="r-education" className="mt-6 break-inside-avoid print:mt-3">
        <h2 id="r-education" className="resume-h2">
          Education
        </h2>
        <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-4">
          <h3 className="font-bold">{education.degree}</h3>
          <p className="font-mono text-xs text-paper-muted print:text-[8.5pt] print:text-black">
            {education.start} – {education.end}
          </p>
        </div>
        <p className="leading-snug">
          {education.school} · {education.university}
        </p>
      </section>
    </article>
  )
}
