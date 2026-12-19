import { Link } from 'react-router-dom'
import { Bookmark, ArrowRight } from 'lucide-react'
import { modules } from '../data/modules'
import { useProgressStore } from '../store/useProgressStore'

export default function Bookmarks() {
  const { bookmarks } = useProgressStore()

  const bookmarkedItems = []
  modules.forEach((mod) => {
    mod.lessons.forEach((lesson) => {
      if (bookmarks.includes(lesson.id)) {
        bookmarkedItems.push({ mod, lesson })
      }
    })
  })

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-white mb-8 flex items-center gap-2">
        <Bookmark className="w-6 h-6 text-cyan-400" /> Bookmarked Lessons
      </h1>

      {bookmarkedItems.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#1E293B] p-12 text-center text-slate-400">
          No bookmarks yet. Open any lesson and bookmark it to save for later.
        </div>
      ) : (
        <div className="space-y-3">
          {bookmarkedItems.map(({ mod, lesson }) => (
            <Link
              key={lesson.id}
              to={`/lesson/${mod.id}/${lesson.id}`}
              className="flex items-center justify-between rounded-xl border border-[#1E293B] bg-[#131A26] hover:border-cyan-500/40 p-4 transition"
            >
              <div>
                <h3 className="font-semibold text-white">{lesson.title}</h3>
                <p className="text-xs text-slate-400 mt-0.5">{mod.title}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-cyan-400" />
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}