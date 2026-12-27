import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { nav, profile } from '../data/portfolio'
import Monogram from './Monogram'

export default function Header() {
  const [open, setOpen] = useState(false)
  const button = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        button.current?.focus()
      }
    }
    const onResize = () => window.innerWidth >= 768 && setOpen(false)
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-ink/85 backdrop-blur-md print:hidden">
      <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between px-4 sm:px-8 lg:px-12">
        <a href="#top" className="flex min-h-11 items-center gap-3 rounded-sm" aria-label={`${profile.name}, back to top`}>
          <Monogram className="size-8" />
          <span className="text-[0.95rem] font-semibold tracking-tight">{profile.name}</span>
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="label inline-flex min-h-11 items-center rounded-sm px-3 text-muted transition-colors hover:text-paper"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="ml-3">
              <a
                href="#resume"
                className="label inline-flex min-h-10 items-center rounded-full border border-line px-4 text-paper transition-colors hover:border-paper"
              >
                Résumé
              </a>
            </li>
          </ul>
        </nav>

        <button
          ref={button}
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-full border border-line md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Primary mobile"
        hidden={!open}
        className="border-t border-line bg-ink md:hidden"
      >
        <ul className="px-4 py-3">
          {[...nav, { label: 'Résumé', href: '#resume' }].map((item) => (
            <li key={item.href} className="border-b border-line last:border-0">
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-14 items-center justify-between text-2xl font-semibold tracking-tight"
              >
                {item.label}
                <span aria-hidden="true" className="font-mono text-sm text-muted">
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
