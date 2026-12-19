import { useState } from 'react'
import {
  Cpu,
  Crosshair,
  Grid3x3,
  Repeat,
  Layers,
  ArrowUpDown,
  Binary,
  Database,
  Type,
  Boxes,
  Search,
  Sparkles,
} from 'lucide-react'

import MemoryVisualizer from '../components/lesson/widgets/MemoryVisualizer'
import PointerPlayground from '../components/lesson/widgets/PointerPlayground'
import ArrayIndexWidget from '../components/lesson/widgets/ArrayIndexWidget'
import LoopTraceWidget from '../components/lesson/widgets/LoopTraceWidget'
import Matrix2DWidget from '../components/lesson/widgets/Matrix2DWidget'
import RecursionStackLab from '../components/lesson/widgets/RecursionStackLab'
import SortingVisualizer from '../components/lesson/widgets/SortingVisualizer'
import BitwisePlayground from '../components/lesson/widgets/BitwisePlayground'
import TypesAndLimitsLab from '../components/lesson/widgets/TypesAndLimitsLab'
import StringMemoryLab from '../components/lesson/widgets/StringMemoryLab'
import StructPaddingLab from '../components/lesson/widgets/StructPaddingLab'

const LABS = [
  {
    id: 'memory',
    title: 'Stack vs Heap Memory',
    category: 'Memory & Pointers',
    tags: ['stack', 'heap', 'malloc', 'memory'],
    icon: Cpu,
    Component: MemoryVisualizer,
  },
  {
    id: 'pointer',
    title: 'Pointer Address & Dereference',
    category: 'Memory & Pointers',
    tags: ['pointer', 'address', 'deref'],
    icon: Crosshair,
    Component: PointerPlayground,
  },
  {
    id: 'array',
    title: '1D Array Index & Address',
    category: 'Memory & Pointers',
    tags: ['array', 'bounds', 'offset'],
    icon: Grid3x3,
    Component: ArrayIndexWidget,
  },
  {
    id: 'matrix',
    title: '2D Array Row-Major Layout',
    category: 'Memory & Pointers',
    tags: ['2d array', 'matrix', 'row-major'],
    icon: Grid3x3,
    Component: Matrix2DWidget,
  },
  {
    id: 'struct',
    title: 'Struct Padding & Unions',
    category: 'Memory & Pointers',
    tags: ['struct', 'union', 'alignment', 'padding'],
    icon: Boxes,
    Component: StructPaddingLab,
  },
  {
    id: 'loop',
    title: 'For-Loop Execution Trace',
    category: 'Control Flow & Algorithms',
    tags: ['loop', 'for', 'trace'],
    icon: Repeat,
    Component: LoopTraceWidget,
  },
  {
    id: 'recursion',
    title: 'Recursion Call Stack',
    category: 'Control Flow & Algorithms',
    tags: ['recursion', 'factorial', 'stack frame'],
    icon: Layers,
    Component: RecursionStackLab,
  },
  {
    id: 'sorting',
    title: 'Bubble / Selection / Insertion Sort',
    category: 'Control Flow & Algorithms',
    tags: ['sorting', 'bubble', 'selection', 'insertion'],
    icon: ArrowUpDown,
    Component: SortingVisualizer,
  },
  {
    id: 'bitwise',
    title: 'Bitwise Operations (8-bit)',
    category: 'Bits, Types & Strings',
    tags: ['bitwise', 'and', 'or', 'xor', 'shift'],
    icon: Binary,
    Component: BitwisePlayground,
  },
  {
    id: 'types',
    title: 'Data Types, Sizes & Limits',
    category: 'Bits, Types & Strings',
    tags: ['int', 'char', 'sizeof', 'overflow'],
    icon: Database,
    Component: TypesAndLimitsLab,
  },
  {
    id: 'string',
    title: 'String & Null Terminator',
    category: 'Bits, Types & Strings',
    tags: ['string', 'char array', 'strlen', 'ascii'],
    icon: Type,
    Component: StringMemoryLab,
  },
]

const CATEGORIES = [
  'All',
  'Memory & Pointers',
  'Control Flow & Algorithms',
  'Bits, Types & Strings',
]

export default function VisualLab() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')

  const filtered = LABS.filter((lab) => {
    const matchCat = category === 'All' || lab.category === category
    const q = query.trim().toLowerCase()
    const matchQuery =
      !q ||
      lab.title.toLowerCase().includes(q) ||
      lab.tags.some((t) => t.includes(q))
    return matchCat && matchQuery
  })

  return (
    <div className="max-w-5xl mx-auto px-6 py-10 space-y-8">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl border border-cyan-500/25 bg-gradient-to-r from-cyan-950/25 via-[#131A26] to-[#131A26] p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-widest uppercase text-cyan-400 mb-2">
              <Sparkles className="w-3.5 h-3.5" /> Interactive Sandbox
            </div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">
              C Visual Lab
            </h1>
            <p className="text-sm text-slate-400 mt-2 max-w-xl">
              11 interactive simulators for memory, pointers, recursion, sorting, bitwise ops, types, strings and struct padding.
            </p>
          </div>
          <div className="text-right shrink-0">
            <span className="text-xs font-mono px-3 py-1.5 rounded-full bg-[#0B0F17] border border-[#1E293B] text-cyan-400 font-bold">
              {LABS.length} Labs Live
            </span>
          </div>
        </div>
      </div>

      {/* Controls: Search + Category Tabs */}
      <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${
                category === cat
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'bg-[#131A26] text-slate-400 border border-[#1E293B] hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-64">
          <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search labs (pointer, sort...)"
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#131A26] border border-[#1E293B] text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50"
          />
        </div>
      </div>

      {/* Active Lab List */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#1E293B] p-12 text-center text-slate-500 text-sm">
          No labs match your search.
        </div>
      ) : (
        <div className="space-y-6">
          {filtered.map((lab) => {
            const Icon = lab.icon
            const Comp = lab.Component
            return (
              <div key={lab.id} className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-400">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-white">{lab.title}</h2>
                  </div>
                  <span className="ml-auto text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#131A26] border border-[#1E293B] text-slate-400">
                    {lab.category}
                  </span>
                </div>
                <Comp />
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}