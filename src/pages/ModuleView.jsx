import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useUser } from '@clerk/react'
import { useSEO } from '../hooks/useSEO'
import { trackModuleView } from '../lib/analytics'

import {
  ArrowLeft,
  Lock,
  CheckCircle2,
  PlayCircle,
  Clock,
  Star,
  Award,
} from 'lucide-react'
import { modules, getLessonStatus } from '../data/modules'
import { useProgressStore } from '../store/useProgressStore'
import CertificateModal from '../components/CertificateModal'

export default function ModuleView() {
  const { moduleId } = useParams()
  const { user } = useUser()
  const { completedLessons } = useProgressStore()
  const [showCert, setShowCert] = useState(false)

  const mod = modules.find((m) => m.id === moduleId)
  useSEO({ title: mod?.title, description: mod?.description })
  useEffect(() => {
    if (mod) trackModuleView(mod.id, mod.title)
  }, [mod])

  if (!mod) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center">
        <h1 className="text-2xl font-bold text-white mb-2">Module not found</h1>
        <Link to="/" className="text-cyan-400 hover:underline text-sm">
          ← Back to Home
        </Link>
      </div>
    )
  }

  const completedInMod = mod.lessons.filter((l) =>
    completedLessons.includes(l.id)
  ).length
  const isModuleComplete =
    mod.lessons.length > 0 && completedInMod === mod.lessons.length


  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      {showCert && (
        <CertificateModal
          moduleTitle={mod.title}
          userName={user?.fullName || user?.firstName || 'C Coder'}
          score={100}
          onClose={() => setShowCert(false)}
        />
      )}

      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-400 mb-6 transition"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Learning Paths
      </Link>

      <div className="rounded-2xl border border-[#1E293B] bg-[#131A26] p-6 sm:p-8 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-bold tracking-wider text-cyan-400 bg-cyan-500/10 border border-cyan-500/25 px-2.5 py-1 rounded-full">
              {mod.tag}
            </span>
            <span className="text-xs font-mono text-slate-400">
              {completedInMod}/{mod.lessons.length} lessons completed
            </span>
          </div>

          {isModuleComplete && (
            <button
              onClick={() => setShowCert(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20"
            >
              <Award className="w-4 h-4" /> 🎓 Claim Your Certificate
            </button>
          )}
        </div>

        <h1 className="text-3xl font-extrabold text-white tracking-tight">
          {mod.title}
        </h1>
        <p className="mt-3 text-slate-400 leading-relaxed">{mod.description}</p>
      </div>

      <h2 className="text-xl font-bold text-white mb-4">Lessons</h2>

      {mod.lessons.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#1E293B] p-10 text-center text-slate-500">
          Lessons for this module are coming soon.
        </div>
      ) : (
        <div className="space-y-3">
          {mod.lessons.map((lesson, index) => {
            const status = getLessonStatus(mod, lesson.id, completedLessons)
            const isLocked = status === 'locked'
            const isDone = status === 'completed'

            return (
              <div
                key={lesson.id}
                className={`rounded-xl border p-4 flex items-center justify-between gap-4 transition ${
                  isDone
                    ? 'border-emerald-500/30 bg-emerald-950/20'
                    : isLocked
                    ? 'border-[#1E293B] bg-[#0F1520] opacity-60'
                    : 'border-cyan-500/30 bg-[#131A26] hover:border-cyan-400/50'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold text-sm ${
                      isDone
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : isLocked
                        ? 'bg-zinc-800 text-zinc-500'
                        : 'bg-cyan-500/15 text-cyan-400'
                    }`}
                  >
                    {isDone ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : isLocked ? (
                      <Lock className="w-4 h-4" />
                    ) : (
                      index + 1
                    )}
                  </div>

                  <div>
                    <h3 className="font-semibold text-white">{lesson.title}</h3>
                    <div className="flex items-center gap-3 text-xs text-slate-400 mt-0.5">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {lesson.duration}
                      </span>
                      <span className="inline-flex items-center gap-1 text-cyan-400">
                        <Star className="w-3 h-3" /> {lesson.xp} XP
                      </span>
                    </div>
                  </div>
                </div>

                {isLocked ? (
                  <span className="text-xs text-slate-500 font-medium">
                    Complete previous lesson
                  </span>
                ) : (
                  <Link
                    to={`/lesson/${mod.id}/${lesson.id}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 transition shrink-0"
                  >
                    <PlayCircle className="w-4 h-4" />
                    {isDone ? 'Review' : 'Start'}
                  </Link>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}