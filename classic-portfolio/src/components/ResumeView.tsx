import { ArrowLeft, Printer } from 'lucide-react'
import { useEffect } from 'react'
import { profile } from '../data/portfolio'
import Resume from './Resume'

export default function ResumeView() {
  useEffect(() => {
    const previous = document.title
    document.title = `Résumé — ${profile.name}`
    return () => {
      document.title = previous
    }
  }, [])

  return (
    <div className="min-h-screen bg-ink-2 pb-16 print:bg-white print:p-0">
      <nav
        aria-label="Résumé actions"
        className="sticky top-0 z-10 border-b border-line bg-ink/90 backdrop-blur-md print:hidden"
      >
        <div className="mx-auto flex max-w-[52rem] flex-wrap items-center justify-between gap-3 px-4 py-3">
          <a href="#top" className="label inline-flex min-h-11 items-center gap-2 text-muted hover:text-paper">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to site
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-lime px-5 text-sm font-semibold text-ink focus-visible:outline-paper"
          >
            <Printer size={16} aria-hidden="true" />
            Print / Save PDF
          </button>
        </div>
      </nav>
      <main className="px-0 pt-0 sm:px-4 sm:pt-8 print:p-0">
        <Resume headingId="resume-title" />
      </main>
    </div>
  )
}
