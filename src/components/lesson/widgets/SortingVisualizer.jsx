import { useState } from 'react'
import { ArrowUpDown, Play, RotateCcw } from 'lucide-react'

function buildTrace(arr, algo) {
  const a = [...arr]
  const steps = []
  let comparisons = 0
  let swaps = 0

  const push = (highlight = [], sorted = [], msg = '') =>
    steps.push({
      arr: [...a],
      highlight,
      sorted: [...sorted],
      comparisons,
      swaps,
      msg,
    })

  const n = a.length
  push([], [], 'Initial array')

  if (algo === 'bubble') {
    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        comparisons++
        push([j, j + 1], Array.from({ length: i }, (_, k) => n - 1 - k),
          `Compare ${a[j]} and ${a[j + 1]}`)
        if (a[j] > a[j + 1]) {
          ;[a[j], a[j + 1]] = [a[j + 1], a[j]]
          swaps++
          push([j, j + 1], Array.from({ length: i }, (_, k) => n - 1 - k),
            `Swap → ${a[j]}, ${a[j + 1]}`)
        }
      }
    }
    push([], Array.from({ length: n }, (_, k) => k), 'Sorted ✅')
  } else if (algo === 'selection') {
    const sorted = []
    for (let i = 0; i < n - 1; i++) {
      let min = i
      for (let j = i + 1; j < n; j++) {
        comparisons++
        push([min, j], sorted, `Compare min ${a[min]} vs ${a[j]}`)
        if (a[j] < a[min]) min = j
      }
      if (min !== i) {
        ;[a[i], a[min]] = [a[min], a[i]]
        swaps++
        push([i, min], sorted, `Swap ${a[i]} ↔ ${a[min]}`)
      }
      sorted.push(i)
    }
    sorted.push(n - 1)
    push([], sorted, 'Sorted ✅')
  } else {
    // insertion
    for (let i = 1; i < n; i++) {
      let key = a[i]
      let j = i - 1
      push([i], [], `Pick key = ${key}`)
      while (j >= 0 && a[j] > key) {
        comparisons++
        a[j + 1] = a[j]
        swaps++
        j--
        push([j + 1], [], `Shift ${a[j + 1]} right`)
      }
      a[j + 1] = key
      push([j + 1], [], `Insert ${key} at pos ${j + 1}`)
    }
    push([], Array.from({ length: n }, (_, k) => k), 'Sorted ✅')
  }

  return steps
}

export default function SortingVisualizer() {
  const BASE_ARR = [29, 10, 14, 37, 13]
  const [algo, setAlgo] = useState('bubble')
  const [step, setStep] = useState(0)

  const trace = buildTrace(BASE_ARR, algo)
  const current = trace[Math.min(step, trace.length - 1)]
  const maxVal = Math.max(...BASE_ARR)

  return (
    <div className="rounded-2xl border border-[#1E293B] bg-[#0F1520] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs font-mono uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
          <ArrowUpDown className="w-4 h-4" /> Sorting Algorithm Step-Through
        </div>
        <div className="flex gap-1.5">
          {['bubble', 'selection', 'insertion'].map((a) => (
            <button
              key={a}
              onClick={() => {
                setAlgo(a)
                setStep(0)
              }}
              className={`px-3 py-1 rounded-lg text-xs font-semibold capitalize transition ${
                algo === a
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'bg-[#131A26] text-slate-400 border border-[#1E293B]'
              }`}
            >
              {a}
            </button>
          ))}
        </div>
      </div>

      {/* Bars */}
      <div className="flex items-end justify-center gap-3 h-40 px-4 pt-4">
        {current.arr.map((val, idx) => {
          const isHi = current.highlight.includes(idx)
          const isSorted = current.sorted.includes(idx)
          return (
            <div key={idx} className="flex flex-col items-center gap-1.5">
              <span className="text-xs font-mono text-slate-300">{val}</span>
              <div
                style={{ height: `${(val / maxVal) * 110}px` }}
                className={`w-10 rounded-t-lg transition-all duration-200 ${
                  isHi
                    ? 'bg-gradient-to-t from-cyan-500 to-sky-300'
                    : isSorted
                    ? 'bg-emerald-500/80'
                    : 'bg-[#1E293B] border border-slate-600'
                }`}
              />
              <span className="text-[10px] font-mono text-slate-500">[{idx}]</span>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
        <div className="rounded-xl border border-[#1E293B] bg-[#131A26] py-2">
          <div className="text-slate-500 text-[10px]">COMPARISONS</div>
          <div className="text-cyan-400 font-bold">{current.comparisons}</div>
        </div>
        <div className="rounded-xl border border-[#1E293B] bg-[#131A26] py-2">
          <div className="text-slate-500 text-[10px]">SWAPS</div>
          <div className="text-amber-400 font-bold">{current.swaps}</div>
        </div>
        <div className="rounded-xl border border-[#1E293B] bg-[#131A26] py-2">
          <div className="text-slate-500 text-[10px]">STEP</div>
          <div className="text-white font-bold">
            {Math.min(step + 1, trace.length)}/{trace.length}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2">
        <button
          onClick={() => setStep((s) => Math.min(s + 1, trace.length - 1))}
          disabled={step >= trace.length - 1}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-bold disabled:opacity-40"
        >
          <Play className="w-3.5 h-3.5" /> Next Step
        </button>
        <button
          onClick={() => setStep(0)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#131A26] border border-[#1E293B] text-slate-400 text-xs font-bold"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
        <span className="text-xs font-mono text-slate-400 truncate">
          {current.msg}
        </span>
      </div>
    </div>
  )
}