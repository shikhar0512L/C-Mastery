export function generateCertificate({ userName, moduleTitle, score, date }) {
  const canvas = document.createElement('canvas')
  canvas.width = 1400
  canvas.height = 990
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#0B0F17'
  ctx.fillRect(0, 0, 1400, 990)

  ctx.strokeStyle = '#22D3EE'
  ctx.lineWidth = 6
  ctx.strokeRect(36, 36, 1328, 918)

  ctx.strokeStyle = '#1E293B'
  ctx.lineWidth = 2
  ctx.strokeRect(54, 54, 1292, 882)

  ctx.fillStyle = '#22D3EE'
  ctx.font = 'bold 30px sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText('CMASTERY CERTIFICATE OF COMPLETION', 700, 140)

  ctx.fillStyle = '#94A3B8'
  ctx.font = '20px sans-serif'
  ctx.fillText('This certifies that', 700, 240)

  ctx.fillStyle = '#F8FAFC'
  ctx.font = 'bold 68px sans-serif'
  ctx.fillText(userName || 'C Coder', 700, 350)

  ctx.strokeStyle = '#22D3EE'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(420, 400)
  ctx.lineTo(980, 400)
  ctx.stroke()

  ctx.fillStyle = '#94A3B8'
  ctx.font = '22px sans-serif'
  ctx.fillText('has successfully completed the module', 700, 460)

  ctx.fillStyle = '#38BDF8'
  ctx.font = 'bold 44px sans-serif'
  ctx.fillText(moduleTitle, 700, 540)

  ctx.fillStyle = '#10B981'
  ctx.font = 'bold 26px sans-serif'
  ctx.fillText(`Score: ${score}%`, 520, 680)

  ctx.fillStyle = '#94A3B8'
  ctx.font = '22px sans-serif'
  ctx.fillText(`Date: ${date}`, 880, 680)

  ctx.fillStyle = '#F8FAFC'
  ctx.font = 'bold 24px sans-serif'
  ctx.fillText('Shikhar Singh', 300, 830)
  ctx.fillStyle = '#64748B'
  ctx.font = '16px sans-serif'
  ctx.fillText('Founder, CMastery', 300, 860)

  ctx.fillStyle = '#64748B'
  ctx.font = '16px sans-serif'
  ctx.fillText('Verify at cmastery-in.web.app', 1060, 850)

  return canvas.toDataURL('image/png')
}

export function shareCertificateOnLinkedIn({ moduleTitle, userName }) {
  const text = encodeURIComponent(
    `🎉 I just completed "${moduleTitle}" on CMastery! Learning C, memory management, and systems programming interactively. #CProgramming #CMastery #100DaysOfCode`
  )
  window.open(
    `https://www.linkedin.com/feed/?shareActive=true&text=${text}`,
    '_blank'
  )
}

// ==================== MASTER CERTIFICATE (ALL 10 MODULES) ====================
export function generateMasterCertificate({
  userName,
  totalXp,
  streak,
  totalModules = 10,
  totalLessons = 12,
  date,
}) {
  const canvas = document.createElement('canvas')
  canvas.width = 1400
  canvas.height = 990
  const ctx = canvas.getContext('2d')

  // Deep obsidian background
  const bg = ctx.createLinearGradient(0, 0, 1400, 990)
  bg.addColorStop(0, '#070B12')
  bg.addColorStop(0.5, '#0B111E')
  bg.addColorStop(1, '#070B12')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, 1400, 990)

  // Ambient cyan + gold radial glow
  const glowCyan = ctx.createRadialGradient(700, 120, 20, 700, 120, 520)
  glowCyan.addColorStop(0, 'rgba(34,211,238,0.22)')
  glowCyan.addColorStop(1, 'rgba(7,11,18,0)')
  ctx.fillStyle = glowCyan
  ctx.fillRect(0, 0, 1400, 990)

  const glowGold = ctx.createRadialGradient(700, 900, 20, 700, 900, 420)
  glowGold.addColorStop(0, 'rgba(245,158,11,0.16)')
  glowGold.addColorStop(1, 'rgba(7,11,18,0)')
  ctx.fillStyle = glowGold
  ctx.fillRect(0, 0, 1400, 990)

  // Ornate Gold + Cyan Double Border
  ctx.strokeStyle = '#F59E0B'
  ctx.lineWidth = 7
  ctx.strokeRect(30, 30, 1340, 930)

  ctx.strokeStyle = '#22D3EE'
  ctx.lineWidth = 2
  ctx.strokeRect(48, 48, 1304, 894)

  ctx.strokeStyle = 'rgba(245,158,11,0.35)'
  ctx.lineWidth = 1
  ctx.strokeRect(60, 60, 1280, 870)

  ctx.textAlign = 'center'

  // Top Crown / Badge line
  ctx.fillStyle = '#F59E0B'
  ctx.font = 'bold 26px sans-serif'
  ctx.fillText('👑 CMASTERY MASTER CERTIFICATE 👑', 700, 130)

  ctx.fillStyle = '#22D3EE'
  ctx.font = 'bold 20px sans-serif'
  ctx.fillText('FULL C PROGRAMMING CURRICULUM — ALL 10 MODULES MASTERED', 700, 166)

  ctx.fillStyle = '#94A3B8'
  ctx.font = '22px sans-serif'
  ctx.fillText('This highest distinction is proudly awarded to', 700, 250)

  // Recipient Name
  ctx.fillStyle = '#F8FAFC'
  ctx.font = 'bold 76px sans-serif'
  ctx.fillText(userName || 'C Master', 700, 355)

  // Gold Divider
  ctx.strokeStyle = '#F59E0B'
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.moveTo(340, 405)
  ctx.lineTo(1060, 405)
  ctx.stroke()

  ctx.fillStyle = '#CBD5E1'
  ctx.font = '22px sans-serif'
  ctx.fillText(
    'for demonstrating complete zero-to-hero mastery of C systems programming:',
    700,
    455
  )

  // Curriculum Pillars
  ctx.fillStyle = '#38BDF8'
  ctx.font = 'bold 22px sans-serif'
  ctx.fillText(
    'Linux & GCC  •  I/O & Operators  •  Branching  •  Loops & Patterns  •  Arrays 1D/2D',
    700,
    505
  )
  ctx.fillText(
    'Functions & Recursion  •  Strings  •  Pointers & Heap Memory  •  Structs/Unions  •  File I/O',
    700,
    542
  )

  // Stats Boxes (3 boxes)
  const stats = [
    { label: 'MODULES', value: `${totalModules}/${totalModules}`, color: '#F59E0B' },
    { label: 'LESSONS', value: `${totalLessons}/${totalLessons}`, color: '#22D3EE' },
    { label: 'TOTAL XP', value: `${totalXp} XP`, color: '#10B981' },
  ]

  stats.forEach((s, i) => {
    const x = 210 + i * 340
    const y = 600
    ctx.fillStyle = '#111827'
    ctx.strokeStyle = i === 0 ? 'rgba(245,158,11,0.5)' : 'rgba(34,211,238,0.4)'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.roundRect(x, y, 300, 130, 18)
    ctx.fill()
    ctx.stroke()

    ctx.fillStyle = '#94A3B8'
    ctx.font = 'bold 15px sans-serif'
    ctx.fillText(s.label, x + 150, y + 42)

    ctx.fillStyle = s.color
    ctx.font = 'bold 40px sans-serif'
    ctx.fillText(s.value, x + 150, y + 98)
  })

  // Streak + Date
  ctx.fillStyle = '#94A3B8'
  ctx.font = '20px sans-serif'
  ctx.fillText(
    `🔥 ${streak} Day Streak  ·  Awarded on ${date}`,
    700,
    790
  )

  // Bottom Signature & Verify
  ctx.textAlign = 'left'
  ctx.fillStyle = '#F8FAFC'
  ctx.font = 'bold 24px sans-serif'
  ctx.fillText('Shikhar Singh', 140, 865)
  ctx.fillStyle = '#64748B'
  ctx.font = '16px sans-serif'
  ctx.fillText('Founder & Architect, CMastery', 140, 892)

  ctx.textAlign = 'right'
  ctx.fillStyle = '#22D3EE'
  ctx.font = 'bold 17px sans-serif'
  ctx.fillText('cmastery-in.web.app', 1260, 865)
  ctx.fillStyle = '#64748B'
  ctx.font = '14px sans-serif'
  ctx.fillText('Verified Master Credential', 1260, 890)

  return canvas.toDataURL('image/png')
}

export function shareMasterCertificateOnLinkedIn({ userName, totalXp }) {
  const text = encodeURIComponent(
    `👑 Proud to earn the CMastery Master Certificate! I completed all 10 modules of the C Programming Curriculum — from Linux & GCC, loops, arrays, functions, strings, pointers & malloc, structs/unions to file handling (${totalXp} XP).\n\nLearning C interactively at https://cmastery-in.web.app\n\n#CProgramming #SystemsProgramming #CMastery #CodeNewbie #100DaysOfCode`
  )
  window.open(
    `https://www.linkedin.com/feed/?shareActive=true&text=${text}`,
    '_blank'
  )
}