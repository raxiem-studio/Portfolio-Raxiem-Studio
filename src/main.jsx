import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MAINTENANCE } from './maintenance/config'

const root = createRoot(document.getElementById('root'))

if (MAINTENANCE) {
  // Mode "sedang dibangun": hanya memuat halaman pemberitahuan, bukan seluruh website.
  Promise.all([
    import('./maintenance/ComingSoon'),
    import('@fontsource/host-grotesk/500.css'),
    import('@fontsource/plus-jakarta-sans/400.css'),
    import('@fontsource/plus-jakarta-sans/500.css'),
    import('@fontsource/plus-jakarta-sans/600.css'),
  ]).then(
    ([{ default: ComingSoon }]) => {
      root.render(
        <StrictMode>
          <ComingSoon />
        </StrictMode>,
      )
    },
  )
} else {
  Promise.all([
    import('react-router-dom'),
    import('./App'),
    import('@fontsource-variable/bricolage-grotesque/wdth.css'),
    import('@fontsource/instrument-serif/400-italic.css'),
    import('@fontsource/instrument-serif/400.css'),
    import('./styles/global.css'),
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
