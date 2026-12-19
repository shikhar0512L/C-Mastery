import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Bot,
  Send,
  X,
  Trash2,
  Download,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react'
import { searchKnowledge } from '../../lib/assistantSearch'
import { QUICK_QUESTIONS } from '../../data/assistant/knowledge'
import { exportChatAsText } from '../../lib/chatExport'

const WELCOME = {
  role: 'assistant',
  text: 'Hi! I am your CMastery C Assistant ⚡ Ask me anything about pointers, memory, strings, structs, loops, or common C bugs.',
}

export default function AssistantPanel({ open, onClose }) {
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([WELCOME])
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, open])

  function handleAsk(text) {
    const q = (text ?? input).trim()
    if (!q) return

    const userMsg = { role: 'user', text: q }
    const matches = searchKnowledge(q)

    let replies = []
    if (matches.length === 0) {
      replies = [
        {
          role: 'assistant',
          text:
            'I could not find an exact match in my C knowledge base yet. Try asking about: pointers, malloc/calloc, arrays, strings, struct padding, recursion, bitwise operators, file modes, or segmentation fault.',
        },
      ]
    } else {
      replies = matches.slice(0, 2).map((item) => ({
        role: 'assistant',
        title: item.question,
        text: item.answer,
        code: item.code,
        lessonLink: item.lessonLink,
      }))
    }

    setMessages((prev) => [...prev, userMsg, ...replies])
    setInput('')
  }

  function handleClear() {
    setMessages([WELCOME])
  }

  if (!open) return null

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-[420px] bg-[#0F1520] border-l border-[#1E293B] shadow-2xl flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-[#1E293B] bg-[#131A26]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Bot className="w-4 h-4" />
          </div>
          <div>
            <div className="text-sm font-bold text-white flex items-center gap-1.5">
              C Assistant <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            </div>
            <div className="text-[11px] text-slate-400">
              Instant C knowledge base
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => exportChatAsText(messages)}
            title="Export chat"
            className="p-2 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-[#0B0F17] transition"
          >
            <Download className="w-4 h-4" />
          </button>
          <button
            onClick={handleClear}
            title="Clear chat"
            className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-[#0B0F17] transition"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          <button
            onClick={onClose}
            title="Close"
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-[#0B0F17] transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`rounded-xl border p-3.5 text-xs leading-relaxed ${
              m.role === 'user'
                ? 'ml-8 border-cyan-500/30 bg-cyan-950/20 text-cyan-100'
                : 'mr-2 border-[#1E293B] bg-[#131A26] text-slate-300'
            }`}
          >
            {m.title && (
              <div className="font-bold text-white text-sm mb-1.5">
                {m.title}
              </div>
            )}
            <div className="whitespace-pre-wrap">{m.text}</div>

            {m.code && (
              <pre className="mt-2.5 rounded-lg border border-[#1E293B] bg-[#0B0F17] p-3 text-[11px] font-mono text-cyan-300 overflow-x-auto">
                <code>{m.code}</code>
              </pre>
            )}

            {m.lessonLink && (
              <Link
                to={`/lesson/${m.lessonLink.moduleId}/${m.lessonLink.lessonId}`}
                onClick={onClose}
                className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-bold text-cyan-400 hover:text-cyan-300"
              >
                Open related lesson <ArrowUpRight className="w-3 h-3" />
              </Link>
            )}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Quick chips */}
      <div className="px-3 py-2 border-t border-[#1E293B] bg-[#0B0F17]/60">
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {QUICK_QUESTIONS.map((q) => (
            <button
              key={q}
              onClick={() => handleAsk(q)}
              className="shrink-0 px-2.5 py-1 rounded-full bg-[#131A26] border border-[#1E293B] hover:border-cyan-500/40 text-[11px] text-slate-300 hover:text-cyan-300 transition"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault()
          handleAsk()
        }}
        className="p-3 border-t border-[#1E293B] bg-[#131A26] flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a C question (pointer, malloc, struct...)"
          className="flex-1 px-3 py-2 rounded-xl bg-[#0B0F17] border border-[#1E293B] text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50"
        />
        <button
          type="submit"
          disabled={!input.trim()}
          className="p-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 disabled:opacity-40 transition"
          aria-label="Send"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  )
}