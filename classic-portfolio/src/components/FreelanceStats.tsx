import { freelanceFigures } from '../data/portfolio'

/** Compact, always-visible row of freelance figures from the shared record. */
export default function FreelanceStats({ className = '' }: { className?: string }) {
  return (
    <div className={className}>
      <p id="freelance-label" className="label mb-3 text-muted">
        Freelance work
      </p>
      <ul aria-labelledby="freelance-label" className="grid max-w-[36rem] grid-cols-3 border-y border-line">
        {freelanceFigures.map((fig) => (
          <li
            key={fig.label}
            className="flex flex-col gap-1 border-line py-3 pr-3 not-first:pl-3 not-last:border-r sm:flex-row sm:items-baseline sm:gap-2 sm:not-first:pl-5"
          >
            <strong className="text-3xl leading-none font-bold tracking-tight">{fig.value}</strong>
            <span className="text-sm leading-tight text-muted">{fig.label}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
