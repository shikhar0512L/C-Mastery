import { useState } from 'react'
import { Cpu, HardDrive, ArrowRight } from 'lucide-react'

const MODES = {
  stack: {
    label: 'Stack Variable (int x = 10)',
    code: 'int x = 10; // allocated on Stack',
    stack: [
      { name: 'x', type: 'int', addr: '0x7ffe01', value: '10' },
    ],
    heap: [],
    note: 'Local variables live on the Stack. Memory is automatically freed when function returns.',
  },
  heap: {
    label: 'Heap Allocation (malloc)',
    code: 'int *p = (int*)malloc(sizeof(int));\n*p = 42;',
    stack: [
      { name: 'p', type: 'int *', addr: '0x7ffe08', value: '0x1002a0', isPointer: true, pointsTo: '0x1002a0' },
    ],
    heap: [
      { name: '*p', type: 'int', addr: '0x1002a0', value: '42', highlight: true },
    ],
    note: 'malloc() allocates on the Heap. You must call free(p) to avoid a memory leak.',
  },
  array: {
    label: 'Array on Stack (int arr[3])',
    code: 'int arr[3] = {10, 20, 30};',
    stack: [
      { name: 'arr[0]', type: 'int', addr: '0x7ffdf0', value: '10' },
      { name: 'arr[1]', type: 'int', addr: '0x7ffdf4', value: '20' },
      { name: 'arr[2]', type: 'int', addr: '0x7ffdf8', value: '30' },
    ],
    heap: [],
    note: 'Contiguous memory: each int is 4 bytes apart (0x7ffdf0 -> 0x7ffdf4 -> 0x7ffdf8).',
  },
}

export default function MemoryVisualizer() {
  const [mode, setMode] = useState('stack')
  const current = MODES[mode]

  return (
    <div className="rounded-2xl border border-[#1E293B] bg-[#0F1520] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs font-mono uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
          <Cpu className="w-4 h-4" /> Memory Visualizer — Stack vs Heap
        </div>
        <div className="flex gap-1.5">
          {Object.entries(MODES).map(([key, m]) => (
            <button
              key={key}
              onClick={() => setMode(key)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                mode === key
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'bg-[#131A26] text-slate-400 border border-[#1E293B] hover:text-white'
              }`}
            >
              {key.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <pre className="rounded-xl border border-[#1E293B] bg-[#0B0F17] p-3 text-xs font-mono text-cyan-300 overflow-x-auto">
        {current.code}
      </pre>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Stack */}
        <div className="rounded-xl border border-blue-500/25 bg-blue-950/15 p-3">
          <div className="text-xs font-bold text-blue-400 mb-2">
            STACK (Fast, LIFO)
          </div>
          <div className="space-y-2">
            {current.stack.map((cell) => (
              <div
                key={cell.addr}
                className="flex items-center justify-between rounded-lg border border-[#1E293B] bg-[#131A26] px-3 py-2 text-xs font-mono"
              >
                <div>
                  <span className="text-white font-bold">{cell.name}</span>
                  <span className="text-slate-500 ml-1.5">({cell.type})</span>
                  <div className="text-[10px] text-slate-500">addr: {cell.addr}</div>
                </div>
                <div className="text-cyan-400 font-bold">{cell.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Heap */}
        <div className="rounded-xl border border-amber-500/25 bg-amber-950/15 p-3">
          <div className="text-xs font-bold text-amber-400 mb-2 flex items-center gap-1">
            <HardDrive className="w-3.5 h-3.5" /> HEAP (Dynamic: malloc/calloc)
          </div>
          {current.heap.length === 0 ? (
            <div className="text-xs text-slate-500 italic py-4">
              Nothing allocated on Heap in this example.
            </div>
          ) : (
            <div className="space-y-2">
              {current.heap.map((cell) => (
                <div
                  key={cell.addr}
                  className="flex items-center justify-between rounded-lg border border-amber-500/40 bg-[#131A26] px-3 py-2 text-xs font-mono"
                >
                  <div>
                    <span className="text-white font-bold">{cell.name}</span>
                    <span className="text-slate-500 ml-1.5">({cell.type})</span>
                    <div className="text-[10px] text-slate-500">addr: {cell.addr}</div>
                  </div>
                  <div className="text-amber-400 font-bold">{cell.value}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-400 bg-[#131A26] border border-[#1E293B] rounded-xl px-3 py-2">
        <span>{current.note}</span>
        {current.heap.length > 0 && (
          <span className="inline-flex items-center gap-1 text-amber-400 font-mono shrink-0 ml-2">
            p <ArrowRight className="w-3 h-3" /> 0x1002a0
          </span>
        )}
      </div>
    </div>
  )
}