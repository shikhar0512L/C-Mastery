import { C_KNOWLEDGE } from '../data/assistant/knowledge'

export function searchKnowledge(query = '') {
  const q = query.trim().toLowerCase()
  if (!q) return []

  const tokens = q.split(/\s+/).filter(Boolean)

  const scored = C_KNOWLEDGE.map((item) => {
    let score = 0
    const hayQuestion = item.question.toLowerCase()
    const hayKeywords = item.keywords.join(' ').toLowerCase()
    const hayAnswer = item.answer.toLowerCase()

    if (hayQuestion.includes(q)) score += 10
    if (hayKeywords.includes(q)) score += 8
    if (hayAnswer.includes(q)) score += 3

    tokens.forEach((tok) => {
      if (tok.length < 2) return
      if (hayQuestion.includes(tok)) score += 4
      if (hayKeywords.includes(tok)) score += 5
      if (item.keywords.some((k) => k === tok)) score += 6
      if (hayAnswer.includes(tok)) score += 1
    })

    return { item, score }
  })

  return scored
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.item)
}