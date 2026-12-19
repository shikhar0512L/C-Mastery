import { useEffect, useState } from 'react'
import { Sparkles, Gift, X } from 'lucide-react'
import { useUser } from '@clerk/react'
import { useProgressStore } from '../store/useProgressStore'

const STORAGE_KEY = 'cmastery-last-visit'

export default function WelcomeBackModal() {
  const { user, isSignedIn } = useUser()
  const addXp = useProgressStore((s) => s.addXp)
  const [show, setShow] = useState(false)
  const [claimed, setClaimed] = useState(false)

  useEffect(() => {
    if (!isSignedIn || !user?.id) return

    const today = new Date().toISOString().split('T')[0]
    const lastVisit = localStorage.getItem(STORAGE_KEY)
    localStorage.setItem(STORAGE_KEY, today)

    if (lastVisit && lastVisit !== today) {
      const diffDays = Math.round(
        (new Date(today) - new Date(lastVisit)) / (1000 * 60 * 60 * 24)
      )
      if (diffDays >= 2) {
        setShow(true)
      }
    }
  }, [isSignedIn, user?.id])

  async function handleClaim() {
    if (!user?.id || claimed) return
    setClaimed(true)
    await addXp(user.id, 50)
    setTimeout(() => setShow(false), 900)
  }

  if (!show) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-md rounded-2xl border border-cyan-500/35 bg-[#131A26] p-6 text-center shadow-2xl">
        <button
          onClick={() => setShow(false)}
          className="absolute top-4 right-4 text-slate-500 hover:text-white"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="w-14 h-14 mx-auto rounded-2xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-4">
          <Gift className="w-7 h-7" />
        </div>

        <h2 className="text-xl font-extrabold text-white">Welcome Back, Coder!</h2>
        <p className="text-sm text-slate-400 mt-2">
          Consistency compounds. Here is a <span className="text-cyan-400 font-bold">+50 XP</span> bonus to jump back into C.
        </p>

        <button
          onClick={handleClaim}
          disabled={claimed}
          className="mt-6 w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold text-sm inline-flex items-center justify-center gap-2"
        >
          <Sparkles className="w-4 h-4" />
          {claimed ? 'Claimed! +50 XP' : 'Claim +50 XP Gift'}
        </button>
      </div>
    </div>
  )
}