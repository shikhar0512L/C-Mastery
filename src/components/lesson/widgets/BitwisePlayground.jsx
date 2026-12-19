import { useState } from 'react'
import { Binary } from 'lucide-react'

const OPS = [
  { id: 'AND', sym: '&' },
  { id: 'OR', sym: '|' },
  { id: 'XOR', sym: '^' },
  { id: 'SHL', sym: '<< 1' },
  { id: 'SHR', sym: '>> 1' },
  { id: 'NOT', sym: '~a' },
]

function toBits(n) {
  return (n & 255).toString(2).padStart(8, '0').split('').map(Number)
}

export default function BitwisePlayground() {
  const [a, setA] = useState(13)
  const [b, setB] = useState(7)
  const [op, setOp] = useState('AND')

  let res = 0
  if (op === 'AND') res = a & b
  else if (op === 'OR') res = a | b
  else if (op === 'XOR') res = a ^ b
  else if (op === 'SHL') res = (a << 1) & 255
  else if (op === 'SHR') res = a >> 1
  else if (op === 'NOT') res = ~a & 255

  const bitsA = toBits(a)
  const bitsB = toBits(b)
  const bitsR = toBits(res)

  return (
    <div className="rounded-2xl border border-[#1E293B] bg-[#0F1520] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs font-mono uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
          <Binary className="w-4 h-4" /> Bitwise Operations Playground (8-bit)
        </div>
        <div className="flex flex-wrap gap-1">
          {OPS.map((o) => (
            <button
              key={o.id}
              onClick={() => setOp(o.id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition ${
                op === o.id
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'bg-[#131A26] text-slate-400 border border-[#1E293B]'
              }`}
            >
              {o.sym}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
        <label className="rounded-xl border border-[#1E293B] bg-[#131A26] p-3 block">
          <span className="text-slate-400">a ({a} / 0x{a.toString(16).toUpperCase()})</span>
          <input
            type="range"
            min={0}
            max={255}
            value={a}
            onChange={(e) => setA(Number(e.target.value))}
            className="w-full mt-2 accent-cyan-400"
          />
        </label>
        <label className="rounded-xl border border-[#1E293B] bg-[#131A26] p-3 block">
          <span className="text-slate-400">b ({b} / 0x{b.toString(16).toUpperCase()})</span>
          <input
            type="range"
            min={0}
            max={255}
            value={b}
            disabled={op === 'SHL' || op === 'SHR' || op === 'NOT'}
            onChange={(e) => setB(Number(e.target.value))}
            className="w-full mt-2 accent-blue-400 disabled:opacity-40"
          />
        </label>
      </div>

      <div className="rounded-xl border border-[#1E293B] bg-[#0B0F17] p-4 space-y-3 font-mono text-xs">
        {[
          { label: 'a', bits: bitsA, val: a, color: 'text-cyan-400' },
          { label: 'b', bits: bitsB, val: b, color: 'text-blue-400' },
          { label: 'result', bits: bitsR, val: res, color: 'text-emerald-400' },
        ].map((row) => (
          <div key={row.label} className="flex items-center gap-3">
            <span className="w-14 text-slate-500">{row.label}</span>
            <div className="flex gap-1">
              {row.bits.map((bit, i) => (
                <span
                  key={i}
                  className={`w-7 h-8 rounded-md border flex items-center justify-center font-bold ${
                    bit
                      ? 'border-cyan-400/60 bg-cyan-500/20 text-cyan-300'
                      : 'border-[#1E293B] bg-[#131A26] text-slate-600'
                  }`}
                >
                  {bit}
                </span>
              ))}
            </div>
            <span className={`ml-auto font-bold ${row.color}`}>{row.val}</span>
          </div>
        ))}
      </div>
    </div>
  )
}