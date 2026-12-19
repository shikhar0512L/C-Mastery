import { useState } from 'react'
import { Grid3x3 } from 'lucide-react'

const MATRIX = [
  [10, 20, 30],
  [40, 50, 60],
]
const ROWS = 2
const COLS = 3
const BASE_ADDR = 0x1000

export default function Matrix2DWidget() {
  const [selected, setSelected] = useState({ r: 0, c: 1 })

  const linear = selected.r * COLS + selected.c
  const addr = '0x' + (BASE_ADDR + linear * 4).toString(16).toUpperCase()
  const val = MATRIX[selected.r][selected.c]

  return (
    <div className="rounded-2xl border border-[#1E293B] bg-[#0F1520] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs font-mono uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
          <Grid3x3 className="w-4 h-4" /> 2D Array Memory Layout (Row-Major)
        </div>
        <span className="text-xs font-mono text-slate-400">
          int m[2][3] = {'{{10,20,30},{40,50,60}}'}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* 2D Grid */}
        <div className="space-y-2">
          <div className="text-[11px] font-mono text-slate-500">
            Logical View (m[row][col])
          </div>
          <div className="grid grid-cols-3 gap-2">
            {MATRIX.map((row, r) =>
              row.map((cell, c) => {
                const isSel = selected.r === r && selected.c === c
                return (
                  <button
                    key={`${r}-${c}`}
                    onClick={() => setSelected({ r, c })}
                    className={`rounded-xl border p-3 text-center transition ${
                      isSel
                        ? 'border-cyan-400 bg-cyan-500/15 shadow-lg shadow-cyan-500/10'
                        : 'border-[#1E293B] bg-[#131A26] hover:border-cyan-500/40'
                    }`}
                  >
                    <div className="text-[10px] font-mono text-slate-500">
                      [{r}][{c}]
                    </div>
                    <div className="text-lg font-bold text-white">{cell}</div>
                  </button>
                )
              })
            )}
          </div>
        </div>

        {/* Linear Memory Strip */}
        <div className="space-y-2">
          <div className="text-[11px] font-mono text-slate-500">
            Physical RAM (Contiguous Row-Major)
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {MATRIX.flat().map((v, idx) => {
              const isSel = idx === linear
              const a = '0x' + (BASE_ADDR + idx * 4).toString(16).toUpperCase()
              return (
                <button
                  key={idx}
                  onClick={() =>
                    setSelected({
                      r: Math.floor(idx / COLS),
                      c: idx % COLS,
                    })
                  }
                  className={`shrink-0 rounded-lg border px-3 py-2 text-center font-mono text-xs transition ${
                    isSel
                      ? 'border-cyan-400 bg-cyan-500/15 text-white'
                      : 'border-[#1E293B] bg-[#131A26] text-slate-300'
                  }`}
                >
                  <div className="text-[9px] text-slate-500">offset {idx * 4}B</div>
                  <div className="font-bold text-cyan-400 my-0.5">{v}</div>
                  <div className="text-[9px] text-slate-500">{a}</div>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-cyan-500/25 bg-[#131A26] px-4 py-3 text-xs font-mono text-slate-300 space-y-1">
        <div>
          Selected: <span className="text-cyan-400 font-bold">m[{selected.r}][{selected.c}]</span> ={' '}
          <span className="text-white font-bold">{val}</span>
        </div>
        <div className="text-slate-400">
          Address = base + (row × cols + col) × sizeof(int) = 0x1000 + (
          {selected.r}×3 + {selected.c})×4 ={' '}
          <span className="text-cyan-400 font-bold">{addr}</span>
        </div>
      </div>
    </div>
  )
}