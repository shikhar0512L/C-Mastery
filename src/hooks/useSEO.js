import { useEffect } from 'react'

function setMeta(name, content, attr = 'name') {
  if (!content) return
  let el = document.querySelector(`meta[${attr}="${name}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, name)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

export function useSEO({ title, description, url }) {
  useEffect(() => {
    const fullTitle = title ? `${title} · CMastery` : 'CMastery — Learn C by Coding'
    document.title = fullTitle
    setMeta('description', description || 'Master C, memory, pointers & systems programming interactively in your browser. Free forever.')
    setMeta('og:title', fullTitle, 'property')
    setMeta('og:description', description || 'Interactive C programming learning platform.', 'property')
    setMeta('twitter:title', fullTitle)
    setMeta('twitter:description', description || 'Interactive C programming learning platform.')
    if (url) setMeta('og:url', url, 'property')
  }, [title, description, url])
}