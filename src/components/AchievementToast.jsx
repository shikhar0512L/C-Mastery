import { useEffect } from 'react'
import { Trophy, X } from 'lucide-react'

export default function AchievementToast({ achievement, onClose }) {
  useEffect(() => {
    if (!achievement) return
    const timer = setTimeout(onClose, 4500)
    return () => clearTimeout(timer)
  }, [achievement, onClose])

  if (!achievement) return null

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-bounce-in">
      <div className="flex items-center gap-3 rounded-2xl border border-cyan-500/40 bg-[#131A26] px-5 py-4 shadow-2xl shadow-cyan-500/20 max-w-sm">
        <div className="text-3xl">{achievement.icon}</div>
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1">
            <Trophy className="w-3.5 h-3.5" /> Achievement Unlocked
          </div>
          <div className="font-bold text-white text-sm mt-0.5">{achievement.title}</div>
          <div className="text-xs text-slate-400">
            {achievement.desc} {achievement.xp ? `(+${achievement.xp} XP)` : ''}
          </div>
        </div>
        <button
          onClick={onClose}
          className="text-slate-500 hover:text-white ml-2"
          aria-label="Dismiss"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}