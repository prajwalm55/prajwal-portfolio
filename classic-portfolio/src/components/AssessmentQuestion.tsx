import { Check, RotateCcw, X } from 'lucide-react'
import { useId, useRef, useState } from 'react'
import { sampleQuestion as q } from '../data/portfolio'

type Props = {
  /** Shown next to the question number, e.g. "Candidate view" */
  context?: string
  className?: string
}

/**
 * A self-contained multiple-choice question. Each instance keeps its own state.
 * Nothing is executed and nothing leaves the page.
 */
export default function AssessmentQuestion({ context, className = '' }: Props) {
  const id = useId()
  const [choice, setChoice] = useState<string | null>(null)
  const firstAnswer = useRef<HTMLButtonElement>(null)
  const answered = choice !== null
  const correct = choice === q.correct

  const retry = () => {
    setChoice(null)
    firstAnswer.current?.focus()
  }

  return (
    <section
      aria-labelledby={`${id}-label`}
      className={`rounded-[6px] bg-paper text-ink ${className}`}
    >
      <header className="flex items-center justify-between gap-3 border-b border-ink/15 px-5 py-3 sm:px-6">
        <p id={`${id}-label`} className="label text-paper-muted">
          <span className="mr-2 inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-ink px-1.5 text-paper">
            {q.number}
          </span>
          {q.label}
        </p>
        {context && <p className="label hidden text-paper-muted sm:block">{context}</p>}
      </header>

      <fieldset className="px-5 pt-5 pb-5 sm:px-6 sm:pt-6">
        <legend className="float-left w-full text-lg leading-snug font-semibold sm:text-xl">{q.prompt}</legend>

        <pre className="clear-both mt-4 overflow-x-auto rounded-[4px] bg-ink px-4 py-3.5 font-mono text-[0.95rem] leading-relaxed text-paper">
          <code>
            <span className="text-muted">[</span>
            <span>2, 4, 6</span>
            <span className="text-muted">]</span>.<span className="text-lime">map</span>
            <span className="text-muted">(</span>n <span className="text-muted">=&gt;</span> n / 2
            <span className="text-muted">)</span>
          </code>
        </pre>

        <div className="mt-4 grid gap-2" role="group" aria-label="Answers">
          {q.answers.map((answer, i) => {
            const picked = choice === answer
            const isRight = answer === q.correct
            const state = !answered
              ? 'idle'
              : picked
                ? isRight
                  ? 'picked-right'
                  : 'picked-wrong'
                : isRight
                  ? 'reveal-right'
                  : 'idle'
            return (
              <button
                key={answer}
                ref={i === 0 ? firstAnswer : undefined}
                type="button"
                aria-pressed={picked}
                aria-disabled={answered && !picked ? true : undefined}
                onClick={() => !answered && setChoice(answer)}
                className={[
                  'group flex min-h-12 w-full items-center gap-3 rounded-[4px] border px-3.5 py-2.5 text-left font-mono text-[0.95rem] transition-colors',
                  'focus-visible:outline-ink',
                  state === 'idle' && !answered && 'border-ink/20 hover:border-ink hover:bg-paper-2',
                  state === 'idle' && answered && 'border-ink/10 text-paper-muted',
                  state === 'picked-right' && 'border-ink bg-ink text-paper',
                  state === 'picked-wrong' && 'border-ink border-dashed bg-paper-2',
                  state === 'reveal-right' && 'border-ink',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                <span
                  aria-hidden="true"
                  className={`inline-flex size-7 shrink-0 items-center justify-center rounded-full border text-xs ${
                    state === 'picked-right' ? 'border-lime bg-lime text-ink' : 'border-current'
                  }`}
                >
                  {state === 'picked-right' || state === 'reveal-right' ? (
                    <Check size={15} strokeWidth={2.5} />
                  ) : state === 'picked-wrong' ? (
                    <X size={15} strokeWidth={2.5} />
                  ) : (
                    String.fromCharCode(65 + i)
                  )}
                </span>
                <span className="flex-1">{answer}</span>
                {state === 'picked-right' && <span className="label">Correct</span>}
                {state === 'picked-wrong' && <span className="label">Your answer</span>}
                {state === 'reveal-right' && <span className="label">Correct answer</span>}
              </button>
            )
          })}
        </div>

        <div className="mt-4 min-h-[6.75rem]">
          <div aria-live="polite" aria-atomic="true" className="text-[0.95rem] leading-relaxed">
            {answered && (
              <p>
                <strong className="font-semibold">{correct ? 'Correct.' : 'Not quite.'}</strong>{' '}
                {!correct && `You chose ${choice}. `}
                <code className="font-mono">map</code> {q.explanation.replace(/^map /, '')} The result is{' '}
                <code className="font-mono whitespace-nowrap">{q.correct}</code>.
              </p>
            )}
            {!answered && <p className="text-paper-muted">Choose an answer to check it.</p>}
          </div>

          {answered && (
            <button
              type="button"
              onClick={retry}
              className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-full border border-ink px-4 text-sm font-medium hover:bg-ink hover:text-paper focus-visible:outline-ink"
            >
              <RotateCcw size={15} aria-hidden="true" />
              Try again
            </button>
          )}
        </div>
      </fieldset>
    </section>
  )
}
