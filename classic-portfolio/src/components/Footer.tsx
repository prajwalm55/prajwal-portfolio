import { profile } from '../data/portfolio'
import Monogram from './Monogram'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[90rem] flex-wrap items-center justify-between gap-4 px-4 py-8 sm:px-8 lg:px-12">
        <p className="flex items-center gap-3 text-sm text-muted">
          <Monogram className="size-6" />
          {profile.name} · {profile.location}
        </p>
        <a href="#top" className="label inline-flex min-h-11 items-center text-muted hover:text-paper">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
