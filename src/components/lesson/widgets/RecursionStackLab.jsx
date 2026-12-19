import { useState } from 'react'
import { Layers, Play, RotateCcw } from 'lucide-react'

export default function RecursionStackLab() {
  const [n, setN] = useState(4)
  const [step, setStep] = useState(0)

  // Build trace: pushing calls down to 1, then returning up
  const frames = []
  let acc = 1
  for (let k = n; k >= 1; k--) {
    frames.push({ type: 'push', k, label: `factorial(${k}) called` })
  }
  // Return phase
  for (let k = 1; k <= n; k++) {
    acc *= k
    frames.push({
      type: 'return',
      k,
      val: acc,
      label: `factorial(${k}) returns ${acc}`,
    })
  }

  const current = frames[Math.min(step, frames.length - 1)]

  // Active stack at current step
  const activePush = frames
    .slice(0, step + 1)
    .filter((f) => f.type === 'push')
  const returnedMap = {}
  frames.slice(0, step + 1).forEach((f) => {
    if (f.type === 'return') returnedMap[f.k] = f.val
  })

  return (
    <div className="rounded-2xl border border-[#1E293B] bg-[#0F1520] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs font-mono uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
          <Layers className="w-4 h-4" /> Recursion Call Stack Visualizer
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setStep((s) => Math.min(s + 1, frames.length - 1))}
            disabled={step >= frames.length - 1}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-bold disabled:opacity-40"
          >
            <Play className="w-3.5 h-3.5" /> Next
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
{`int factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}`}
      </pre>

      <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
        <span className="text-slate-400">Test n =</span>
        {[3, 4, 5, 6].map((num) => (
          <button
            key={num}
            onClick={() => {
              setN(num)
              setStep(0)
            }}
            className={`px-2.5 py-1 rounded-lg border ${
              n === num
                ? 'border-cyan-400 bg-cyan-500/15 text-cyan-300 font-bold'
                : 'border-[#1E293B] bg-[#131A26] text-slate-400'
            }`}
          >
            {num}
          </button>
        ))}
      </div>

      {/* Call Stack */}
      <div className="rounded-xl border border-[#1E293B] bg-[#0B0F17] p-3 space-y-2">
        <div className="text-[10px] font-mono text-slate-500 uppercase">
          Call Stack (top is active frame)
        </div>
        <div className="space-y-1.5 max-h-48 overflow-y-auto">
          {activePush
            .slice()
            .reverse()
            .map((f) => {
              const isTop =
                current.type === 'push' && current.k === f.k
              return (
                <div
                  key={f.k}
                  className={`flex items-center justify-between rounded-lg border px-3 py-2 text-xs font-mono ${
                    isTop
                      ? 'border-cyan-400 bg-cyan-500/15 text-white'
                      : 'border-[#1E293B] bg-[#131A26] text-slate-300'
                  }`}
                >
                  <span>factorial({f.k})</span>
                  <span className="text-cyan-400">
                    {returnedMap[f.k] !== undefined
                      ? `returned ${returnedMap[f.k]}`
                      : 'waiting...'}
                  </span>
                </div>
              )
            })}
        </div>
      </div>

      <div
        className={`rounded-xl border px-4 py-2.5 text-xs font-mono ${
          current.type === 'return' && current.k === n
            ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-300'
            : 'border-cyan-500/30 bg-cyan-950/20 text-cyan-200'
        }`}
      >
        Step {Math.min(step + 1, frames.length)}/{frames.length}: {current.label}
      </div>
    </div>
  )
}