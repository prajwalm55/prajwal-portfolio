import { Eye, EyeOff, ShieldCheck, Sparkles } from 'lucide-react'
import { useId, useState } from 'react'
import AssessmentQuestion from '../AssessmentQuestion'
import PreviewFrame from './PreviewFrame'

const questions = [
  { n: '01', title: 'Array methods', type: 'Multiple choice', source: 'Generated draft' },
  { n: '02', title: 'Reverse a string', type: 'Coding', source: 'Generated draft' },
  { n: '03', title: 'Find duplicates', type: 'Coding', source: 'Written by organiser' },
]

export default function OrganiserDemo() {
  const [preview, setPreview] = useState(false)
  const panelId = useId()

  return (
    <PreviewFrame path="organiser / assessments / sample-round" title="Organiser view of a sample assessment">
      <div className="p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="label text-muted">Sample assessment</p>
            <p className="mt-1.5 text-xl font-semibold tracking-tight">Practice round</p>
          </div>
          <span className="label inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-muted">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-muted" />
            Status: draft
          </span>
        </div>

        <dl className="mt-4 grid grid-cols-2 border-y border-line text-sm sm:grid-cols-3">
          <div className="py-2.5 pr-3">
            <dt className="label text-dim">Questions</dt>
            <dd className="mt-1">3</dd>
          </div>
          <div className="border-l border-line py-2.5 pl-3">
            <dt className="label text-dim">Duration</dt>
            <dd className="mt-1">45 min</dd>
          </div>
          <div className="col-span-2 border-t border-line py-2.5 sm:col-span-1 sm:border-t-0 sm:border-l sm:pl-3">
            <dt className="label text-dim">Proctoring</dt>
            <dd className="mt-1 flex items-center gap-1.5">
              <ShieldCheck size={15} aria-hidden="true" className="text-muted" />
              Window monitoring
            </dd>
          </div>
        </dl>

        <ol className="mt-4 divide-y divide-line text-sm">
          {questions.map((q) => (
            <li key={q.n} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-2.5">
              <span className="font-mono text-xs text-muted">{q.n}</span>
              <span className="flex-1 font-medium">{q.title}</span>
              <span className="text-xs text-muted">{q.type}</span>
              <span className="label inline-flex items-center gap-1 text-[0.65rem] text-dim">
                {q.source === 'Generated draft' && <Sparkles size={12} aria-hidden="true" />}
                {q.source}
              </span>
            </li>
          ))}
        </ol>

        <button
          type="button"
          aria-expanded={preview}
          aria-controls={panelId}
          onClick={() => setPreview((v) => !v)}
          className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-paper/40 px-4 text-sm font-medium transition-colors hover:border-paper"
        >
          {preview ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
          {preview ? 'Hide preview' : 'Preview question'}
        </button>

        <div id={panelId} hidden={!preview} className="mt-4">
          {preview && <AssessmentQuestion context="Candidate view" />}
          <p className="label mt-3 text-dim">Preview only. No camera, microphone or screen access is requested.</p>
        </div>
      </div>
    </PreviewFrame>
  )
}
