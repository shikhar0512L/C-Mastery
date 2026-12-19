import { useState } from 'react'
import { X, Download } from 'lucide-react'
import {
  generateCertificate,
  shareCertificateOnLinkedIn,
} from '../lib/certificate'

export default function CertificateModal({
  moduleTitle,
  userName,
  score,
  onClose,
}) {
  const [previewUrl] = useState(() =>
    generateCertificate({
      userName,
      moduleTitle,
      score,
      date: new Date().toLocaleDateString(),
    })
  )

  function handleDownload() {
    const link = document.createElement('a')
    link.download = `cmastery-certificate-${moduleTitle
      .replace(/\s+/g, '-')
      .toLowerCase()}.png`
    link.href = previewUrl
    link.click()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-2xl rounded-2xl border border-cyan-500/35 bg-[#131A26] p-6 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition"
          aria-label="Close certificate modal"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-xl font-extrabold text-white mb-4">
          🎓 Your Certificate
        </h2>

        <img
          src={previewUrl}
          alt="Certificate preview"
          className="w-full rounded-xl border border-[#1E293B]"
        />

        <div className="flex flex-col sm:flex-row gap-3 mt-5">
          <button
            onClick={handleDownload}
            className="flex-1 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-bold text-sm inline-flex items-center justify-center gap-2 transition"
          >
            <Download className="w-4 h-4" /> Download PNG
          </button>

          <button
            onClick={() =>
              shareCertificateOnLinkedIn({ moduleTitle, userName })
            }
            className="flex-1 py-3 rounded-xl bg-[#0A66C2] hover:bg-[#0958a8] text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition"
          >
            {/* Inline LinkedIn SVG — Lucide v1 removed brand icons */}
            <svg
              className="w-4 h-4"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            Share on LinkedIn
          </button>
        </div>
      </div>
    </div>
  )
}