import { Link, NavLink } from 'react-router-dom'
import { Show, SignInButton, UserButton, useUser } from '@clerk/react'
import {
  Zap,
  Flame,
  Trophy,
  Bookmark,
  Dumbbell,
  Home,
  Cpu,
  Search,
} from 'lucide-react'
import { useProgressStore } from '../store/useProgressStore'
import CompilerBadge from './CompilerBadge'

const navLinkClass = ({ isActive }) =>
  `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
    isActive
      ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30'
      : 'text-slate-400 hover:text-white hover:bg-[#131A26] border border-transparent'
  }`

export default function Navbar({ onOpenSearch }) {
  const { user } = useUser()
  const { xp, streak } = useProgressStore()

  return (
    <nav className="sticky top-0 z-40 border-b border-[#1E293B] bg-[#0B0F17]/85 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-slate-950 font-black text-sm shadow-lg shadow-cyan-500/20">
            C
          </div>
          <span className="font-bold text-lg tracking-tight hidden sm:inline">
            C<span className="text-cyan-400">Mastery</span>
          </span>
        </Link>

        {/* Center Nav Links */}
        <div className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto">
          <NavLink to="/" end className={navLinkClass}>
            <Home className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Home</span>
          </NavLink>

          <NavLink to="/practice" className={navLinkClass}>
            <Dumbbell className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Practice</span>
          </NavLink>

          <NavLink to="/achievements" className={navLinkClass}>
            <Trophy className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Achievements</span>
          </NavLink>

          <NavLink to="/bookmarks" className={navLinkClass}>
            <Bookmark className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Bookmarks</span>
          </NavLink>

          <NavLink to="/lab" className={navLinkClass}>
            <Cpu className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Visual Lab</span>
          </NavLink>
        </div>

        {/* Right Search + Compiler Status + Auth */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            onClick={onOpenSearch}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#131A26] border border-[#1E293B] hover:border-cyan-500/40 text-slate-400 hover:text-white text-xs transition"
            title="Search (Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">Search</span>
            <kbd className="hidden lg:inline text-[10px] font-mono text-slate-500 bg-[#0B0F17] px-1.5 py-0.5 rounded border border-[#1E293B]">
              Ctrl K
            </kbd>
          </button>

          {/* Compiler Status Pill (Hidden on small screens to avoid clutter) */}
          <div className="hidden xl:block">
            <CompilerBadge />
          </div>

          <Show when="signed-in">
            <div className="hidden md:flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-full bg-[#131A26] border border-[#1E293B] text-cyan-400">
                <Zap className="w-3.5 h-3.5" /> {xp} XP
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-full bg-[#131A26] border border-[#1E293B] text-sky-400">
                <Flame className="w-3.5 h-3.5" /> {streak}d
              </span>
            </div>
            <span className="text-xs text-slate-400 hidden xl:inline">
              {user?.firstName || 'User'}
            </span>
            <UserButton />
          </Show>

          <Show when="signed-out">
            <SignInButton mode="modal">
              <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-bold text-xs sm:text-sm transition shadow-lg shadow-cyan-500/20">
                Sign In
              </button>
            </SignInButton>
          </Show>
        </div>
      </div>
    </nav>
  )
}