import FadeIn from '../components/FadeIn'
import { education, experience, skills } from '../data/content'

export default function ExperienceSection() {
  return (
    <section id="experience" className="bg-[#0C0C0C] px-5 py-20 sm:px-8 sm:py-24 md:px-10 md:py-32">
      <h2
        className="hero-heading mb-16 text-center font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-24"
        style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
      >
        Experience
      </h2>

      <ol className="mx-auto max-w-5xl">
        {experience.map((role, i) => (
          <FadeIn
            as="li"
            key={role.title}
            delay={i * 0.1}
            className="grid gap-4 border-t border-[#D7E2EA]/20 py-8 text-[#D7E2EA] sm:py-10 md:grid-cols-[1fr_2fr] md:gap-10"
          >
            <div>
              <p className="flex flex-wrap items-center gap-3 text-sm font-light uppercase tracking-widest text-[#D7E2EA]/70">
                {role.period}
                {i === 0 && (
                  <span className="rounded-full px-3 py-0.5 text-xs font-medium text-white" style={{ background: 'linear-gradient(123deg, #B600A8, #7621B0)' }}>
                    Current
                  </span>
                )}
              </p>
              <h3 className="mt-2 font-medium uppercase" style={{ fontSize: 'clamp(1.1rem, 2vw, 1.8rem)' }}>
                {role.title}
              </h3>
              <p className="mt-1 font-light text-[#D7E2EA]/70">{role.company}</p>
            </div>
            <ul className="space-y-3">
              {role.points.map((p) => (
                <li key={p} className="flex gap-3 font-light leading-relaxed" style={{ fontSize: 'clamp(0.9rem, 1.3vw, 1.15rem)' }}>
                  <span aria-hidden="true" className="mt-[0.65em] size-1.5 shrink-0 rounded-full bg-[#B600A8]" />
                  {p}
                </li>
              ))}
            </ul>
          </FadeIn>
        ))}
        <FadeIn as="li" className="grid gap-4 border-y border-[#D7E2EA]/20 py-8 text-[#D7E2EA] sm:py-10 md:grid-cols-[1fr_2fr] md:gap-10">
          <div>
            <p className="text-sm font-light uppercase tracking-widest text-[#D7E2EA]/70">{education.period}</p>
            <h3 className="mt-2 font-medium uppercase" style={{ fontSize: 'clamp(1.1rem, 2vw, 1.8rem)' }}>Education</h3>
          </div>
          <div className="font-light leading-relaxed" style={{ fontSize: 'clamp(0.9rem, 1.3vw, 1.15rem)' }}>
            <p className="font-medium">{education.degree}</p>
            <p className="text-[#D7E2EA]/70">{education.school}</p>
          </div>
        </FadeIn>
      </ol>

      <div className="mx-auto mt-16 max-w-5xl">
        <h3 className="mb-6 text-sm font-light uppercase tracking-widest text-[#D7E2EA]/70">Tools I work with</h3>
        <ul className="flex flex-wrap gap-2 sm:gap-3">
          {skills.map((s) => (
            <li key={s} className="rounded-full border-2 border-[#D7E2EA]/60 px-4 py-2 text-sm font-medium uppercase tracking-wider text-[#D7E2EA] sm:text-base">
              {s}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
