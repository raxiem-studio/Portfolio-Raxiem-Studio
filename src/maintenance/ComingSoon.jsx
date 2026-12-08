import { useEffect, useState } from 'react'
import { Lockup } from './Logo'
import { CONTACT, waLink } from './config'
import './maintenance.css'

const IG = `https://instagram.com/${CONTACT.instagram}`
const WA = waLink()

// Every page shows the same "coming soon" screen while the site is rebuilt.
const NAV = [
  ['/work', 'Work'],
  ['/services', 'Services'],
  ['/process', 'Process'],
  ['/about', 'About'],
]

const SERVICES = ['UI/UX Design', 'Website Design', 'Branding']

const SOCIAL = [
  {
    label: 'LinkedIn',
    href: CONTACT.linkedin,
    icon: (
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    ),
  },
  {
    label: 'Instagram',
    href: IG,
    icon: (
      <path d="M12 7.2a4.8 4.8 0 1 0 0 9.6 4.8 4.8 0 0 0 0-9.6Zm0 7.9a3.1 3.1 0 1 1 0-6.2 3.1 3.1 0 0 1 0 6.2Zm6.1-8.1a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0ZM21.3 8.2c-.1-1.5-.4-2.8-1.5-3.9S17.3 2.8 15.8 2.7C14.2 2.6 9.8 2.6 8.2 2.7c-1.5.1-2.8.4-3.9 1.5S2.8 6.7 2.7 8.2c-.1 1.6-.1 6 0 7.6.1 1.5.4 2.8 1.5 3.9s2.4 1.4 3.9 1.5c1.6.1 6 .1 7.6 0 1.5-.1 2.8-.4 3.9-1.5s1.4-2.4 1.5-3.9c.1-1.6.1-6 0-7.6Zm-2 9.4a3.1 3.1 0 0 1-1.8 1.8c-1.2.5-4.1.4-5.5.4s-4.3.1-5.5-.4a3.1 3.1 0 0 1-1.8-1.8c-.5-1.2-.4-4.1-.4-5.6s-.1-4.3.4-5.5a3.1 3.1 0 0 1 1.8-1.8c1.2-.5 4.1-.4 5.5-.4s4.3-.1 5.5.4a3.1 3.1 0 0 1 1.8 1.8c.5 1.2.4 4.1.4 5.5s.1 4.4-.4 5.6Z" />
    ),
  },
  {
    label: 'Threads',
    href: `https://www.threads.net/@${CONTACT.threads}`,
    icon: (
      <path d="M17.6 11.1c-.1-.05-.2-.1-.31-.14-.18-3.33-2-5.24-5.06-5.26h-.04c-1.83 0-3.35.78-4.29 2.2l1.68 1.15c.7-1.06 1.8-1.29 2.61-1.29h.03c1 .01 1.76.3 2.25.87.36.42.6 1 .72 1.73-.9-.15-1.86-.2-2.9-.14-2.92.17-4.8 1.87-4.67 4.24.06 1.2.66 2.23 1.68 2.9.86.57 1.98.85 3.13.78 1.53-.08 2.72-.66 3.55-1.73.63-.81 1.03-1.86 1.2-3.18.73.44 1.27 1.02 1.57 1.72.5 1.19.53 3.15-1.07 4.75-1.4 1.4-3.09 2-5.64 2.02-2.83-.02-4.97-.93-6.36-2.7-1.3-1.66-1.97-4.05-2-7.11.03-3.06.7-5.45 2-7.11 1.39-1.77 3.53-2.68 6.36-2.7 2.85.02 5.03.93 6.48 2.72.71.88 1.25 1.98 1.6 3.27l1.97-.53c-.42-1.58-1.09-2.94-2-4.07C18.27 1.25 15.5.03 11.97 0h-.01C8.43.02 5.72 1.25 3.9 3.55 2.28 5.6 1.45 8.45 1.42 12v.02c.03 3.55.86 6.4 2.48 8.45 1.82 2.3 4.53 3.51 8.06 3.53h.01c3.13-.02 5.34-.84 7.16-2.66 2.38-2.38 2.31-5.36 1.53-7.18-.56-1.31-1.63-2.37-3.08-3.06Zm-5.4 5.08c-1.28.07-2.6-.5-2.67-1.74-.05-.92.65-1.94 2.78-2.06.24-.01.48-.02.72-.02.77 0 1.49.07 2.15.22-.25 3.06-1.69 3.53-2.98 3.6Z" />
    ),
  },
]

/** Tracks the current path; internal links change the URL without reloading. */
function usePath() {
  const [path, setPath] = useState(() => window.location.pathname)
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])
  const go = (e, to) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    e.preventDefault()
    if (to !== window.location.pathname) window.history.pushState(null, '', to)
    setPath(to)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  return [path, go]
}

function ContactButton({ className = '' }) {
  return (
    <a className={`cs-btn ${className}`} href={WA} target="_blank" rel="noopener noreferrer">
      Contact Us
    </a>
  )
}

export default function ComingSoon() {
  const [path, go] = usePath()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const page = NAV.find(([to]) => to === path)?.[1]
    document.title = page ? `${page} | Raxiem Studio` : 'Raxiem Studio | Strategic Digital Product Design Studio'
    setOpen(false)
  }, [path])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const link = (to, label, extra = {}) => (
    <a href={to} onClick={(e) => go(e, to)} aria-current={path === to ? 'page' : undefined} {...extra}>
      {label}
    </a>
  )

  const year = new Date().getFullYear()

  return (
    <div className="cs">
      <div className="cs-bg" aria-hidden="true">
        <span className="cs-orb is-a" />
        <span className="cs-orb is-b" />
        <span className="cs-orb is-c" />
      </div>

      <header className={`cs-nav glass ${open ? 'is-open' : ''}`}>
        <div className="cs-nav-bar">
          <a href="/" className="cs-nav-brand" onClick={(e) => go(e, '/')} aria-label="Raxiem Studio home">
            <Lockup className="cs-nav-logo" title="" />
          </a>
          <nav aria-label="Main">
            <ul className="cs-nav-links">
              {NAV.map(([to, label]) => (
                <li key={to}>{link(to, label)}</li>
              ))}
            </ul>
          </nav>
          <div className="cs-nav-end">
            <ContactButton className="is-small is-secondary cs-nav-cta" />
            <button
              type="button"
              className="cs-burger"
              aria-expanded={open}
              aria-controls="cs-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((o) => !o)}
            >
              <span />
            </button>
          </div>
        </div>
        <div id="cs-menu" className="cs-menu" hidden={!open}>
          <ul>
            {NAV.map(([to, label]) => (
              <li key={to}>{link(to, label)}</li>
            ))}
          </ul>
          <ContactButton className="is-secondary" />
        </div>
      </header>

      <main className="cs-main">
        <section className="cs-card glass" aria-labelledby="cs-title">
          <h1 id="cs-title" className="cs-title">
            Our new website
            <br />
            is on its way
          </h1>
          <p className="cs-text">
            We are crafting a new home for Raxiem Studio. In the meantime, we are still taking on UI/UX, website and
            branding projects.
          </p>
          <div className="cs-actions">
            <ContactButton />
          </div>
        </section>
      </main>

      <footer className="cs-footer">
        <div className="cs-footer-inner">
          <div className="cs-footer-grid">
            <div className="cs-footer-brand">
              <Lockup className="cs-footer-logo" />
              <p>Strategic Digital Product Design Studio. UI/UX, websites and branding for ambitious businesses.</p>
            </div>
            <nav aria-label="Studio">
              <h4>Studio</h4>
              <ul>
                {NAV.map(([to, label]) => (
                  <li key={to}>{link(to, label)}</li>
                ))}
              </ul>
            </nav>
            <div>
              <h4>Services</h4>
              <ul>
                {SERVICES.map((s) => (
                  <li key={s}>{link('/services', s, { 'aria-current': undefined })}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Social</h4>
              <ul className="cs-social">
                {SOCIAL.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} title={s.label}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        {s.icon}
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="cs-footer-bottom">
            <span>Understand Before Design</span>
            <span>© {year} Raxiem Studio. All rights reserved.</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
