import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, BookOpen, X, ArrowRight } from 'lucide-react'
import { modules } from '../data/modules'

export default function SearchModal({ open, onClose }) {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')

  useEffect(() => {
    if (!open) setQuery('')
  }, [open])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    const items = []

    modules.forEach((mod) => {
      if (
        !q ||
        mod.title.toLowerCase().includes(q) ||
        mod.description.toLowerCase().includes(q)
      ) {
        items.push({
          type: 'module',
          title: mod.title,
          subtitle: mod.tag,
          to: `/module/${mod.id}`,
        })
      }

      mod.lessons.forEach((lesson) => {
        if (!q || lesson.title.toLowerCase().includes(q)) {
          items.push({
            type: 'lesson',
            title: lesson.title,
            subtitle: mod.title,
            to: `/lesson/${mod.id}/${lesson.id}`,
          })
        }
      })
    })

    return items.slice(0, 12)
  }, [query])

  if (!open) return null

  function go(to) {
    onClose()
    navigate(to)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 backdrop-blur-sm pt-20 px-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-2xl border border-cyan-500/25 bg-[#131A26] shadow-2xl overflow-hidden"
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-[#1E293B]">
          <Search className="w-4 h-4 text-cyan-400 shrink-0" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search modules and lessons..."
            className="flex-1 bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
          />
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-white"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {results.length === 0 ? (
            <div className="p-6 text-center text-xs text-slate-500">
              No results for "{query}"
            </div>
          ) : (
            results.map((r, idx) => (
              <button
                key={idx}
                onClick={() => go(r.to)}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-[#0B0F17] text-left transition group"
              >
                <div className="flex items-center gap-3">
                  <BookOpen className="w-4 h-4 text-cyan-400 shrink-0" />
                  <div>
                    <div className="text-sm font-semibold text-white">
                      {r.title}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {r.subtitle}
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-cyan-400" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  )
}