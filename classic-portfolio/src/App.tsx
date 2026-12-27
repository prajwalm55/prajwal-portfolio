import { useEffect, useLayoutEffect, useState } from 'react'
import Contact from './components/Contact'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Resume from './components/Resume'
import ResumeView from './components/ResumeView'
import Skills from './components/Skills'
import SmoothScroll from './components/SmoothScroll'
import Work from './components/Work'

type View = 'site' | 'resume'

const viewFromHash = (): View => (window.location.hash === '#resume' ? 'resume' : 'site')

export default function App() {
  const [view, setView] = useState<View>(viewFromHash)

  useEffect(() => {
    const onHash = () => setView(viewFromHash())
    window.addEventListener('hashchange', onHash)
    window.addEventListener('popstate', onHash)
    return () => {
      window.removeEventListener('hashchange', onHash)
      window.removeEventListener('popstate', onHash)
    }
  }, [])

  // After switching views, land at the right place and move focus there.
  useLayoutEffect(() => {
    if (view === 'resume') {
      window.scrollTo(0, 0)
      document.getElementById('resume-title')?.focus({ preventScroll: true })
      return
    }
    const target = window.location.hash ? document.getElementById(window.location.hash.slice(1)) : null
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [view])

  if (view === 'resume') return <ResumeView />

  return (
    <>
      <SmoothScroll />
      <div id="top" className="print:hidden">
        <a
          href="#main"
          className="label fixed top-3 left-3 z-50 -translate-y-24 rounded-full bg-lime px-4 py-3 text-ink focus:translate-y-0 focus-visible:outline-paper"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">
          <Hero />
          <Work />
          <Experience />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </div>
      {/* Printing from the main site produces the same clean résumé. */}
      <div className="hidden print:block">
        <Resume nameAs="p" />
      </div>
    </>
  )
}
