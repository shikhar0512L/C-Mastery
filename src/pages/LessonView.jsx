import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useUser } from '@clerk/react'
import { ArrowLeft } from 'lucide-react'
import { modules, getNextLesson } from '../data/modules'
import LessonRenderer from '../components/LessonRenderer'
import LessonCompleteModal from '../components/LessonCompleteModal-t'
import Confetti from '../components/Confetti'
import AchievementToast from '../components/AchievementToast'
import { useProgressStore } from '../store/useProgressStore'
import { checkNewAchievements } from '../lib/achievements'
import { useSEO } from '../hooks/useSEO'
import { trackLessonView, trackLessonComplete } from '../lib/analytics'

export default function LessonView() {
  const { moduleId, lessonId } = useParams()
  const navigate = useNavigate()
  const { user } = useUser()
  const { completeLesson, unlockAchievement, addXp, xp, streak } = useProgressStore()

  const [confettiTrigger, setConfettiTrigger] = useState(false)
  const [toastQueue, setToastQueue] = useState([])
  const [showCompleteModal, setShowCompleteModal] = useState(false)

  // Find module & lesson BEFORE any hooks that reference them
  const mod = modules.find((m) => m.id === moduleId)
  const lesson = mod?.lessons.find((l) => l.id === lessonId)
  const nextLessonInfo =
    mod && lesson ? getNextLesson(mod.id, lesson.id) : null

  // SEO Hook (runs every render, safe with optional chaining)
  useSEO({
    title: lesson?.title || 'Lesson',
    description: lesson
      ? `Interactive C lesson: ${lesson.title}`
      : 'Interactive C programming lesson on CMastery',
  })

  // Track lesson view
  useEffect(() => {
    if (lesson) {
      trackLessonView(lesson.id, lesson.title)
    }
  }, [lesson])

  // Conditional return AFTER all hooks
  if (!mod || !lesson) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center">
        <h1 className="text-2xl font-bold text-white mb-2">Lesson not found</h1>
        <Link to="/" className="text-cyan-400 hover:underline text-sm">
          ← Back to Home
        </Link>
      </div>
    )
  }

  async function handleComplete() {
    if (!user?.id) {
      alert('Please sign in to save your XP and progress!')
      return
    }

    await completeLesson(user.id, lesson.id, lesson.xp, mod.id)
    trackLessonComplete(lesson.id, lesson.xp)
    setConfettiTrigger((t) => !t)

    const latestState = useProgressStore.getState()
    const newlyUnlocked = checkNewAchievements(latestState, modules)

    for (const ach of newlyUnlocked) {
      await unlockAchievement(user.id, ach.id)
      if (ach.xp) await addXp(user.id, ach.xp)
    }

    if (newlyUnlocked.length > 0) {
      setToastQueue(newlyUnlocked)
    }

    setShowCompleteModal(true)
  }

  function handleNextLesson() {
    setShowCompleteModal(false)
    if (nextLessonInfo) {
      navigate(`/lesson/${nextLessonInfo.moduleId}/${nextLessonInfo.lesson.id}`)
    } else {
      navigate(`/module/${mod.id}`)
    }
  }

  function handleBackToModule() {
    setShowCompleteModal(false)
    navigate(`/module/${mod.id}`)
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <Confetti trigger={confettiTrigger} />

      {showCompleteModal && (
        <LessonCompleteModal
          lesson={lesson}
          xpTotal={xp}
          streak={streak}
          nextLesson={nextLessonInfo}
          onNextLesson={handleNextLesson}
          onBackToModule={handleBackToModule}
        />
      )}

      {toastQueue.length > 0 && (
        <AchievementToast
          achievement={toastQueue[0]}
          onClose={() => {
            const [, ...rest] = toastQueue
            setToastQueue(rest)
          }}
        />
      )}

      <Link
        to={`/module/${mod.id}`}
        className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-400 mb-6 transition"
      >
        <ArrowLeft className="w-4 h-4" /> Back to {mod.title}
      </Link>

      <LessonRenderer lesson={lesson} onComplete={handleComplete} />
    </div>
  )
}