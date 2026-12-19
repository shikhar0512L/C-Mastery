import { Lightbulb, Info, AlertTriangle, Code2, ListOrdered } from 'lucide-react'
import MemoryVisualizer from './widgets/MemoryVisualizer'
import PointerPlayground from './widgets/PointerPlayground'
import ArrayIndexWidget from './widgets/ArrayIndexWidget'
import LoopTraceWidget from './widgets/LoopTraceWidget'
import Matrix2DWidget from './widgets/Matrix2DWidget'
import RecursionStackLab from './widgets/RecursionStackLab'
import SortingVisualizer from './widgets/SortingVisualizer'
import BitwisePlayground from './widgets/BitwisePlayground'
import TypesAndLimitsLab from './widgets/TypesAndLimitsLab'
import StringMemoryLab from './widgets/StringMemoryLab'
import StructPaddingLab from './widgets/StructPaddingLab'

const WIDGET_COMPONENTS = {
  memory: MemoryVisualizer,
  'memory-visualizer': MemoryVisualizer,
  pointer: PointerPlayground,
  'pointer-playground': PointerPlayground,
  'array-index': ArrayIndexWidget,
  'loop-trace': LoopTraceWidget,
  'matrix-2d': Matrix2DWidget,
  recursion: RecursionStackLab,
  sorting: SortingVisualizer,
  bitwise: BitwisePlayground,
  types: TypesAndLimitsLab,
  string: StringMemoryLab,
  structs: StructPaddingLab,
}

export default function SectionRenderer({ sections = [] }) {
  return (
    <div className="space-y-5">
      {sections.map((block, i) => {
        if (block.type === 'text') {
          return (
            <p key={i} className="text-slate-300 leading-relaxed text-[15px]">
              {block.content}
            </p>
          )
        }

        if (block.type === 'code') {
          return (
            <div
              key={i}
              className="rounded-xl border border-[#1E293B] bg-[#0B0F17] overflow-hidden"
            >
              <div className="px-4 py-2 border-b border-[#1E293B] bg-[#0F1520] text-xs font-mono text-slate-400 flex items-center gap-2">
                <Code2 className="w-3.5 h-3.5 text-cyan-400" />
                {block.title ||
                  (block.language === 'bash' ? 'terminal.sh' : 'example.c')}
              </div>
              <pre className="p-4 overflow-x-auto text-xs sm:text-sm text-cyan-300 font-mono leading-relaxed">
                <code>{block.content}</code>
              </pre>
            </div>
          )
        }

        // NEW: Line-by-line / Token-by-token code anatomy
        if (block.type === 'breakdown') {
          return (
            <div
              key={i}
              className="rounded-2xl border border-[#1E293B] bg-[#0F1520] overflow-hidden"
            >
              <div className="px-4 py-2.5 border-b border-[#1E293B] bg-[#131A26] text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                <Code2 className="w-3.5 h-3.5" />
                {block.title || 'Line-by-Line Breakdown'}
              </div>
              <div className="divide-y divide-[#1E293B]/70">
                {(block.items || []).map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-start"
                  >
                    <div className="md:col-span-5">
                      <pre className="rounded-lg bg-[#0B0F17] border border-[#1E293B] px-3 py-2 text-xs font-mono text-cyan-300 overflow-x-auto whitespace-pre-wrap">
                        <code>{item.code}</code>
                      </pre>
                    </div>
                    <div className="md:col-span-7 text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {item.explain}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        }

        // NEW: Dry run / execution steps
        if (block.type === 'steps') {
          return (
            <div
              key={i}
              className="rounded-2xl border border-cyan-500/25 bg-cyan-950/15 p-4 space-y-3"
            >
              <div className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                <ListOrdered className="w-4 h-4" />
                {block.title || 'Step-by-Step Dry Run'}
              </div>
              <ol className="space-y-2">
                {(block.items || []).map((step, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-xs sm:text-sm text-slate-200 leading-relaxed"
                  >
                    <span className="w-6 h-6 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 font-mono font-bold text-xs flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <span className="pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )
        }

        if (block.type === 'note') {
          return (
            <div
              key={i}
              className="flex gap-3 bg-blue-950/30 border border-blue-500/30 border-l-4 border-l-blue-400 p-4 rounded-r-xl"
            >
              <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
              <p className="text-blue-200/90 text-sm leading-relaxed">
                {block.content}
              </p>
            </div>
          )
        }

        if (block.type === 'tip') {
          return (
            <div
              key={i}
              className="flex gap-3 bg-emerald-950/30 border border-emerald-500/30 border-l-4 border-l-emerald-400 p-4 rounded-r-xl"
            >
              <Lightbulb className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <p className="text-emerald-200/90 text-sm leading-relaxed">
                {block.content}
              </p>
            </div>
          )
        }

        if (block.type === 'warning') {
          return (
            <div
              key={i}
              className="flex gap-3 bg-amber-950/30 border border-amber-500/30 border-l-4 border-l-amber-400 p-4 rounded-r-xl"
            >
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <p className="text-amber-200/90 text-sm leading-relaxed">
                {block.content}
              </p>
            </div>
          )
        }

        if (block.type === 'widget') {
          const Widget =
            WIDGET_COMPONENTS[block.widgetType] || WIDGET_COMPONENTS[block.widget]
          if (!Widget) return null
          return <Widget key={i} {...(block.props || {})} />
        }

        return null
      })}
    </div>
  )
}