import { useState } from 'react'
import { Bug, Play, Loader2, CheckCircle2, XCircle } from 'lucide-react'
import { testC } from '../../lib/cRunner'

export default function DebugCodeChallenge({ challenge, onComplete }) {
  const [code, setCode] = useState(challenge.buggyCode)
  const [result, setResult] = useState(null)
  const [running, setRunning] = useState(false)

  async function handleTest() {
    setRunning(true)
    setResult(null)
    try {
      const res = await testC(code, [
        {
          input: '',
          expectedOutput: challenge.expectedOutput || 'Hello',
          allowNonZeroExit: challenge.allowNonZeroExit === true,
        },
      ])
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
      <div className="rounded-xl border border-rose-500/30 bg-[#0B0F17] overflow-hidden focus-within:border-cyan-500/60 transition">
        <div className="flex items-center justify-between px-4 py-2 border-b border-[#1E293B] bg-[#0F1520] text-xs font-mono">
          <span className="flex items-center gap-2 text-rose-400">
            <Bug className="w-3.5 h-3.5" /> buggy.c
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-rose-500/10 border border-rose-500/25 text-rose-300 font-bold">
            Fix the bug
          </span>
        </div>

        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          rows={9}
          spellCheck={false}
          className="w-full bg-transparent p-4 text-xs sm:text-sm text-cyan-300 font-mono leading-relaxed resize-y focus:outline-none"
        />
      </div>

      <div className="flex justify-end">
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
          {running ? 'Testing fix...' : 'Test Fix'}
        </button>
      </div>

      {result && (
        <div
          className={`flex items-start gap-3 p-4 rounded-xl border text-xs sm:text-sm ${
            result.passed
              ? 'border-emerald-500/40 bg-emerald-950/25 text-emerald-200'
              : 'border-rose-500/40 bg-rose-950/25 text-rose-200'
          }`}
        >
          {result.passed ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          ) : (
            <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          )}
          <div>
            <span className="font-bold">
              {result.passed ? 'Bug fixed! ' : 'Still not working. '}
            </span>
            {result.error
              ? result.error
              : result.passed
              ? challenge.explanation
              : result.results?.[0]?.compileOutput ||
                result.results?.[0]?.stderr ||
                `Expected "${result.results?.[0]?.expected}", got "${
                  result.results?.[0]?.actual || ''
                }"`}
          </div>
        </div>
      )}
    </div>
  )
}