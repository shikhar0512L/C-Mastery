import { Zap, Flame, CheckCircle2, Trophy } from 'lucide-react'
import { useProgressStore } from '../store/useProgressStore'
import { modules } from '../data/modules'
import ShareProgressButton from '../components/ShareProgressButton'

export default function Achievements() {
  const { xp, streak, streakFreezes, completedLessons, achievements } =
    useProgressStore()

  const milestones = [
    {
      id: 'first_lesson',
      title: 'First Step',
      desc: 'Complete your first C lesson',
      unlocked: completedLessons.length >= 1,
    },
    {
      id: 'xp_100',
      title: '100 XP Club',
      desc: 'Earn 100 total XP',
      unlocked: xp >= 100,
    },
    {
      id: 'xp_500',
      title: '500 XP Pro',
      desc: 'Earn 500 total XP',
      unlocked: xp >= 500,
    },
    {
      id: 'streak_3',
      title: '3-Day Streak',
      desc: 'Practice 3 days in a row',
      unlocked: streak >= 3,
    },
    {
      id: 'module_master',
      title: 'Module Master',
      desc: 'Complete all lessons in any module',
      unlocked: modules.some(
        (m) =>
          m.lessons.length > 0 &&
          m.lessons.every((l) => completedLessons.includes(l.id))
      ),
    },
  ]

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-white mb-8">
        Achievements & Progress
      </h1>
      <ShareProgressButton/>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        <div className="rounded-2xl border border-[#1E293B] bg-[#131A26] p-5">
          <div className="flex items-center gap-2 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <Zap className="w-4 h-4" /> Total XP
          </div>
          <div className="text-3xl font-extrabold text-white mt-2">{xp}</div>
        </div>

        <div className="rounded-2xl border border-[#1E293B] bg-[#131A26] p-5">
          <div className="flex items-center gap-2 text-sky-400 text-xs font-semibold uppercase tracking-wider">
            <Flame className="w-4 h-4" /> Current Streak
          </div>
          <div className="text-3xl font-extrabold text-white mt-2">
            {streak} day{streak > 1 ? 's' : ''}
          </div>
          <div className="text-xs text-slate-500 mt-1">
            ❄️ {streakFreezes} freeze{streakFreezes === 1 ? '' : 's'} left
          </div>
        </div>

        <div className="rounded-2xl border border-[#1E293B] bg-[#131A26] p-5">
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <CheckCircle2 className="w-4 h-4" /> Lessons Done
          </div>
          <div className="text-3xl font-extrabold text-white mt-2">
            {completedLessons.length}
          </div>
        </div>
      </div>

      {/* Milestones */}
      <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <Trophy className="w-5 h-5 text-amber-400" /> Badges
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {milestones.map((m) => {
          const isUnlocked = m.unlocked || achievements.includes(m.id)
          return (
            <div
              key={m.id}
              className={`rounded-xl border p-5 ${
                isUnlocked
                  ? 'border-cyan-500/30 bg-cyan-950/20'
                  : 'border-[#1E293B] bg-[#0F1520] opacity-60'
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-white">{m.title}</h3>
                <span className="text-xs font-bold">
                  {isUnlocked ? '✅ Unlocked' : '🔒 Locked'}
                </span>
              </div>
              <p className="text-sm text-slate-400 mt-1">{m.desc}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}