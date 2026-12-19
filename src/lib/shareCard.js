export function generateShareCard({ userName, xp, streak, completedLessons, totalLessons }) {
  const canvas = document.createElement('canvas')
  canvas.width = 1200
  canvas.height = 630
  const ctx = canvas.getContext('2d')

  // Background
  const grad = ctx.createLinearGradient(0, 0, 1200, 630)
  grad.addColorStop(0, '#0B0F17')
  grad.addColorStop(1, '#111827')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 1200, 630)

  // Glow blob
  const glow = ctx.createRadialGradient(600, 120, 20, 600, 120, 420)
  glow.addColorStop(0, 'rgba(34,211,238,0.22)')
  glow.addColorStop(1, 'rgba(11,15,23,0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, 1200, 630)

  // Border
  ctx.strokeStyle = '#1E293B'
  ctx.lineWidth = 2
  ctx.strokeRect(24, 24, 1152, 582)

  // Brand
  ctx.fillStyle = '#22D3EE'
  ctx.font = 'bold 28px sans-serif'
  ctx.fillText('CMastery', 64, 86)

  ctx.fillStyle = '#94A3B8'
  ctx.font = '18px sans-serif'
  ctx.fillText('Learn C by coding — Interactive & Free', 64, 116)

  // User Name
  ctx.fillStyle = '#F8FAFC'
  ctx.font = 'bold 54px sans-serif'
  ctx.fillText(userName || 'C Coder', 64, 205)

  // Stats boxes
  const stats = [
    { label: 'TOTAL XP', value: `${xp} XP`, color: '#22D3EE' },
    { label: 'STREAK', value: `${streak} day${streak > 1 ? 's' : ''}`, color: '#38BDF8' },
    { label: 'LESSONS', value: `${completedLessons}/${totalLessons}`, color: '#10B981' },
  ]

  stats.forEach((s, i) => {
    const x = 64 + i * 360
    const y = 270
    ctx.fillStyle = '#131A26'
    ctx.strokeStyle = '#1E293B'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.roundRect(x, y, 330, 170, 20)
    ctx.fill()
    ctx.stroke()

    ctx.fillStyle = '#94A3B8'
    ctx.font = 'bold 16px sans-serif'
    ctx.fillText(s.label, x + 28, y + 50)

    ctx.fillStyle = s.color
    ctx.font = 'bold 48px sans-serif'
    ctx.fillText(s.value, x + 28, y + 125)
  })

  // Footer
  ctx.fillStyle = '#64748B'
  ctx.font = '18px sans-serif'
  ctx.fillText('Start your C journey today · cmastery', 64, 560)

  // Download
  const link = document.createElement('a')
  link.download = `cmastery-progress-${Date.now()}.png`
  link.href = canvas.toDataURL('image/png')
  link.click()
}