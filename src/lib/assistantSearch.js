import { C_KNOWLEDGE } from '../data/assistant/knowledge'
import { detectAndDebugError } from './debugHelper'

export function searchKnowledge(query = '') {
  const q = query.trim().toLowerCase()
  if (!q) return []

  const tokens = q.split(/\s+/).filter((t) => t.length >= 2)

  // 1. Check if user pasted a compiler/runtime error
  const debugMatch = detectAndDebugError(q)

  // 2. Score all knowledge items
  const scored = C_KNOWLEDGE.map((item) => {
    let score = 0
    const hayQuestion = item.question.toLowerCase()
    const hayKeywords = item.keywords.join(' ').toLowerCase()
    const hayCategory = (item.category || '').toLowerCase()
    const hayAnswer = item.answer.toLowerCase()

    if (hayQuestion.includes(q)) score += 15
    if (hayKeywords.includes(q)) score += 12
    if (hayCategory.includes(q)) score += 6
    if (hayAnswer.includes(q)) score += 3

    tokens.forEach((tok) => {
      if (hayQuestion.includes(tok)) score += 4
      if (hayKeywords.includes(tok)) score += 5
      if (hayCategory.includes(tok)) score += 2
      if (item.keywords.some((k) => k === tok)) score += 7
      if (hayAnswer.includes(tok)) score += 1
    })

    return { item, score }
  })

  const sorted = scored
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.item)

  // Put debug error match first if detected
  if (debugMatch) {
    const filtered = sorted.filter((i) => i.id !== debugMatch.id)
    return [debugMatch, ...filtered].slice(0, 3)
  }

  return sorted.slice(0, 3)
}