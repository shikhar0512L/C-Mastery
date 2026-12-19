import { useState } from 'react'
import { Terminal, CheckCircle2, XCircle, RotateCcw } from 'lucide-react'

export default function PredictOutputChallenge({ challenge, onComplete }) {
  const [answer, setAnswer] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const normalize = (s) => (s || '').trim().replace(/\r\n/g, '\n')
  const isCorrect = normalize(answer) === normalize(challenge.answer)

  function handleSubmit(e) {
    e.preventDefault()
    if (!answer.trim()) return
    setSubmitted(true)
    if (isCorrect) onComplete()
  }

  function handleRetry() {
    setSubmitted(false)
    setAnswer('')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <p className="text-base sm:text-lg font-semibold text-white">
        What will this C program print?
      </p>

      <div className="rounded-xl border border-[#1E293B] bg-[#0B0F17] overflow-hidden">
        <div className="flex items-center gap-2 px-4 py-2 border-b border-[#1E293B] bg-[#0F1520] text-xs font-mono text-slate-500">
          <Terminal className="w-3.5 h-3.5 text-cyan-400" /> program.c
        </div>
        <pre className="p-4 text-xs sm:text-sm text-cyan-300 font-mono overflow-x-auto leading-relaxed">
          <code>{challenge.code}</code>
        </pre>
      </div>

      <div className="relative">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400 font-mono text-sm font-bold">
          &gt;
        </span>
        <input
          type="text"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          disabled={submitted && isCorrect}
          placeholder="Type exact output here..."
          className="w-full pl-9 pr-4 py-3 bg-[#0B0F17] border border-[#1E293B] rounded-xl text-white font-mono text-sm placeholder-slate-600 focus:outline-none focus:border-cyan-400/70 transition disabled:opacity-60"
        />
      </div>

      {!submitted ? (
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={!answer.trim()}
            className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
              answer.trim()
                ? 'bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 shadow-lg shadow-cyan-500/20'
                : 'bg-[#131A26] border border-[#1E293B] text-slate-500 cursor-not-allowed'
            }`}
          >
            Check Output
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <div
            className={`flex items-start gap-3 p-4 rounded-xl border text-xs sm:text-sm ${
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
              {isCorrect ? (
                <span className="font-bold">Correct! </span>
              ) : (
                <span className="font-bold">
                  Expected:{' '}
                  <code className="px-1.5 py-0.5 rounded bg-black/40 text-cyan-300">
                    {challenge.answer}
                  </code>{' '}
                  ·{' '}
                </span>
              )}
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
    </form>
  )
}