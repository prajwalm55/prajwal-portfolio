import type { ReactNode } from 'react'

type Props = { path: string; title: string; children: ReactNode }

/** A neutral app window used for the recreated project screens. */
export default function PreviewFrame({ path, title, children }: Props) {
  return (
    <figure className="m-0">
      <div
        data-preview-frame
        className="overflow-hidden rounded-[8px] border border-line bg-ink-2 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.9)]"
      >
        <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-2.5">
          <span className="font-mono text-xs text-muted">{path}</span>
          <span className="label rounded-full border border-line px-2 py-0.5 text-[0.65rem] text-muted">Sample data</span>
        </div>
        <div role="group" aria-label={`${title}, illustrative demo`}>
          {children}
        </div>
      </div>
      <figcaption className="label mt-3 flex items-center gap-2 text-muted">
        <span aria-hidden="true" className="size-1.5 rounded-full bg-lime" />
        Illustrative demo · a local recreation, not a production screenshot
      </figcaption>
    </figure>
  )
}
