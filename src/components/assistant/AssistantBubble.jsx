import { useState } from 'react'
import { Bot } from 'lucide-react'
import AssistantPanel from './AssistantPanel'

export default function AssistantBubble() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <AssistantPanel open={open} onClose={() => setOpen(false)} />

      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 text-slate-950 shadow-xl shadow-cyan-500/25 flex items-center justify-center hover:scale-105 transition"
          aria-label="Open C Assistant"
          title="Ask C Assistant"
        >
          <Bot className="w-6 h-6" />
        </button>
      )}
    </>
  )
}