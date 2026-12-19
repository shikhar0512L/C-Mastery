import { useState } from 'react'
import { Grid3x3, AlertTriangle } from 'lucide-react'

const ARRAY = [12, 25, 37, 48, 59]
const BASE_ADDR = 0x1000

export default function ArrayIndexWidget() {
  const [index, setIndex] = useState(0)
  const outOfBounds = index < 0 || index >= ARRAY.length

  return (
    <div className="rounded-2xl border border-[#1E293B] bg-[#0F1520] p-5 space-y-4">
      <div className="flex items-center justify-between">
        <div className="text-xs font-mono uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
          <Grid3x3 className="w-4 h-4" /> Array Index & Address Visualizer
        </div>
        <span className="text-xs font-mono text-slate-400">
          int arr[5] = {'{12, 25, 37, 48, 59}'}
        </span>
      </div>

      {/* Array Cells */}
      <div className="grid grid-cols-5 gap-2">
        {ARRAY.map((val, i) => {
          const selected = index === i
          const addr = '0x' + (BASE_ADDR + i * 4).toString(16).toUpperCase()
          return (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`rounded-xl border p-3 text-center transition ${
                selected
                  ? 'border-cyan-400 bg-cyan-500/15 shadow-lg shadow-cyan-500/10'
                  : 'border-[#1E293B] bg-[#131A26] hover:border-cyan-500/40'
              }`}
            >
              <div className="text-[10px] font-mono text-slate-500">[{i}]</div>
              <div className="text-lg font-bold text-white my-1">{val}</div>
              <div className="text-[9px] font-mono text-cyan-400/80">{addr}</div>
            </button>
          )
        })}
      </div>

      {/* Slider / Input */}
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <label className="text-xs text-slate-400 flex items-center gap-2 w-full">
          Index:
          <input
            type="number"
            value={index}
            onChange={(e) => setIndex(Number(e.target.value))}
            className="w-24 px-3 py-1.5 rounded-lg bg-[#131A26] border border-[#1E293B] text-cyan-300 font-mono text-sm"
          />
        </label>

        <div className="text-xs font-mono w-full text-right">
          Address formula:{' '}
          <span className="text-cyan-400">
            base + (index × 4 bytes)
          </span>
        </div>
      </div>

      {/* Result / Bounds check */}
      {outOfBounds ? (
        <div className="flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-950/30 px-4 py-3 text-xs text-rose-300 font-mono">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          arr[{index}] is OUT OF BOUNDS! Valid indices: 0 to {ARRAY.length - 1}. Accessing this causes Undefined Behavior in C.
        </div>
      ) : (
        <div className="rounded-xl border border-cyan-500/25 bg-[#131A26] px-4 py-3 text-xs font-mono text-slate-300">
          arr[{index}] = <span className="text-cyan-400 font-bold">{ARRAY[index]}</span> · Address ={' '}
          <span className="text-cyan-400">
            0x{(BASE_ADDR + index * 4).toString(16).toUpperCase()}
          </span>{' '}
          · Offset = {index * 4} bytes
        </div>
      )}
    </div>
  )
}