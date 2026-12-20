import { useState } from 'react'
import { X, Download, Award, Sparkles } from 'lucide-react'
import {
  generateMasterCertificate,
  shareMasterCertificateOnLinkedIn,
} from '../lib/certificate'

export default function MasterCertificateModal({
  userName,
  totalXp,
  streak,
  totalModules = 10,
  totalLessons = 12,
  onClose,
}) {
  const [previewUrl] = useState(() =>
    generateMasterCertificate({
      userName,
      totalXp,
      streak,
      totalModules,
      totalLessons,
      date: new Date().toLocaleDateString(),
    })
  )

  function handleDownload() {
    const link = document.createElement('a')
    link.download = `cmastery-master-certificate-${Date.now()}.png`
    link.href = previewUrl
    link.click()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <div className="relative w-full max-w-3xl rounded-3xl border border-amber-500/40 bg-[#111825] p-6 shadow-2xl shadow-amber-500/10 max-h-[92vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition"
          aria-label="Close master certificate"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-widest mb-2">
          <Sparkles className="w-4 h-4" /> Full Curriculum Distinction
        </div>

        <h2 className="text-2xl font-extrabold text-white mb-4 flex items-center gap-2">
          <Award className="w-6 h-6 text-amber-400" /> 👑 CMastery Master Certificate
        </h2>

        <img
          src={previewUrl}
          alt="CMastery Master Certificate preview"
          className="w-full rounded-xl border border-amber-500/30 shadow-lg"
        />

        <div className="flex flex-col sm:flex-row gap-3 mt-5">
          <button
            onClick={handleDownload}
            className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-cyan-400 to-blue-500 hover:opacity-95 text-slate-950 font-extrabold text-sm inline-flex items-center justify-center gap-2 transition shadow-lg shadow-cyan-500/15"
          >
            <Download className="w-4 h-4" /> Download Master PNG
          </button>

          <button
            onClick={() =>
              shareMasterCertificateOnLinkedIn({ userName, totalXp })
            }
            className="flex-1 py-3.5 rounded-xl bg-[#0A66C2] hover:bg-[#0958a8] text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition"
          >
            <svg
              className="w-4 h-4"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            Share Master Achievement on LinkedIn
          </button>
        </div>
      </div>
    </div>
  )
}