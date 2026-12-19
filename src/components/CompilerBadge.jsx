import { useEffect, useState } from 'react'
import { Cpu, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react'
import { subscribeCompilerStatus } from '../lib/cRunner'

export default function CompilerBadge() {
  const [status, setStatus] = useState('ready')

  useEffect(() => {
    const unsub = subscribeCompilerStatus((s) => setStatus(s))
    return () => unsub()
  }, [])

  const map = {
    ready: { text: 'C Compiler Ready', color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10', Icon: CheckCircle2 },
    running: { text: 'Compiling...', color: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10', Icon: Loader2 },
    missing_key: { text: 'Compiler Key Missing', color: 'text-amber-400 border-amber-500/30 bg-amber-500/10', Icon: AlertCircle },
    error: { text: 'Compiler Offline', color: 'text-rose-400 border-rose-500/30 bg-rose-500/10', Icon: AlertCircle },
  }

  const meta = map[status] || map.ready
  const Icon = meta.Icon

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-mono font-bold ${meta.color}`}>
      <Icon className={`w-3.5 h-3.5 ${status === 'running' ? 'animate-spin' : ''}`} />
      {meta.text}
    </span>
  )
}