import { useState } from 'react'
import { FileCode2, CheckCircle2, XCircle, Loader2 } from 'lucide-react'
import { normalizeOutput, runC } from '../../lib/cRunner'

export default function CodeFillChallenge({ challenge, onComplete }) {
  const [filled, setFilled] = useState(() => challenge.blanks.map(() => ''))
  const [result, setResult] = useState(null)
  const [running, setRunning] = useState(false)

  function updateBlank(index, value) {
    setFilled((prev) => prev.map((v, i) => (i === index ? value : v)))
  }

  async function handleRun() {
    setRunning(true)
    setResult(null)

    let code = challenge.code
    challenge.blanks.forEach((_, i) => {
      code = code.replace('____', filled[i])
    })

    try {
      const res = await runC(code)
      const actual = (res.stdout || '').trim()
      const expected = (challenge.expectedOutput || '').trim()
      const passed =
        res.status === 'Accepted' &&
        normalizeOutput(actual) === normalizeOutput(expected)

      setResult({ passed, actual, expected, status: res.status, stderr: res.stderr, compileOutput: res.compileOutput })
      if (passed) onComplete()
    } catch (err) {
      setResult({ passed: false, error: err.message })
    } finally {
      setRunning(false)
    }
  }

  return (
    <div className="space-y-4">
      <p className="text-base sm:text-lg font-semibold text-white">
        Fill in the blanks so the program produces the expected output.
      </p>

      <div className="rounded-xl border border-[#1E293B] bg-[#0B0F17] overflow-hidden">
        <div className="flex items-center gap-2 px-4 py-2 border-b border-[#1E293B] bg-[#0F1520] text-xs font-mono text-slate-500">
          <FileCode2 className="w-3.5 h-3.5 text-blue-400" /> fill_in_the_blanks.c
        </div>
        <pre className="p-4 text-xs sm:text-sm text-cyan-300 font-mono overflow-x-auto leading-relaxed whitespace-pre-wrap">
          <code>{challenge.code}</code>
        </pre>
      </div>

      <div className="space-y-2.5">
        {challenge.blanks.map((_, i) => (
          <div
            key={i}
            className="flex items-center gap-3 rounded-xl border border-[#1E293B] bg-[#0B0F17] px-3.5 py-2"
          >
            <span className="text-xs font-mono font-bold text-cyan-400 shrink-0">
              Blank {i + 1}
            </span>
            <input
              type="text"
              value={filled[i]}
              onChange={(e) => updateBlank(i, e.target.value)}
              disabled={running}
              placeholder="Type code here..."
              className="flex-1 bg-transparent text-white font-mono text-sm placeholder-slate-600 focus:outline-none"
            />
          </div>
        ))}
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleRun}
          disabled={running || filled.some((f) => !f.trim())}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
            !running && !filled.some((f) => !f.trim())
              ? 'bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 shadow-lg shadow-cyan-500/20'
              : 'bg-[#131A26] border border-[#1E293B] text-slate-500 cursor-not-allowed'
          }`}
        >
          {running && <Loader2 className="w-4 h-4 animate-spin" />}
          {running ? 'Compiling...' : 'Run & Check'}
        </button>
      </div>

      {result && (
        <div
          className={`flex items-start gap-3 p-4 rounded-xl border text-xs sm:text-sm font-mono ${
            result.passed
              ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-200'
              : 'border-rose-500/40 bg-rose-950/30 text-rose-200'
          }`}
        >
          {result.passed ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          ) : (
            <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          )}
          <div className="space-y-1">
            <div>
              {result.passed
                ? `✅ Correct! ${challenge.explanation || ''}`
                : result.error
                ? `Error: ${result.error}`
                : result.compileOutput
                ? `Compile Error:\n${result.compileOutput}`
                : `Expected "${result.expected}", got "${result.actual}" (${result.status})`}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}