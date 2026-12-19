import { useState } from 'react'
import { Check, X, CheckCircle2, XCircle, RotateCcw } from 'lucide-react'

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F']

export default function MCQChallenge({ challenge, onComplete }) {
  const [selected, setSelected] = useState(null)
  const [submitted, setSubmitted] = useState(false)

  const isCorrect = selected !== null && challenge.options[selected].correct

  function handleSubmit() {
    if (selected === null) return
    setSubmitted(true)
    if (isCorrect) onComplete()
  }

  function handleRetry() {
    setSubmitted(false)
    setSelected(null)
  }

  return (
    <div className="space-y-5">
      <p className="text-base sm:text-lg font-semibold text-white leading-snug">
        {challenge.question}
      </p>

      <div className="space-y-2.5">
        {challenge.options.map((opt, i) => {
          const selectedThis = selected === i
          const showCorrect = submitted && opt.correct
          const showWrong = submitted && selectedThis && !opt.correct

          let cardStyle =
            'border-[#1E293B] bg-[#0B0F17]/70 hover:border-cyan-500/45 hover:bg-[#131C2B] text-slate-200'
          let badgeStyle =
            'border-[#1E293B] bg-[#131A26] text-slate-400 group-hover:border-cyan-500/40 group-hover:text-cyan-300'

          if (showCorrect) {
            cardStyle =
              'border-emerald-500/60 bg-emerald-500/10 text-emerald-100 shadow-sm shadow-emerald-500/10'
            badgeStyle =
              'border-emerald-500/50 bg-emerald-500/20 text-emerald-300'
          } else if (showWrong) {
            cardStyle = 'border-rose-500/60 bg-rose-500/10 text-rose-100'
            badgeStyle = 'border-rose-500/50 bg-rose-500/20 text-rose-300'
          } else if (selectedThis) {
            cardStyle =
              'border-cyan-400/80 bg-cyan-500/10 text-white shadow-md shadow-cyan-500/10'
            badgeStyle = 'border-cyan-400 bg-cyan-400 text-slate-950'
          }

          return (
            <button
              key={i}
              type="button"
              onClick={() => !submitted && setSelected(i)}
              disabled={submitted && (isCorrect || !selectedThis)}
              className={`group w-full text-left px-4 py-3.5 rounded-xl border flex items-center gap-3.5 transition-all duration-150 ${cardStyle}`}
            >
              <span
                className={`w-7 h-7 rounded-lg border flex items-center justify-center text-xs font-mono font-bold shrink-0 transition ${badgeStyle}`}
              >
                {LETTERS[i] || i + 1}
              </span>

              <span className="flex-1 text-sm sm:text-[15px] font-medium leading-snug">
                {opt.text}
              </span>

              <span
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition ${
                  showCorrect
                    ? 'border-emerald-400 bg-emerald-400 text-slate-950'
                    : showWrong
                    ? 'border-rose-400 bg-rose-400 text-slate-950'
                    : selectedThis
                    ? 'border-cyan-400 bg-cyan-400 text-slate-950'
                    : 'border-slate-600 group-hover:border-cyan-500/60'
                }`}
              >
                {showCorrect ? (
                  <Check className="w-3 h-3 stroke-[3]" />
                ) : showWrong ? (
                  <X className="w-3 h-3 stroke-[3]" />
                ) : selectedThis ? (
                  <span className="w-2 h-2 rounded-full bg-slate-950" />
                ) : null}
              </span>
            </button>
          )
        })}
      </div>

      {!submitted ? (
        <div className="flex items-center justify-between pt-1">
          <span className="text-xs text-slate-500 font-mono">
            {selected === null ? 'Select an option to continue' : 'Ready to check'}
          </span>

          <button
            type="button"
            onClick={handleSubmit}
            disabled={selected === null}
            className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              selected !== null
                ? 'bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 shadow-lg shadow-cyan-500/20'
                : 'bg-[#131A26] border border-[#1E293B] text-slate-500 cursor-not-allowed'
            }`}
          >
            Check Answer
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <div
            className={`flex items-start gap-3 p-4 rounded-xl border text-xs sm:text-sm leading-relaxed ${
              isCorrect
                ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-200'
                : 'border-rose-500/40 bg-rose-950/30 text-rose-200'
            }`}
          >
            {isCorrect ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            )}
            <div>
              <span className="font-bold">
                {isCorrect ? 'Correct! ' : 'Not quite. '}
              </span>
              {challenge.explanation}
            </div>
          </div>

          {!isCorrect && (
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#131A26] border border-[#1E293B] hover:border-cyan-500/40 text-cyan-300 text-xs font-bold transition"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Try Again
            </button>
          )}
        </div>
      )}
    </div>
  )
}