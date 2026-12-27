import { Bot, CheckCircle2, Circle, PlayCircle } from 'lucide-react'
import { useState } from 'react'
import PreviewFrame from './PreviewFrame'

const lessons = [
  { title: 'Variables and types', state: 'done' },
  { title: 'Loops', state: 'done' },
  { title: 'Array methods', state: 'current' },
  { title: 'Objects', state: 'next' },
] as const

/** Answers are written locally. No model is called. */
const presets = [
  {
    question: 'When should I use map?',
    answer:
      'Use map when you want a new array with every item transformed. The original array stays unchanged.',
    code: 'const prices = [100, 250, 80]\nconst withTax = prices.map(p => p * 1.18)\n// [118, 295, 94.4]',
  },
  {
    question: 'How is map different from forEach?',
    answer:
      'forEach runs a function for each item and returns undefined. map returns a new array of the results.',
    code: 'const names = ["ana", "ravi"]\nnames.map(n => n.toUpperCase())\n// ["ANA", "RAVI"]',
  },
]

export default function LessonAssistantDemo() {
  const [active, setActive] = useState<number | null>(null)
  const preset = active === null ? null : presets[active]

  return (
    <PreviewFrame path="learn / javascript-basics / lesson-03" title="Lesson with course assistant">
      <div className="grid md:grid-cols-[1.15fr_1fr]">
        {/* Lesson */}
        <div className="border-line p-5 md:border-r">
          <p className="label text-muted">Module 2 · Lesson 3 of 4</p>
          <p className="mt-2 text-xl font-semibold tracking-tight">Array methods</p>
          <div className="mt-3 flex items-center gap-3">
            <div
              className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink-3"
              role="img"
              aria-label="Sample progress: 2 of 4 lessons complete"
            >
              <div className="h-full w-1/2 rounded-full bg-paper" />
            </div>
            <span className="font-mono text-xs text-muted">2/4</span>
          </div>

          <ol className="mt-5 space-y-1.5 text-sm">
            {lessons.map((l) => (
              <li key={l.title} className={`flex items-center gap-2.5 ${l.state === 'next' ? 'text-dim' : ''}`}>
                {l.state === 'done' && <CheckCircle2 size={16} aria-hidden="true" className="text-muted" />}
                {l.state === 'current' && <PlayCircle size={16} aria-hidden="true" className="text-lime" />}
                {l.state === 'next' && <Circle size={16} aria-hidden="true" />}
                <span>{l.title}</span>
                <span className="sr-only">
                  {l.state === 'done' ? '(complete)' : l.state === 'current' ? '(current lesson)' : '(not started)'}
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-5 rounded-[4px] border border-line bg-ink p-3.5">
            <p className="text-sm leading-relaxed text-muted">
              <code className="font-mono text-paper">map</code> calls a function on every item and collects the results.
            </p>
            <pre className="mt-3 overflow-x-auto font-mono text-[0.8rem] leading-relaxed text-paper">
              <code>{'[2, 4, 6].map(n => n / 2)\n// [1, 2, 3]'}</code>
            </pre>
          </div>
        </div>

        {/* Assistant */}
        <div className="flex flex-col border-t border-line p-5 md:border-t-0">
          <p className="flex items-center gap-2 text-sm font-semibold">
            <Bot size={17} aria-hidden="true" className="text-lime" />
            Course assistant
          </p>
          <p className="mt-1 text-sm text-muted">Ask about this lesson.</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {presets.map((p, i) => (
              <button
                key={p.question}
                type="button"
                aria-pressed={active === i}
                onClick={() => setActive(i)}
                className={`min-h-10 rounded-full border px-3.5 py-1.5 text-left text-sm transition-colors ${
                  active === i ? 'border-paper bg-paper text-ink' : 'border-line hover:border-paper'
                }`}
              >
                {p.question}
              </button>
            ))}
          </div>

          <div aria-live="polite" className="mt-4 min-h-[11rem] flex-1">
            {preset ? (
              <div className="space-y-3">
                <p className="ml-auto w-fit max-w-[90%] rounded-[10px] rounded-br-[2px] bg-ink-3 px-3 py-2 text-sm">
                  <span className="sr-only">You asked: </span>
                  {preset.question}
                </p>
                <div className="rounded-[10px] rounded-bl-[2px] border border-line px-3 py-2.5 text-sm leading-relaxed">
                  <span className="sr-only">Assistant: </span>
                  <p>{preset.answer}</p>
                  <pre className="mt-2.5 overflow-x-auto rounded-[4px] bg-ink p-2.5 font-mono text-[0.75rem] leading-relaxed text-paper">
                    <code>{preset.code}</code>
                  </pre>
                </div>
              </div>
            ) : (
              <p className="text-sm text-dim">Choose a question to see a sample answer.</p>
            )}
          </div>
        </div>
      </div>
    </PreviewFrame>
  )
}
