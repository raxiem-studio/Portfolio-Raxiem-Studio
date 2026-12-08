import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MAINTENANCE } from './maintenance/config'

const root = createRoot(document.getElementById('root'))

// Load a chunk, retrying a couple of times so a single network hiccup
// (e.g. a 5xx from the CDN) doesn't leave the page blank.
const load = (importer, tries = 3) =>
  importer().catch((err) => {
    if (tries <= 1) throw err
    return new Promise((r) => setTimeout(r, 800)).then(() => load(importer, tries - 1))
  })

// Fonts are nice-to-have: the page falls back to system fonts if any fail.
const loadFonts = (importers) => Promise.allSettled(importers.map((i) => load(i)))

if (MAINTENANCE) {
  // Mode "sedang dibangun": hanya memuat halaman pemberitahuan, bukan seluruh website.
  loadFonts([
    () => import('@fontsource/host-grotesk/500.css'),
    () => import('@fontsource/plus-jakarta-sans/400.css'),
    () => import('@fontsource/plus-jakarta-sans/500.css'),
    () => import('@fontsource/plus-jakarta-sans/600.css'),
  ])
  load(() => import('./maintenance/ComingSoon')).then(({ default: ComingSoon }) => {
    root.render(
      <StrictMode>
        <ComingSoon />
      </StrictMode>,
    )
  })
} else {
  loadFonts([
    () => import('@fontsource-variable/bricolage-grotesque/wdth.css'),
    () => import('@fontsource/instrument-serif/400-italic.css'),
    () => import('@fontsource/instrument-serif/400.css'),
  ])
  Promise.all([
    load(() => import('react-router-dom')),
    load(() => import('./App')),
    load(() => import('./styles/global.css')),
  ]).then(([{ BrowserRouter }, { default: App }]) => {
    root.render(
      <StrictMode>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </StrictMode>,
    )
  })
}
