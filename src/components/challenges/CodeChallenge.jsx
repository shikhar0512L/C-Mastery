import { useState } from 'react'
import {
  Code2,
  Play,
  Loader2,
  Lightbulb,
  CheckCircle2,
  XCircle,
} from 'lucide-react'
import { testC } from '../../lib/cRunner'

export default function CodeChallenge({ challenge, onComplete }) {
  const [code, setCode] = useState(challenge.starterCode)
  const [result, setResult] = useState(null)
  const [running, setRunning] = useState(false)

  async function handleTest() {
    setRunning(true)
    setResult(null)
    try {
      const res = await testC(code, challenge.testCases)
      setResult(res)
      if (res.passed) onComplete()
    } catch (err) {
      setResult({ passed: false, error: err.message, results: [] })
    } finally {
      setRunning(false)
    }
  }

  return (
    <div className="space-y-4">
      <p className="text-base sm:text-lg font-semibold text-white">
        {challenge.prompt}
      </p>

      {/* Editor Window */}
      <div className="rounded-xl border border-[#1E293B] bg-[#0B0F17] overflow-hidden focus-within:border-cyan-500/60 transition">
        <div className="flex items-center justify-between px-4 py-2 border-b border-[#1E293B] bg-[#0F1520] text-xs font-mono">
          <span className="flex items-center gap-2 text-slate-400">
            <Code2 className="w-3.5 h-3.5 text-indigo-400" /> solution.c
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/25 text-cyan-400 font-bold">
            C · GCC
          </span>
        </div>

        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          rows={11}
          spellCheck={false}
          className="w-full bg-transparent p-4 text-xs sm:text-sm text-cyan-300 font-mono leading-relaxed resize-y focus:outline-none"
        />
      </div>

      {challenge.hint && (
        <details className="group rounded-xl border border-[#1E293B] bg-[#0B0F17]/60 px-4 py-2.5 text-xs text-slate-400">
          <summary className="cursor-pointer font-semibold text-amber-400/90 hover:text-amber-300 flex items-center gap-1.5 select-none">
            <Lightbulb className="w-3.5 h-3.5" /> Show hint
          </summary>
          <p className="mt-2 text-slate-300 leading-relaxed">{challenge.hint}</p>
        </details>
      )}

      <div className="flex items-center justify-between">
        <span className="text-xs font-mono text-slate-500">
          {challenge.testCases?.length || 0} test case
          {challenge.testCases?.length === 1 ? '' : 's'}
        </span>

        <button
          type="button"
          onClick={handleTest}
          disabled={running}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
            !running
              ? 'bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 shadow-lg shadow-cyan-500/20'
              : 'bg-[#131A26] border border-[#1E293B] text-slate-400'
          }`}
        >
          {running ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Play className="w-4 h-4 fill-slate-950" />
          )}
          {running ? 'Running tests...' : 'Run Tests'}
        </button>
      </div>

      {/* Result */}
      {result && (
        <div
          className={`rounded-xl border p-4 text-xs sm:text-sm space-y-3 ${
            result.passed
              ? 'border-emerald-500/40 bg-emerald-950/25 text-emerald-200'
              : 'border-rose-500/40 bg-rose-950/25 text-rose-200'
          }`}
        >
          <div className="flex items-center gap-2 font-bold">
            {result.passed ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            ) : (
              <XCircle className="w-4 h-4 text-rose-400" />
            )}
            <span>
              {result.error
                ? `Error: ${result.error}`
                : result.passed
                ? `All tests passed! (${result.summary})`
                : `Some tests failed — ${result.summary || ''}`}
            </span>
          </div>

          {result.results && result.results.length > 0 && (
            <div className="space-y-1.5 pt-1 border-t border-white/10">
              {result.results.map((r, i) => (
                <div
                  key={i}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-black/30 px-3 py-2 font-mono text-xs"
                >
                  <span className="text-slate-400">Test {r.index}</span>
                  {r.passed ? (
                    <span className="text-emerald-400 font-bold">✓ Passed</span>
                  ) : (
                    <span className="text-rose-300">
                      Expected:{' '}
                      <b className="text-white whitespace-pre-wrap">
                        {r.expected}
                      </b>{' '}
                      · Got:{' '}
                      <b className="text-white whitespace-pre-wrap">
                        {r.actual || '(empty)'}
                      </b>
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}