import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { useEffect, useState } from 'react'
import ContactButton from '../components/ContactButton'
import FadeIn from '../components/FadeIn'
import { profile } from '../data/content'

const YEAR = new Date().getFullYear()

export default function ContactSection() {
  const [copy, setCopy] = useState<'idle' | 'copied' | 'failed'>('idle')

  useEffect(() => {
    if (copy === 'idle') return
    const t = window.setTimeout(() => setCopy('idle'), 4000)
    return () => window.clearTimeout(t)
  }, [copy])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopy('copied')
    } catch {
      setCopy('failed')
    }
  }

  return (
    <section
      id="contact"
      className="rounded-t-[40px] bg-white px-5 pb-10 pt-20 text-[#0C0C0C] sm:rounded-t-[50px] sm:px-8 sm:pt-24 md:rounded-t-[60px] md:px-10 md:pt-32"
    >
      <FadeIn
        as="h2"
        y={40}
        className="text-center font-black uppercase leading-[0.9] tracking-tight"
        style={{ fontSize: 'clamp(2.6rem, 10vw, 150px)' }}
      >
        Have a project
        <br />
        in mind?
      </FadeIn>

      <FadeIn delay={0.15} className="mt-12 flex flex-col items-center gap-6 sm:mt-16">
        <a
          href={`mailto:${profile.email}`}
          className="break-all text-center font-medium underline decoration-[#B600A8] decoration-2 underline-offset-8 hover:decoration-4"
          style={{ fontSize: 'clamp(1.1rem, 3.5vw, 2.6rem)' }}
        >
          {profile.email}
        </a>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <ContactButton label="Email me" />
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#0C0C0C] px-8 py-3 text-xs font-medium uppercase tracking-widest transition-colors hover:bg-[#0C0C0C]/5 sm:px-10 sm:py-3.5 sm:text-sm md:py-4 md:text-base"
          >
            {copy === 'copied' ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
            Copy email
          </button>
        </div>
        <p role="status" className="min-h-6 text-sm opacity-70">
          {copy === 'copied' && 'Email address copied.'}
          {copy === 'failed' && 'Couldn’t copy automatically. Select the address above instead.'}
        </p>
      </FadeIn>

      <ul className="mx-auto mt-10 flex max-w-5xl flex-wrap justify-center gap-x-10 gap-y-4">
        {profile.links.map((l) => (
          <li key={l.href}>
            <a href={l.href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 text-lg font-medium uppercase tracking-wider">
              {l.label}
              <ArrowUpRight size={20} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>

      <footer className="mx-auto mt-20 flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-[#0C0C0C]/15 pt-6 text-sm font-light uppercase tracking-wider opacity-70">
        <p>
          © {YEAR} {profile.name} · {profile.location}
        </p>
        <a href="#top" className="hover:opacity-70">Back to top ↑</a>
      </footer>
    </section>
  )
}
