import { useMemo, useState } from 'react'
import { Shuffle } from 'lucide-react'
import { modules } from '../data/modules'
import ChallengeCard from '../components/ChallengeCard'

export default function Practice() {
  const pool = useMemo(() => {
    const items = []
    modules.forEach((mod) => {
      mod.lessons.forEach((lesson) => {
        lesson.challenges.forEach((challenge, idx) => {
          items.push({
            key: `${lesson.id}:${idx}`,
            moduleTitle: mod.title,
            lessonTitle: lesson.title,
            challenge,
          })
        })
      })
    })
    return items
  }, [])

  const [index, setIndex] = useState(0)
  const [completed, setCompleted] = useState(false)

  if (pool.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center text-slate-400">
        No challenges available yet.
      </div>
    )
  }

  const current = pool[index]

  function nextRandom() {
    setCompleted(false)
    setIndex(Math.floor(Math.random() * pool.length))
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Mixed Practice
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            {current.lessonTitle} · {current.moduleTitle}
          </p>
        </div>

        <button
          onClick={nextRandom}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#131A26] border border-[#1E293B] hover:border-cyan-500/40 text-cyan-400 text-xs font-bold transition"
        >
          <Shuffle className="w-3.5 h-3.5" /> Random
        </button>
      </div>

      <ChallengeCard
        key={current.key + index}
        challenge={current.challenge}
        index={0}
        completed={completed}
        onComplete={() => setCompleted(true)}
      />

      <div className="mt-6 flex justify-end">
        <button
          onClick={nextRandom}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold text-sm"
        >
          Next challenge →
        </button>
      </div>
    </div>
  )
}