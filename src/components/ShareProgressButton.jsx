import { Share2 } from 'lucide-react'
import { useUser } from '@clerk/react'
import { useProgressStore } from '../store/useProgressStore'
import { totalLessonsCount } from '../data/modules'
import { generateShareCard } from '../lib/shareCard'

export default function ShareProgressButton() {
  const { user } = useUser()
  const { xp, streak, completedLessons } = useProgressStore()

  function handleShare() {
    generateShareCard({
      userName: user?.fullName || user?.firstName || 'C Coder',
      xp,
      streak,
      completedLessons: completedLessons.length,
      totalLessons: totalLessonsCount,
    })
  }

  return (
    <button
      onClick={handleShare}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#131A26] border border-[#1E293B] hover:border-cyan-500/40 text-cyan-400 font-bold text-xs transition"
    >
      <Share2 className="w-3.5 h-3.5" /> Share Progress Card
    </button>
  )
}