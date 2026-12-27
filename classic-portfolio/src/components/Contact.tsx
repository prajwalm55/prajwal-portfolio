import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { useEffect, useState } from 'react'
import { profile } from '../data/portfolio'

type CopyState = 'idle' | 'copied' | 'failed'

export default function Contact() {
  const [copy, setCopy] = useState<CopyState>('idle')

  useEffect(() => {
    if (copy === 'idle') return
    const t = window.setTimeout(() => setCopy('idle'), 4000)
    return () => window.clearTimeout(t)
  }, [copy])

  const copyEmail = async () => {
    try {
      if (!navigator.clipboard) throw new Error('Clipboard unavailable')
      await navigator.clipboard.writeText(profile.email)
      setCopy('copied')
    } catch {
      setCopy('failed')
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-[90rem] px-4 pt-16 pb-24 sm:px-8 lg:px-12 lg:pt-24 lg:pb-32">
      <div className="border-t border-line pt-6">
        <p className="label text-muted">04 / Contact</p>
        <h2
          id="contact-title"
          className="mt-8 max-w-[14ch] text-[clamp(2.8rem,8vw,7.5rem)] leading-[0.95] font-extrabold tracking-[-0.045em]"
        >
          Have a project or a role in mind?
        </h2>

        <p className="mt-10 text-lg text-muted">Email me at</p>
        <p className="mt-2 text-[clamp(1.35rem,4.2vw,3rem)] font-semibold tracking-tight [overflow-wrap:anywhere] select-all">
          {profile.email}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex min-h-13 items-center gap-2 rounded-full bg-lime px-6 font-semibold text-ink transition-transform hover:-translate-y-0.5 focus-visible:outline-paper"
          >
            <Mail size={18} aria-hidden="true" />
            Open in mail app
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex min-h-13 items-center gap-2 rounded-full border border-paper/30 px-6 font-medium transition-colors hover:border-paper"
          >
            {copy === 'copied' ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
            Copy email
          </button>
          <p role="status" className="min-h-6 text-sm text-muted">
            {copy === 'copied' && 'Email address copied to your clipboard.'}
            {copy === 'failed' && 'Couldn’t copy automatically. Select the address above to copy it.'}
          </p>
        </div>

        <ul className="mt-12 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-6">
          {Object.values(profile.links).map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex min-h-11 items-center gap-2 text-lg"
              >
                <span className="label text-muted">{link.label}</span>
                <span className="link-underline">{link.display}</span>
                <ArrowUpRight size={16} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
