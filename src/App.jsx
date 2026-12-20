import { Suspense, lazy, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { useUser } from '@clerk/react'
import Navbar from './components/Navbar'
import ScrollToTop from './components/ScrollToTop'
import { useProgressSync } from './hooks/useProgressSync'
import AssistantBubble from './components/assistant/AssistantBubble'
import SearchModal from './components/SearchModal'
import ShortcutsModal from './components/ShortcutsModal'
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts'

const Home = lazy(() => import('./pages/Home'))
const ModuleView = lazy(() => import('./pages/ModuleView'))
const LessonView = lazy(() => import('./pages/LessonView'))
const Practice = lazy(() => import('./pages/Practice'))
const Achievements = lazy(() => import('./pages/Achievements'))
const Bookmarks = lazy(() => import('./pages/Bookmarks'))
const VisualLab = lazy(() => import('./pages/VisualLab'))
const NotFound = lazy(() => import('./pages/NotFound'))

export default function App() {
  const { isLoaded } = useUser()
  useProgressSync()

  const [searchOpen, setSearchOpen] = useState(false)
  const [shortcutsOpen, setShortcutsOpen] = useState(false)

  useKeyboardShortcuts({
    onOpenSearch: () => setSearchOpen(true),
    onToggleShortcuts: () => setShortcutsOpen((s) => !s),
    onEscape: () => {
      setSearchOpen(false)
      setShortcutsOpen(false)
    },
  })

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-[#0B0F17] flex items-center justify-center text-slate-500">
        Loading CMastery...
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0B0F17] text-slate-100 flex flex-col">
      <ScrollToTop />
      <Navbar onOpenSearch={() => setSearchOpen(true)} />

      <main className="flex-1">
        <Suspense
          fallback={
            <div className="max-w-4xl mx-auto px-6 py-20 text-center text-slate-500">
              Loading page...
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/module/:moduleId" element={<ModuleView />} />
            <Route path="/lesson/:moduleId/:lessonId" element={<LessonView />} />
            <Route path="/practice" element={<Practice />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/bookmarks" element={<Bookmarks />} />
            <Route path="/lab" element={<VisualLab />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>

      <footer className="border-t border-[#1E293B] py-8 text-center text-xs text-slate-500">
        Built with <span className="text-rose-500">❤️</span> by{' '}
        <a
          href="https://shikhar-singh-in.web.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-300 font-semibold hover:text-cyan-400 transition"
        >
          Shikhar Singh
        </a>{' '}
        · Free forever
      </footer>

      {/* Floating AI Assistant */}
      <AssistantBubble />

      {/* Modals */}
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      <ShortcutsModal open={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />
    </div>
  )
}