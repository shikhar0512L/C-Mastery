import { X, Keyboard } from 'lucide-react'

const SHORTCUTS = [
  { keys: ['Ctrl', 'K'], desc: 'Open Global Search (Cmd+K on Mac)' },
  { keys: ['?'], desc: 'Toggle Keyboard Shortcuts' },
  { keys: ['Esc'], desc: 'Close modals / panels' },
]

export default function ShortcutsModal({ open, onClose }) {
  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl border border-[#1E293B] bg-[#131A26] p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-white font-bold">
            <Keyboard className="w-5 h-5 text-cyan-400" /> Keyboard Shortcuts
          </div>
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-white"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3">
          {SHORTCUTS.map((s) => (
            <div
              key={s.desc}
              className="flex items-center justify-between text-xs"
            >
              <span className="text-slate-300">{s.desc}</span>
              <div className="flex gap-1">
                {s.keys.map((k) => (
                  <kbd
                    key={k}
                    className="px-2 py-0.5 rounded bg-[#0B0F17] border border-[#1E293B] text-cyan-400 font-mono text-[11px]"
                  >
                    {k}
                  </kbd>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}