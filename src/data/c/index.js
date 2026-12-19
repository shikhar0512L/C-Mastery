export const WIDGET_MAP = {
  'arrays-1d-2d': 'array-index',
  'functions-basics': 'recursion',
  'strings-basics': 'string',
  'pointers-basics': 'pointer',
  'structs-basics': 'structs',
  'looping-basics': 'loop-trace',
}

export function injectWidgets(lesson) {
  if (!lesson) return lesson
  const widgetType = WIDGET_MAP[lesson.id]
  if (!widgetType) return lesson

  const existing = lesson.sections || lesson.theory || []
  const alreadyHas = existing.some(
    (s) => s.type === 'widget' && s.widgetType === widgetType
  )
  if (alreadyHas) return lesson

  return {
    ...lesson,
    theory: [...existing, { type: 'widget', widgetType }],
  }
}