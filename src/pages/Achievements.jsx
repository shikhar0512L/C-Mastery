import { useState } from 'react'
import { useUser } from '@clerk/react'
import {
  Zap,
  Flame,
  CheckCircle2,
  Trophy,
  Award,
  Lock,
  Crown,
  BookOpen,
} from 'lucide-react'
import { useProgressStore } from '../store/useProgressStore'
import { modules, totalLessonsCount } from '../data/modules'
import { ACHIEVEMENTS } from '../lib/achievements'
import ShareProgressButton from '../components/ShareProgressButton'
import MasterCertificateModal from '../components/MasterCertificateModal'

export default function Achievements() {
  const { user } = useUser()
  const { xp, streak, streakFreezes, completedLessons, achievements } =
    useProgressStore()

  const [showMasterCert, setShowMasterCert] = useState(false)

  // Per-module status
  const moduleStatuses = modules.map((m) => {
    const total = m.lessons.length
    const done = m.lessons.filter((l) => completedLessons.includes(l.id)).length
    const isMastered = total > 0 && done === total
    return { mod: m, total, done, isMastered }
  })

  const masteredModulesCount = moduleStatuses.filter((s) => s.isMastered).length
  const totalModules = modules.length
  const allMastered =
    totalModules > 0 && masteredModulesCount === totalModules

  return (
    <div className="max-w-5xl mx-auto px-6 py-10 space-y-10">
      {showMasterCert && (
        <MasterCertificateModal
          userName={user?.fullName || user?.firstName || 'C Master'}
          totalXp={xp}
          streak={streak}
          totalModules={totalModules}
          totalLessons={totalLessonsCount}
          onClose={() => setShowMasterCert(false)}
        />
      )}

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Achievements & Progress
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Track your XP, streaks, module mastery, and full course credentials.
          </p>
        </div>
        <ShareProgressButton />
      </div>

      {/* Master Certificate Banner (Unlocked vs Locked Progress) */}
      <div
        className={`relative overflow-hidden rounded-3xl border p-6 sm:p-8 ${
          allMastered
            ? 'border-amber-400/60 bg-gradient-to-r from-amber-950/40 via-[#131A26] to-cyan-950/30 shadow-xl shadow-amber-500/10'
            : 'border-[#1E293B] bg-[#111825]'
        }`}
      >
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div
              className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border ${
                allMastered
                  ? 'bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 border-amber-300 shadow-lg shadow-amber-500/30'
                  : 'bg-[#0B0F17] text-slate-500 border-[#1E293B]'
              }`}
            >
              <Crown className="w-7 h-7" />
            </div>

            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-amber-400">
                👑 CMastery Master Credential
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mt-1">
                {allMastered
                  ? 'Full Curriculum Mastered — Claim Your Certificate!'
                  : `Master all ${totalModules} modules to unlock Master Certificate`}
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                {allMastered
                  ? 'You have completed every C module. Download your gold Master Certificate or share it on LinkedIn.'
                  : `Currently mastered: ${masteredModulesCount}/${totalModules} modules (${completedLessons.length}/${totalLessonsCount} lessons).`}
              </p>
            </div>
          </div>

          {allMastered && (
            <button
              onClick={() => setShowMasterCert(true)}
              className="shrink-0 px-5 py-3 rounded-xl bg-gradient-to-r from-amber-400 via-cyan-400 to-blue-500 hover:opacity-95 text-slate-950 font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20"
            >
              <Award className="w-4 h-4" /> Claim Master Certificate
            </button>
          )}
        </div>

        {/* Master Progress Bar */}
        <div className="mt-6">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-1.5">
            <span>Modules Mastered</span>
            <span className="text-amber-400 font-bold">
              {masteredModulesCount}/{totalModules} ({Math.round((masteredModulesCount / totalModules) * 100)}%)
            </span>
          </div>
          <div className="h-2 w-full bg-[#0B0F17] rounded-full overflow-hidden border border-[#1E293B]">
            <div
              className="h-full bg-gradient-to-r from-amber-400 via-cyan-400 to-blue-500 transition-all duration-500"
              style={{
                width: `${(masteredModulesCount / totalModules) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>

      {/* Core Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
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
            {completedLessons.length}/{totalLessonsCount}
          </div>
        </div>
      </div>

      {/* 10-Module Mastery Grid */}
      <div>
        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-cyan-400" /> Module Mastery ({masteredModulesCount}/{totalModules})
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {moduleStatuses.map(({ mod, total, done, isMastered }) => (
            <div
              key={mod.id}
              className={`rounded-xl border p-4 flex items-center justify-between gap-3 ${
                isMastered
                  ? 'border-amber-500/40 bg-amber-950/15'
                  : 'border-[#1E293B] bg-[#111825]'
              }`}
            >
              <div>
                <div className="text-[10px] font-mono text-slate-500">
                  {mod.tag}
                </div>
                <div className="font-bold text-sm text-white mt-0.5">
                  {mod.title}
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">
                  {done}/{total} lessons
                </div>
              </div>

              <div
                className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                  isMastered
                    ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                    : 'bg-[#0B0F17] text-slate-600 border border-[#1E293B]'
                }`}
              >
                {isMastered ? (
                  <Crown className="w-4 h-4" />
                ) : (
                  <Lock className="w-4 h-4" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Badges / Milestones */}
      <div>
        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <Trophy className="w-5 h-5 text-amber-400" /> Badges
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ACHIEVEMENTS.map((ach) => {
            const isUnlocked = achievements.includes(ach.id)
            return (
              <div
                key={ach.id}
                className={`rounded-xl border p-4 ${
                  isUnlocked
                    ? 'border-cyan-500/35 bg-cyan-950/20'
                    : 'border-[#1E293B] bg-[#0F1520] opacity-60'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl">{ach.icon}</span>
                  <span className="text-[10px] font-bold uppercase tracking-wider">
                    {isUnlocked ? (
                      <span className="text-emerald-400">✅ Unlocked</span>
                    ) : (
                      <span className="text-slate-500">🔒 Locked</span>
                    )}
                  </span>
                </div>
                <h3 className="font-bold text-white text-sm">{ach.title}</h3>
                <p className="text-xs text-slate-400 mt-1">{ach.desc}</p>
                <div className="text-[11px] font-mono text-cyan-400 mt-2">
                  +{ach.xp} XP
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}