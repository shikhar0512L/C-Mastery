export function generateCertificate({ userName, moduleTitle, score, date }) {
  const canvas = document.createElement('canvas')
  canvas.width = 1400
  canvas.height = 990
  const ctx = canvas.getContext('2d')

  // Deep background
  ctx.fillStyle = '#0B0F17'
  ctx.fillRect(0, 0, 1400, 990)

  // Outer & inner border
  ctx.strokeStyle = '#22D3EE'
  ctx.lineWidth = 6
  ctx.strokeRect(36, 36, 1328, 918)

  ctx.strokeStyle = '#1E293B'
  ctx.lineWidth = 2
  ctx.strokeRect(54, 54, 1292, 882)

  // Header
  ctx.fillStyle = '#22D3EE'
  ctx.font = 'bold 30px sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText('CMASTERY CERTIFICATE OF COMPLETION', 700, 140)

  ctx.fillStyle = '#94A3B8'
  ctx.font = '20px sans-serif'
  ctx.fillText('This certifies that', 700, 240)

  // Name
  ctx.fillStyle = '#F8FAFC'
  ctx.font = 'bold 68px sans-serif'
  ctx.fillText(userName || 'C Coder', 700, 350)

  // Divider
  ctx.strokeStyle = '#22D3EE'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(420, 400)
  ctx.lineTo(980, 400)
  ctx.stroke()

  ctx.fillStyle = '#94A3B8'
  ctx.font = '22px sans-serif'
  ctx.fillText('has successfully completed the module', 700, 460)

  // Module title
  ctx.fillStyle = '#38BDF8'
  ctx.font = 'bold 44px sans-serif'
  ctx.fillText(moduleTitle, 700, 540)

  // Score + Date
  ctx.fillStyle = '#10B981'
  ctx.font = 'bold 26px sans-serif'
  ctx.fillText(`Score: ${score}%`, 520, 680)

  ctx.fillStyle = '#94A3B8'
  ctx.font = '22px sans-serif'
  ctx.fillText(`Date: ${date}`, 880, 680)

  // Footer signature
  ctx.fillStyle = '#F8FAFC'
  ctx.font = 'bold 24px sans-serif'
  ctx.fillText('Shikhar Singh', 300, 830)
  ctx.fillStyle = '#64748B'
  ctx.font = '16px sans-serif'
  ctx.fillText('Founder, CMastery', 300, 860)

  ctx.fillStyle = '#64748B'
  ctx.font = '16px sans-serif'
  ctx.fillText('Verify at cmastery-in.web.app', 1040, 850)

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