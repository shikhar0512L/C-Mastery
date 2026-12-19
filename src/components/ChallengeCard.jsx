import {
  CheckCircle2,
  HelpCircle,
  Terminal,
  Code2,
  Bug,
  FileCode2,
} from 'lucide-react'
import MCQChallenge from './challenges/MCQChallenge'
import PredictOutputChallenge from './challenges/PredictOutputChallenge'
import CodeFillChallenge from './challenges/CodeFillChallenge'
import CodeChallenge from './challenges/CodeChallenge'
import DebugCodeChallenge from './challenges/DebugCodeChallenge'

const TYPE_META = {
  mcq: { label: 'Multiple Choice', icon: HelpCircle, color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/25' },
  'predict-output': { label: 'Predict Output', icon: Terminal, color: 'text-sky-400 bg-sky-500/10 border-sky-500/25' },
  'code-fill': { label: 'Fill in Code', icon: FileCode2, color: 'text-blue-400 bg-blue-500/10 border-blue-500/25' },
  'code-challenge': { label: 'Code Challenge', icon: Code2, color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/25' },
  'debug-code': { label: 'Debug Code', icon: Bug, color: 'text-rose-400 bg-rose-500/10 border-rose-500/25' },
}

export default function ChallengeCard({ challenge, index, onComplete, completed }) {
  const meta = TYPE_META[challenge.type] || TYPE_META.mcq
  const Icon = meta.icon

  return (
    <div
      className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
        completed
          ? 'border-emerald-500/40 bg-[#0F1B19] shadow-lg shadow-emerald-950/20'
          : 'border-[#1E293B] bg-[#111825] hover:border-[#2B3A52] shadow-lg shadow-black/20'
      }`}
    >
      {/* Top Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 border-b border-[#1E293B]/80 bg-[#0D131F]/70">
        <div className="flex items-center gap-2.5">
          <span className="text-xs font-mono font-bold text-slate-500">
            #{String(index + 1).padStart(2, '0')}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-bold tracking-wide ${meta.color}`}
          >
            <Icon className="w-3.5 h-3.5" />
            {meta.label}
          </span>
        </div>

        {completed ? (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[11px] font-bold">
            <CheckCircle2 className="w-3.5 h-3.5" /> Solved
          </span>
        ) : (
          <span className="text-[11px] font-mono text-slate-500">
            Pending
          </span>
        )}
      </div>

      {/* Body */}
      <div className="p-5 sm:p-6">
        {challenge.type === 'mcq' && (
          <MCQChallenge challenge={challenge} onComplete={onComplete} completed={completed} />
        )}
        {challenge.type === 'predict-output' && (
          <PredictOutputChallenge challenge={challenge} onComplete={onComplete} completed={completed} />
        )}
        {challenge.type === 'code-fill' && (
          <CodeFillChallenge challenge={challenge} onComplete={onComplete} completed={completed} />
        )}
        {challenge.type === 'code-challenge' && (
          <CodeChallenge challenge={challenge} onComplete={onComplete} completed={completed} />
        )}
        {challenge.type === 'debug-code' && (
          <DebugCodeChallenge challenge={challenge} onComplete={onComplete} completed={completed} />
        )}
      </div>
    </div>
  )
}