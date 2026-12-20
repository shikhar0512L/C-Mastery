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
  Copy,
  Check,
  Cpu,
  Bug,
} from 'lucide-react'
import { searchKnowledge } from '../../lib/assistantSearch'
import { QUICK_QUESTIONS } from '../../data/assistant/knowledge'
import { exportChatAsText } from '../../lib/chatExport'

const WELCOME = {
  role: 'assistant',
  category: 'CMastery Assistant',
  text: 'Hi! I am your C Assistant ⚡ Ask any zero-to-hero C question OR paste a compiler/runtime error (e.g. expected \';\', segmentation fault, missing &) and I will give the exact fix with code.',
}

function CodeBlock({ code }) {
  const [copied, setCopied] = useState(false)

  function handleCopy() {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="relative mt-2.5 rounded-lg border border-[#1E293B] bg-[#0B0F17] overflow-hidden">
      <button
        onClick={handleCopy}
        className="absolute top-2 right-2 p-1.5 rounded-md bg-[#131A26] border border-[#1E293B] text-slate-400 hover:text-cyan-400 transition"
        title="Copy code"
      >
        {copied ? (
          <Check className="w-3.5 h-3.5 text-emerald-400" />
        ) : (
          <Copy className="w-3.5 h-3.5" />
        )}
      </button>
      <pre className="p-3 pr-10 text-[11px] font-mono text-cyan-300 overflow-x-auto leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  )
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
          category: 'Suggestion',
          text:
            'I could not find an exact match. Try asking about pointers, malloc/calloc, integer division trap, scanf &, struct padding, strings \\0, fopen modes, or paste the exact compiler error line.',
        },
      ]
    } else {
      replies = matches.map((item) => ({
        role: 'assistant',
        category: item.category || 'C Concept',
        title: item.question,
        text: item.answer,
        code: item.code,
        lessonLink: item.lessonLink,
        labLink: item.labLink,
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
    <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-[430px] bg-[#0F1520] border-l border-[#1E293B] shadow-2xl flex flex-col">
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
            <div className="text-[11px] text-slate-400 flex items-center gap-2">
              <span>45+ C Topics</span>
              <span className="text-slate-600">·</span>
              <span className="text-emerald-400 inline-flex items-center gap-1">
                <Bug className="w-3 h-3" /> Error Debugger
              </span>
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
                ? 'ml-8 border-cyan-500/35 bg-cyan-950/25 text-cyan-50'
                : 'mr-1 border-[#1E293B] bg-[#131A26] text-slate-300'
            }`}
          >
            {m.category && (
              <div className="inline-block text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-md bg-cyan-500/10 border border-cyan-500/25 text-cyan-400 mb-2">
                {m.category}
              </div>
            )}

            {m.title && (
              <div className="font-bold text-white text-sm mb-1.5">
                {m.title}
              </div>
            )}

            <div className="whitespace-pre-wrap">{m.text}</div>

            {m.code && <CodeBlock code={m.code} />}

            {(m.lessonLink || m.labLink) && (
              <div className="mt-3 pt-2.5 border-t border-[#1E293B] flex flex-wrap items-center gap-3">
                {m.lessonLink && (
                  <Link
                    to={`/lesson/${m.lessonLink.moduleId}/${m.lessonLink.lessonId}`}
                    onClick={onClose}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-cyan-400 hover:text-cyan-300"
                  >
                    Open related lesson <ArrowUpRight className="w-3 h-3" />
                  </Link>
                )}
                {m.labLink && (
                  <Link
                    to={m.labLink}
                    onClick={onClose}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-400 hover:text-sky-300"
                  >
                    <Cpu className="w-3 h-3" /> Open Visual Lab
                  </Link>
                )}
              </div>
            )}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Quick chips */}
      <div className="px-3 py-2 border-t border-[#1E293B] bg-[#0B0F17]/70">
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
          placeholder="Ask a C question or paste an error..."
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