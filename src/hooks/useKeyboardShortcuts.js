import { useEffect } from 'react'

export function useKeyboardShortcuts({
  onOpenSearch,
  onToggleShortcuts,
  onEscape,
}) {
  useEffect(() => {
    function handleKeyDown(e) {
      // Cmd+K / Ctrl+K -> Search
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        onOpenSearch?.()
        return
      }

      // "?" (Shift + /) -> Shortcuts
      if (
        e.key === '?' &&
        !e.target.matches('input, textarea, [contenteditable="true"]')
      ) {
        e.preventDefault()
        onToggleShortcuts?.()
        return
      }

      if (e.key === 'Escape') {
        onEscape?.()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onOpenSearch, onToggleShortcuts, onEscape])
}