import { useSEO } from '../hooks/useSEO'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Show, SignInButton } from '@clerk/react'
import {
  Terminal,
  Calculator,
  GitBranch,
  Repeat,
  Grid3x3,
  Boxes,
  Type,
  Cpu,
  Layers,
  FolderOpen,
  Play,
  Zap,
  ArrowRight,
  Sparkles,
  BookOpen,
  Code2,
  CheckCircle2,
} from 'lucide-react'
import { modules, totalLessonsCount } from '../data/modules'
import { useProgressStore } from '../store/useProgressStore'
import { runC } from '../lib/cRunner'

const ICON_MAP = {
  Terminal,
  Calculator,
  GitBranch,
  Repeat,
  Grid3x3,
  Boxes,
  Type,
  Cpu,
  Layers,
  FolderOpen,
}

const ACCENT_MAP = {
  cyan: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/25',
  blue: 'text-blue-400 bg-blue-500/10 border-blue-500/25',
  indigo: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/25',
  emerald: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/25',
  sky: 'text-sky-400 bg-sky-500/10 border-sky-500/25',
  violet: 'text-violet-400 bg-violet-500/10 border-violet-500/25',
  pink: 'text-pink-400 bg-pink-500/10 border-pink-500/25',
  rose: 'text-rose-400 bg-rose-500/10 border-rose-500/25',
  amber: 'text-amber-400 bg-amber-500/10 border-amber-500/25',
  teal: 'text-teal-400 bg-teal-500/10 border-teal-500/25',
}

const START_LINK_COLOR = {
  cyan: 'text-cyan-400 hover:text-cyan-300',
  blue: 'text-blue-400 hover:text-blue-300',
  indigo: 'text-indigo-400 hover:text-indigo-300',
  emerald: 'text-emerald-400 hover:text-emerald-300',
  sky: 'text-sky-400 hover:text-sky-300',
  violet: 'text-violet-400 hover:text-violet-300',
  pink: 'text-pink-400 hover:text-pink-300',
  rose: 'text-rose-400 hover:text-rose-300',
  amber: 'text-amber-400 hover:text-amber-300',
  teal: 'text-teal-400 hover:text-teal-300',
}

const DEFAULT_DEMO_CODE = `#include <stdio.h>

// Welcome to CMastery! ⚡
// Try running this C code:

int main() {
    char name[] = "Future Coder";
    printf("Hello, %s!\\n", name);
    printf("C is running live from the cloud.\\n");
    return 0;
}

// Change the name above and run again! 👇`

export default function Home() {
  const navigate = useNavigate()
  const [demoCode, setDemoCode] = useState(DEFAULT_DEMO_CODE)
  useSEO({ title: 'Learn C by Coding', description: 'Master C, memory, pointers & systems programming interactively.' })

  const [demoOutput, setDemoOutput] = useState(
    '> Click "Run Code" to see the magic...'
  )
  const [demoRunning, setDemoRunning] = useState(false)

  const { completedLessons } = useProgressStore()

  async function handleDemoRun() {
    setDemoRunning(true)
    setDemoOutput('Compiling & running...')
    try {
      const res = await runC(demoCode)
      if (res.compileOutput) {
        setDemoOutput(`Compile Error:\n${res.compileOutput}`)
      } else if (res.stderr) {
        setDemoOutput(`Runtime Error:\n${res.stderr}`)
      } else {
        setDemoOutput(res.stdout || '(no output)')
      }
    } catch (err) {
      setDemoOutput(`Error: ${err.message}`)
    } finally {
      setDemoRunning(false)
    }
  }

  const firstAvailableModule = modules.find((m) => m.lessons.length > 0)
  const firstLesson = firstAvailableModule?.lessons[0]

  return (
    <div className="min-h-screen bg-[#0B0F17] text-slate-100 selection:bg-cyan-500/30">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-16 px-6">
        <div className="pointer-events-none absolute top-[-40px] left-1/2 -translate-x-1/2 w-[750px] h-[320px] bg-gradient-to-r from-cyan-500/15 via-blue-500/15 to-indigo-500/15 blur-[120px] rounded-full" />

        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#131A26] border border-[#1E293B] text-xs text-slate-300 mb-6">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            Interactive C Programming Learning
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight">
            Learn C by{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent">
              coding
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Master C, Memory & Problem Solving — from your first{' '}
            <code className="text-cyan-300 bg-[#131A26] border border-[#1E293B] px-1.5 py-0.5 rounded text-sm">
              printf
            </code>{' '}
            to pointers, dynamic memory, and systems programming mastery. Interactive, in your browser, all free.
          </p>

          {/* Playground */}
          <div className="mt-12 rounded-2xl border border-[#1E293B] bg-[#131A26] shadow-2xl shadow-black/50 overflow-hidden text-left">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#1E293B] bg-[#0F1520]">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-xs font-mono text-slate-400">
                  playground.c
                </span>
              </div>
              <span className="text-[11px] font-semibold tracking-wider text-cyan-400 flex items-center gap-1">
                <Zap className="w-3 h-3" /> NO SIGNUP REQUIRED
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#1E293B]">
              <div className="p-4 bg-[#0D121C]">
                <textarea
                  value={demoCode}
                  onChange={(e) => setDemoCode(e.target.value)}
                  rows={12}
                  spellCheck={false}
                  className="w-full bg-transparent text-cyan-300 font-mono text-xs sm:text-sm leading-relaxed resize-none focus:outline-none"
                />
              </div>

              <div className="p-4 bg-[#0B0F17]/80 flex flex-col">
                <div className="text-[11px] font-semibold tracking-wider text-slate-500 mb-2 font-mono">
                  OUTPUT
                </div>
                <pre className="font-mono text-xs sm:text-sm text-slate-300 whitespace-pre-wrap flex-1">
                  {demoOutput}
                </pre>
              </div>
            </div>

            <div className="flex items-center justify-between px-4 py-3 border-t border-[#1E293B] bg-[#0F1520]">
              <button
                onClick={handleDemoRun}
                disabled={demoRunning}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-bold text-sm transition disabled:opacity-50 shadow-lg shadow-cyan-500/15"
              >
                <Play className="w-4 h-4 fill-slate-950" />
                {demoRunning ? 'Running...' : 'Run Code'}
              </button>

              <Show when="signed-out">
                <SignInButton mode="modal">
                  <button className="text-xs text-slate-400 hover:text-cyan-400 transition">
                    Sign up to save progress →
                  </button>
                </SignInButton>
              </Show>
              <Show when="signed-in">
                <span className="text-xs text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Progress synced to Firestore
                </span>
              </Show>
            </div>
          </div>
        </div>
      </section>

      {/* Continue / Resume Banner */}
      <section className="max-w-7xl mx-auto px-6 mb-14">
        <div className="rounded-2xl border border-cyan-500/30 bg-gradient-to-r from-cyan-950/25 via-[#131A26] to-[#131A26] p-6 shadow-xl">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
                <Code2 className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[11px] font-bold tracking-widest text-cyan-400 uppercase flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> START LEARNING
                </div>
                <h3 className="text-lg font-bold text-white mt-1">
                  {firstLesson ? firstLesson.title : 'C Fundamentals'}
                </h3>
                <p className="text-sm text-slate-400">
                  {firstAvailableModule?.title || 'C Fundamentals & Linux'} · Lesson 1 of{' '}
                  {firstAvailableModule?.lessons.length || 1}
                </p>
              </div>
            </div>

            <div className="text-right">
              <div className="text-xs font-mono text-cyan-400">
                {completedLessons.length}/{totalLessonsCount} lessons completed
              </div>
            </div>
          </div>

          <div className="mt-5">
            <div className="h-1.5 w-full bg-[#0B0F17] rounded-full overflow-hidden border border-[#1E293B]">
              <div
                className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all"
                style={{
                  width: `${Math.min(
                    100,
                    (completedLessons.length / totalLessonsCount) * 100
                  )}%`,
                }}
              />
            </div>

            <button
              onClick={() =>
                firstAvailableModule &&
                firstLesson &&
                navigate(`/lesson/${firstAvailableModule.id}/${firstLesson.id}`)
              }
              className="mt-4 w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-bold text-sm transition flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/15"
            >
              Start first lesson <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Learning Paths Grid */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold tracking-tight">Learning Paths</h2>
          <span className="text-xs sm:text-sm text-slate-500">
            {modules.length} modules · Complete C curriculum · all free
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {modules.map((m) => {
            const Icon = ICON_MAP[m.icon] || BookOpen
            const accentClasses = ACCENT_MAP[m.accent] || ACCENT_MAP.cyan
            const startColor =
              START_LINK_COLOR[m.accent] || START_LINK_COLOR.cyan
            const isAvailable = m.lessons.length > 0
            const isDone =
              isAvailable &&
              m.lessons.every((l) => completedLessons.includes(l.id))

            return (
              <div
                key={m.id}
                className="group rounded-2xl border border-[#1E293B] bg-[#131A26] hover:border-cyan-500/40 transition-all duration-200 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center ${accentClasses}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold tracking-wider text-slate-400 bg-[#0B0F17] px-2.5 py-1 rounded-full border border-[#1E293B]">
                      {m.tag}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2">
                    {m.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {m.description}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-6 pt-4 border-t border-[#1E293B]">
                  <span className="text-xs text-slate-500">
                    {m.lessons.length} lesson{m.lessons.length === 1 ? '' : 's'}
                    {isDone && ' · ✅ Done'}
                  </span>

                  {isAvailable ? (
                    <Link
                      to={`/module/${m.id}`}
                      className={`text-xs font-bold inline-flex items-center gap-1 ${startColor} transition`}
                    >
                      {isDone ? 'Review' : 'Start'}{' '}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  ) : (
                    <span className="text-xs font-medium text-slate-600">
                      Coming soon
                    </span>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}