import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-24 text-center">
      <h1 className="text-6xl font-extrabold text-cyan-400">404</h1>
      <p className="mt-4 text-xl font-bold text-white">Page not found</p>
      <p className="mt-2 text-sm text-slate-400">
        The C adventure you were looking for does not exist.
      </p>
      <Link
        to="/"
        className="inline-block mt-6 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold text-sm"
      >
        Back to CMastery
      </Link>
    </div>
  )
}