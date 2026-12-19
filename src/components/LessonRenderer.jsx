import { useEffect, useState } from 'react'
import { useUser } from '@clerk/react'
import {
  Clock,
  Star,
  CheckCircle2,
  Terminal,
  Bookmark,
  StickyNote,
} from 'lucide-react'
import ChallengeCard from './ChallengeCard'
import SectionRenderer from './lesson/SectionRenderer'
import { injectWidgets } from '../data/c'
import { useProgressStore } from '../store/useProgressStore'

export default function LessonRenderer({ lesson, onComplete }) {
  const { user } = useUser()
  const {
    bookmarks,
    toggleBookmark,
    notes,
    saveNote,
    completedChallenges,
    completeChallenge,
    addXp,
  } = useProgressStore()

  const [localSolved, setLocalSolved] = useState(new Set())
  const [showNotes, setShowNotes] = useState(false)
  const [noteDraft, setNoteDraft] = useState(notes?.[lesson.id] || '')

  const enrichedLesson = injectWidgets(lesson)
  const isBookmarked = (bookmarks || []).includes(lesson.id)

  // Hydrate solved challenges from store whenever lesson or persisted map changes
  useEffect(() => {
    const solved = new Set()
    enrichedLesson.challenges.forEach((_, i) => {
      if (completedChallenges?.[`${lesson.id}:${i}`]) {
        solved.add(i)
      }
    })
    setLocalSolved(solved)
    setNoteDraft(notes?.[lesson.id] || '')
  }, [lesson.id, completedChallenges, notes])

  async function handleChallengeComplete(challengeIndex) {
    setLocalSolved((prev) => {
      const next = new Set(prev)
      next.add(challengeIndex)
      return next
    })

    // Persist challenge completion + small +5 XP reward
    if (user?.id) {
      const already = completedChallenges?.[`${lesson.id}:${challengeIndex}`]
      await completeChallenge(user.id, lesson.id, challengeIndex, 5)
      if (!already) {
        await addXp(user.id, 5)
      }
    }
  }

  function handleSaveNote() {
    if (!user?.id) {
      alert('Please sign in to save lesson notes!')
      return
    }
    saveNote(user.id, lesson.id, noteDraft)
  }

  const totalChallenges = enrichedLesson.challenges.length
  const solvedCount = localSolved.size
  const allDone = solvedCount === totalChallenges
  const progressPct =
    totalChallenges > 0 ? Math.round((solvedCount / totalChallenges) * 100) : 0

  const blocks = enrichedLesson.sections || enrichedLesson.theory || []

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Header */}
      <div className="border-b border-[#1E293B] pb-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-400 bg-cyan-500/10 border border-cyan-500/25 px-3 py-1 rounded-full">
            <Terminal className="w-3.5 h-3.5" /> Interactive Lesson
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => user?.id && toggleBookmark(user.id, lesson.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-semibold border transition ${
                isBookmarked
                  ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-300'
                  : 'bg-[#131A26] border-[#1E293B] text-slate-400 hover:text-white'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              {isBookmarked ? 'Bookmarked' : 'Bookmark'}
            </button>

            <button
              onClick={() => setShowNotes((s) => !s)}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#131A26] border border-[#1E293B] text-slate-400 hover:text-white text-xs font-semibold transition"
            >
              <StickyNote className="w-3.5 h-3.5" /> Notes
            </button>
          </div>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          {enrichedLesson.title}
        </h1>
        <div className="flex gap-4 mt-3 text-xs text-slate-400">
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-slate-500" />{' '}
            {enrichedLesson.duration}
          </span>
          <span className="flex items-center gap-1.5 text-cyan-400 font-semibold">
            <Star className="w-3.5 h-3.5" /> {enrichedLesson.xp} XP
          </span>
        </div>

        {/* Challenge Progress Bar */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-1.5">
            <span>Challenge Progress</span>
            <span className="text-cyan-400 font-bold">
              {solvedCount}/{totalChallenges} solved ({progressPct}%)
            </span>
          </div>
          <div className="h-1.5 w-full bg-[#131A26] rounded-full overflow-hidden border border-[#1E293B]">
            <div
              className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Collapsible Notes */}
      {showNotes && (
        <div className="rounded-2xl border border-[#1E293B] bg-[#131A26] p-4 space-y-3">
          <div className="text-xs font-bold text-cyan-400">
            📝 Personal Lesson Notes
          </div>
          <textarea
            value={noteDraft}
            onChange={(e) => setNoteDraft(e.target.value)}
            rows={4}
            placeholder="Write your C notes for this lesson..."
            className="w-full rounded-xl bg-[#0B0F17] border border-[#1E293B] p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50"
          />
          <button
            onClick={handleSaveNote}
            className="px-4 py-2 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-bold"
          >
            Save Note
          </button>
        </div>
      )}

      {/* Theory + Widgets */}
      <SectionRenderer sections={blocks} />

      {/* Challenges */}
      <section className="space-y-5">
        <div className="flex items-center justify-between border-b border-[#1E293B] pb-3">
          <h2 className="text-xl font-bold text-white">🧠 Challenges</h2>
          <span className="text-xs font-mono text-cyan-400">
            {solvedCount}/{totalChallenges} solved
          </span>
        </div>

        {enrichedLesson.challenges.map((challenge, i) => (
          <ChallengeCard
            key={i}
            challenge={challenge}
            index={i}
            onComplete={() => handleChallengeComplete(i)}
            completed={localSolved.has(i)}
          />
        ))}
      </section>

      {/* Complete Button */}
      <div className="pt-4 border-t border-[#1E293B]">
        <button
          onClick={onComplete}
          disabled={!allDone}
          className={`w-full py-4 rounded-xl font-bold text-sm transition flex items-center justify-center gap-2 ${
            allDone
              ? 'bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 shadow-xl shadow-cyan-500/25 ring-2 ring-cyan-400/40 animate-pulse'
              : 'bg-[#131A26] text-slate-500 border border-[#1E293B] cursor-not-allowed'
          }`}
        >
          {allDone ? (
            <>
              <CheckCircle2 className="w-5 h-5" /> Complete Lesson (+
              {enrichedLesson.xp} XP)
            </>
          ) : (
            `Solve all challenges to complete (${solvedCount}/${totalChallenges})`
          )}
        </button>
      </div>
    </div>
  )
}