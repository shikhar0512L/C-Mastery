import { useState } from 'react'
import { Repeat, Play, RotateCcw } from 'lucide-react'

export default function LoopTraceWidget() {
  const [step, setStep] = useState(0)

  const maxN = 5
  const trace = []
  let sum = 0
  for (let i = 1; i <= maxN; i++) {
    sum += i
    trace.push({ i, cond: `i <= ${maxN}`, sum })
  }
  trace.push({ i: maxN + 1, cond: `i <= ${maxN} (FALSE → exit)`, sum, done: true })

  const current = trace[Math.min(step, trace.length - 1)]

  return (
    <div className="rounded-2xl border border-[#1E293B] bg-[#0F1520] p-5 space-y-4">
      <div className="flex items-center justify-between">
        <div className="text-xs font-mono uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
          <Repeat className="w-4 h-4" /> Loop Trace — Step Through
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setStep((s) => Math.min(s + 1, trace.length - 1))}
            disabled={step >= trace.length - 1}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-bold disabled:opacity-40"
          >
            <Play className="w-3.5 h-3.5" /> Step
          </button>
          <button
            onClick={() => setStep(0)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#131A26] border border-[#1E293B] text-slate-400 text-xs font-bold"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>
      </div>

      <pre className="rounded-xl border border-[#1E293B] bg-[#0B0F17] p-3 text-xs font-mono text-cyan-300">
{`int sum = 0;
for (int i = 1; i <= 5; i++) {
    sum += i;
}`}
      </pre>

      {/* Variable watch */}
      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="rounded-xl border border-[#1E293B] bg-[#131A26] p-3">
          <div className="text-[10px] font-mono text-slate-500">ITERATION</div>
          <div className="text-xl font-extrabold text-white">
            {step === trace.length - 1 ? 'Exit' : step + 1}
          </div>
        </div>

        <div className="rounded-xl border border-[#1E293B] bg-[#131A26] p-3">
          <div className="text-[10px] font-mono text-slate-500">i</div>
          <div className="text-xl font-extrabold text-cyan-400">
            {current.done ? '—' : current.i}
          </div>
        </div>

        <div className="rounded-xl border border-[#1E293B] bg-[#131A26] p-3">
          <div className="text-[10px] font-mono text-slate-500">sum</div>
          <div className="text-xl font-extrabold text-emerald-400">
            {current.sum}
          </div>
        </div>
      </div>

      <div
        className={`rounded-xl border px-4 py-2.5 text-xs font-mono ${
          current.done
            ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-300'
            : 'border-cyan-500/30 bg-cyan-950/20 text-cyan-200'
        }`}
      >
        Condition check: {current.cond}
        {current.done && ` → Loop finished with final sum = ${current.sum}`}
      </div>
    </div>
  )
}