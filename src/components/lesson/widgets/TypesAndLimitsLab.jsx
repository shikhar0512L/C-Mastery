import { useState } from 'react'
import { Database } from 'lucide-react'

const TYPES = [
  { name: 'char', bytes: 1, signed: [-128, 127], unsigned: [0, 255] },
  { name: 'short', bytes: 2, signed: [-32768, 32767], unsigned: [0, 65535] },
  { name: 'int', bytes: 4, signed: [-2147483648, 2147483647], unsigned: [0, 4294967295] },
  { name: 'long (64-bit)', bytes: 8, signed: ['-9.22e18', '9.22e18'], unsigned: ['0', '1.84e19'] },
  { name: 'float', bytes: 4, signed: ['±3.4e38', '~7 digits precision'], unsigned: null },
  { name: 'double', bytes: 8, signed: ['±1.7e308', '~15 digits precision'], unsigned: null },
  { name: 'void *', bytes: 8, signed: ['0x0', '0xFFFFFFFFFFFFFFFF'], unsigned: null },
]

export default function TypesAndLimitsLab() {
  const [selected, setSelected] = useState(TYPES[2])

  return (
    <div className="rounded-2xl border border-[#1E293B] bg-[#0F1520] p-5 space-y-4">
      <div className="text-xs font-mono uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
        <Database className="w-4 h-4" /> C Data Types, Sizes & Limits (LP64)
      </div>

      <div className="flex flex-wrap gap-2">
        {TYPES.map((t) => (
          <button
            key={t.name}
            onClick={() => setSelected(t)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition ${
              selected.name === t.name
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold'
                : 'bg-[#131A26] text-slate-400 border border-[#1E293B] hover:text-white'
            }`}
          >
            {t.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="rounded-xl border border-[#1E293B] bg-[#131A26] p-4">
          <div className="text-[10px] font-mono text-slate-500 uppercase">sizeof</div>
          <div className="text-2xl font-extrabold text-white mt-1">
            {selected.bytes} byte{selected.bytes > 1 ? 's' : ''}
          </div>
          <div className="text-xs font-mono text-cyan-400 mt-1">
            {selected.bytes * 8} bits
          </div>
        </div>

        <div className="rounded-xl border border-[#1E293B] bg-[#131A26] p-4">
          <div className="text-[10px] font-mono text-slate-500 uppercase">
            signed range
          </div>
          <div className="text-sm font-mono text-emerald-400 mt-2">
            {selected.signed[0]} <br /> to {selected.signed[1]}
          </div>
        </div>
      </div>

      {selected.unsigned && (
        <div className="rounded-xl border border-blue-500/25 bg-blue-950/15 p-4 text-xs font-mono">
          <div className="text-[10px] text-slate-400 uppercase">
            unsigned {selected.name} range
          </div>
          <div className="text-blue-300 mt-1">
            {selected.unsigned[0]} to {selected.unsigned[1]}
          </div>
        </div>
      )}

      <div className="rounded-xl border border-[#1E293B] bg-[#0B0F17] p-3 text-xs font-mono text-slate-300">
        <span className="text-amber-400">Overflow note:</span> Signed overflow is{' '}
        <span className="text-rose-400 font-bold">undefined behavior</span> in C. Unsigned
        integers wrap around modulo 2<sup>bits</sup>.
      </div>
    </div>
  )
}