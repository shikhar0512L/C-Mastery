import { useState } from 'react'
import { Boxes } from 'lucide-react'

const LAYOUTS = {
  padded: {
    label: 'struct { char a; int b; char c; }',
    bytes: [
      { off: 0, name: 'a', type: 'char', used: true },
      { off: 1, name: 'padding', type: 'pad', used: false },
      { off: 2, name: 'padding', type: 'pad', used: false },
      { off: 3, name: 'padding', type: 'pad', used: false },
      { off: 4, name: 'b[0]', type: 'int', used: true },
      { off: 5, name: 'b[1]', type: 'int', used: true },
      { off: 6, name: 'b[2]', type: 'int', used: true },
      { off: 7, name: 'b[3]', type: 'int', used: true },
      { off: 8, name: 'c', type: 'char', used: true },
      { off: 9, name: 'padding', type: 'pad', used: false },
      { off: 10, name: 'padding', type: 'pad', used: false },
      { off: 11, name: 'padding', type: 'pad', used: false },
    ],
    total: 12,
    note: 'int b must be 4-byte aligned → compiler inserts 3 padding bytes after char a, and 3 tail padding bytes to align struct to 4 bytes.',
  },
  reordered: {
    label: 'struct { int b; char a; char c; }',
    bytes: [
      { off: 0, name: 'b[0]', type: 'int', used: true },
      { off: 1, name: 'b[1]', type: 'int', used: true },
      { off: 2, name: 'b[2]', type: 'int', used: true },
      { off: 3, name: 'b[3]', type: 'int', used: true },
      { off: 4, name: 'a', type: 'char', used: true },
      { off: 5, name: 'c', type: 'char', used: true },
      { off: 6, name: 'padding', type: 'pad', used: false },
      { off: 7, name: 'padding', type: 'pad', used: false },
    ],
    total: 8,
    note: 'Reordering members largest-to-smallest reduces sizeof from 12 → 8 bytes!',
  },
  union: {
    label: 'union { int i; char c[4]; }',
    bytes: [
      { off: 0, name: 'i & c[0]', type: 'shared', used: true },
      { off: 1, name: 'i & c[1]', type: 'shared', used: true },
      { off: 2, name: 'i & c[2]', type: 'shared', used: true },
      { off: 3, name: 'i & c[3]', type: 'shared', used: true },
    ],
    total: 4,
    note: 'Union members overlap at offset 0. Size = largest member size (4 bytes).',
  },
}

export default function StructPaddingLab() {
  const [mode, setMode] = useState('padded')
  const current = LAYOUTS[mode]

  return (
    <div className="rounded-2xl border border-[#1E293B] bg-[#0F1520] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs font-mono uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
          <Boxes className="w-4 h-4" /> Struct Padding & Union Memory Layout
        </div>
        <div className="flex gap-1.5">
          {Object.entries(LAYOUTS).map(([key, l]) => (
            <button
              key={key}
              onClick={() => setMode(key)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold capitalize transition ${
                mode === key
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'bg-[#131A26] text-slate-400 border border-[#1E293B]'
              }`}
            >
              {key}
            </button>
          ))}
        </div>
      </div>

      <pre className="rounded-xl border border-[#1E293B] bg-[#0B0F17] p-3 text-xs font-mono text-cyan-300">
        {current.label}
      </pre>

      <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
        {current.bytes.map((b) => (
          <div
            key={b.off}
            className={`rounded-xl border p-2 text-center font-mono text-xs ${
              !b.used
                ? 'border-amber-500/30 bg-amber-950/20 text-amber-400/80'
                : b.type === 'shared'
                ? 'border-violet-500/40 bg-violet-950/25 text-violet-300'
                : 'border-cyan-500/30 bg-[#131A26] text-cyan-300'
            }`}
          >
            <div className="text-[10px] text-slate-500">+{b.off}B</div>
            <div className="font-bold truncate">{b.name}</div>
            <div className="text-[9px] text-slate-500">{b.type}</div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <span className="text-cyan-400 font-bold">
          sizeof = {current.total} bytes
        </span>
        <span className="text-slate-400 max-w-xl">{current.note}</span>
      </div>
    </div>
  )
}