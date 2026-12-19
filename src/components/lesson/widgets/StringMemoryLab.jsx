import { useState } from 'react'
import { Type } from 'lucide-react'

export default function StringMemoryLab() {
  const [text, setText] = useState('CODE')
  const chars = text.split('')
  const cells = [
    ...chars.map((ch) => ({ ch, ascii: ch.charCodeAt(0) })),
    { ch: '\\0', ascii: 0, isNull: true },
  ]

  return (
    <div className="rounded-2xl border border-[#1E293B] bg-[#0F1520] p-5 space-y-4">
      <div className="text-xs font-mono uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
        <Type className="w-4 h-4" /> String Memory & Null Terminator Visualizer
      </div>

      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <label className="text-xs text-slate-400 flex items-center gap-2">
          char s[] =
          <input
            type="text"
            value={text}
            maxLength={10}
            onChange={(e) => setText(e.target.value)}
            className="px-3 py-1.5 rounded-lg bg-[#131A26] border border-[#1E293B] text-cyan-300 font-mono text-sm focus:outline-none focus:border-cyan-500"
          />
        </label>

        <div className="flex gap-2 text-xs font-mono">
          <span className="px-2.5 py-1 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-300">
            strlen = {text.length}
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-blue-500/15 border border-blue-500/30 text-blue-300">
            sizeof = {text.length + 1} (includes \0)
          </span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {cells.map((cell, i) => (
          <div
            key={i}
            className={`rounded-xl border p-3 text-center min-w-[72px] font-mono ${
              cell.isNull
                ? 'border-rose-500/40 bg-rose-950/25'
                : 'border-cyan-500/30 bg-[#131A26]'
            }`}
          >
            <div className="text-[10px] text-slate-500">[{i}]</div>
            <div
              className={`text-lg font-extrabold my-1 ${
                cell.isNull ? 'text-rose-400' : 'text-white'
              }`}
            >
              {cell.isNull ? '\\0' : cell.ch === ' ' ? '␣' : cell.ch}
            </div>
            <div className="text-[10px] text-slate-400">ASCII {cell.ascii}</div>
          </div>
        ))}
      </div>
    </div>
  )
}