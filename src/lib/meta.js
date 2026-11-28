import { useEffect } from 'react'
import { SITE } from '../data/site'

const setMeta = (sel, attr, val) => {
  let el = document.head.querySelector(sel)
  if (!el) {
    el = document.createElement(sel.startsWith('link') ? 'link' : 'meta')
    const m = sel.match(/\[(\w+(?::\w+)?)="([^"]+)"\]/)
    if (m) el.setAttribute(m[1], m[2])
    document.head.appendChild(el)
  }
  el.setAttribute(attr, val)
}

/** Per-page title, description, canonical and OG tags. */
export function useMeta({ title, description, path = '/' }) {
  useEffect(() => {
    const t = title.includes('Raxiem') ? title : `${title} — Raxiem Studio`
    document.title = t
    setMeta('meta[property="og:title"]', 'content', t)
    if (description) {
      setMeta('meta[name="description"]', 'content', description)
      setMeta('meta[property="og:description"]', 'content', description)
    }
    setMeta('link[rel="canonical"]', 'href', SITE.url + path)
    setMeta('meta[property="og:url"]', 'content', SITE.url + path)
  }, [title, description, path])
}
