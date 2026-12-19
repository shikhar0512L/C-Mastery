export function exportChatAsText(messages = [], fileName = 'cmastery-assistant-chat.txt') {
  const lines = messages.map((m) => {
    const who = m.role === 'user' ? 'You' : 'CMastery Assistant'
    return `[${who}]\n${m.text}\n`
  })

  const blob = new Blob([lines.join('\n---\n\n')], {
    type: 'text/plain;charset=utf-8',
  })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = fileName
  a.click()
  URL.revokeObjectURL(url)
}