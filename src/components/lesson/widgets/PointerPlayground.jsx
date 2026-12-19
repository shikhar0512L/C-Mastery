import { useState } from 'react'
import { Crosshair } from 'lucide-react'

export default function PointerPlayground() {
  const [value, setValue] = useState(42)
  const [derefAssign, setDerefAssign] = useState(99)
  const [baseAddr] = useState('0x7ffe10')

  return (
    <div className="rounded-2xl border border-[#1E293B] bg-[#0F1520] p-5 space-y-4">
      <div className="text-xs font-mono uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
        <Crosshair className="w-4 h-4" /> Pointer Playground
      </div>

      <pre className="rounded-xl border border-[#1E293B] bg-[#0B0F17] p-3 text-xs font-mono text-cyan-300">
{`int x = ${value};
int *p = &x;      // p stores address ${baseAddr}
*p = ${derefAssign};       // modifies x through pointer`}
      </pre>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-6 py-4">
        {/* x block */}
        <div className="rounded-xl border border-cyan-500/40 bg-[#131A26] p-4 text-center min-w-[140px]">
          <div className="text-xs text-slate-400 font-mono">x (int)</div>
          <div className="text-2xl font-extrabold text-white mt-1">{value}</div>
          <div className="text-[10px] font-mono text-slate-500 mt-1">
            addr: {baseAddr}
          </div>
        </div>

        {/* Arrow */}
        <div className="text-cyan-400 font-mono text-xs flex flex-col items-center">
          <span>p points to x</span>
          <span className="text-lg">─────▶</span>
        </div>

        {/* p block */}
        <div className="rounded-xl border border-blue-500/40 bg-[#131A26] p-4 text-center min-w-[140px]">
          <div className="text-xs text-slate-400 font-mono">p (int *)</div>
          <div className="text-sm font-bold text-sky-400 mt-2">{baseAddr}</div>
          <div className="text-[10px] font-mono text-slate-500 mt-1">
            deref (*p) = {value}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="text-xs text-slate-400 space-y-1 block">
          <span>Change x via p (*p = newValue):</span>
          <input
            type="number"
            value={derefAssign}
            onChange={(e) => {
              const n = Number(e.target.value)
              setDerefAssign(n)
              setValue(n)
            }}
            className="w-full mt-1 px-3 py-2 rounded-lg bg-[#131A26] border border-[#1E293B] text-cyan-300 font-mono text-sm focus:outline-none focus:border-cyan-500"
          />
        </label>

        <label className="text-xs text-slate-400 space-y-1 block">
          <span>Direct x value:</span>
          <input
            type="number"
            value={value}
            onChange={(e) => setValue(Number(e.target.value))}
            className="w-full mt-1 px-3 py-2 rounded-lg bg-[#131A26] border border-[#1E293B] text-cyan-300 font-mono text-sm focus:outline-none focus:border-cyan-500"
          />
        </label>
      </div>
    </div>
  )
}