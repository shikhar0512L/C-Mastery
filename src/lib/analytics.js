let analyticsInstance = null
let ready = false

export async function initAnalytics() {
  if (ready) return analyticsInstance
  try {
    const { analytics } = await import('./firebase')
    analyticsInstance = analytics
    ready = !!analytics
  } catch {
    ready = false
  }
  return analyticsInstance
}

export async function trackEvent(eventName, params = {}) {
  try {
    const a = await initAnalytics()
    if (a && typeof window !== 'undefined') {
      const { logEvent } = await import('firebase/analytics')
      logEvent(a, eventName, params)
    }
    if (import.meta.env.DEV) {
      console.debug(`[analytics] ${eventName}`, params)
    }
  } catch {
    // never break UI because of analytics
  }
}

export const trackPageView = (page_path) => trackEvent('page_view', { page_path })
export const trackModuleView = (module_id, module_title) =>
  trackEvent('module_view', { module_id, module_title })
export const trackLessonView = (lesson_id, lesson_title) =>
  trackEvent('lesson_view', { lesson_id, lesson_title })
export const trackLessonComplete = (lesson_id, xp) =>
  trackEvent('lesson_complete', { lesson_id, xp })
export const trackChallengeAttempt = (type, lesson_id, index) =>
  trackEvent('challenge_attempt', { type, lesson_id, index })
export const trackCodeRun = (status) => trackEvent('code_run', { status })
export const trackAssistantQuery = (query) =>
  trackEvent('assistant_query', { query: query.slice(0, 80) })
export const trackPlaygroundRun = () => trackEvent('playground_run')
export const trackCertificateDownload = (moduleTitle) =>
  trackEvent('certificate_download', { moduleTitle })
export const trackCertificateShareLinkedIn = (moduleTitle) =>
  trackEvent('certificate_share_linkedin', { moduleTitle })
export const trackShareCardGenerated = () => trackEvent('share_card_generated')