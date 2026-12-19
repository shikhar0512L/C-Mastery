import {
  Zap,
  Flame,
  CheckCircle2,
  ArrowRight,
  BookOpen,
  Sparkles,
} from 'lucide-react'

export default function LessonCompleteModal({
  lesson,
  xpTotal,
  streak,
  nextLesson,
  onNextLesson,
  onBackToModule,
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <div className="relative w-full max-w-md rounded-3xl border border-cyan-500/40 bg-[#111825] p-7 text-center shadow-2xl shadow-cyan-500/15 overflow-hidden">
        <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-72 h-40 bg-cyan-500/25 blur-3xl rounded-full" />

        <div className="relative">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-slate-950 shadow-lg shadow-cyan-500/30 mb-4">
            <CheckCircle2 className="w-8 h-8 stroke-[2.5]" />
          </div>

          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-cyan-400 mb-2">
            <Sparkles className="w-3.5 h-3.5" /> Lesson Complete
          </div>

          <h2 className="text-2xl font-extrabold text-white tracking-tight">
            {lesson.title}
          </h2>
          <p className="text-sm text-slate-400 mt-1.5">
            All challenges solved. Great work, Coder!
          </p>

          <div className="grid grid-cols-2 gap-3 mt-6">
            <div className="rounded-2xl border border-[#1E293B] bg-[#0B0F17] p-3.5">
              <div className="text-[10px] font-mono uppercase text-slate-500">
                XP Earned
              </div>
              <div className="text-xl font-extrabold text-cyan-400 flex items-center justify-center gap-1 mt-1">
                <Zap className="w-4 h-4" /> +{lesson.xp}
              </div>
            </div>

            <div className="rounded-2xl border border-[#1E293B] bg-[#0B0F17] p-3.5">
              <div className="text-[10px] font-mono uppercase text-slate-500">
                Total / Streak
              </div>
              <div className="text-sm font-bold text-white flex items-center justify-center gap-2 mt-1.5">
                <span className="text-cyan-400">{xpTotal} XP</span>
                <span className="text-slate-600">·</span>
                <span className="text-sky-400 inline-flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5" /> {streak}d
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-2.5">
            {nextLesson ? (
              <button
                onClick={onNextLesson}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-bold text-sm transition flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20"
              >
                Next: {nextLesson.lesson.title}
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={onBackToModule}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-bold text-sm transition flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20"
              >
                Back to Module
                <ArrowRight className="w-4 h-4" />
              </button>
            )}

            <button
              onClick={onBackToModule}
              className="w-full py-2.5 rounded-xl bg-[#0B0F17] border border-[#1E293B] hover:border-cyan-500/40 text-slate-300 font-semibold text-xs transition inline-flex items-center justify-center gap-1.5"
            >
              <BookOpen className="w-3.5 h-3.5" /> View all module lessons
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}