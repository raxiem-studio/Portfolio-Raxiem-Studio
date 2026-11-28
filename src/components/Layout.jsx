import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Mark, WaIcon, Arrow } from './ui'
import { SITE, waLink, track } from '../data/site'
import { getLenis } from '../lib/motion'

export const NAV = [
  ['/layanan', 'Layanan'],
  ['/portofolio', 'Portofolio'],
  ['/harga', 'Harga'],
  ['/tentang', 'Tentang'],
  ['/faq', 'FAQ'],
]

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const { pathname } = useLocation()
  const last = useRef(0)

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 40)
      setHidden(y > 300 && y > last.current + 4)
      if (y < last.current - 4) setHidden(false)
      last.current = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const l = getLenis()
    if (open) l?.stop()
    else l?.start()
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${hidden && !open ? 'is-hidden' : ''} ${open ? 'menu-open' : ''}`}>
        <Link to="/" className="nav__logo" aria-label="Raxiem Studio — beranda">
          <Mark title="" />
          <span>Raxiem</span>
        </Link>
        <nav aria-label="Utama">
          <ul className="nav__links" style={{ listStyle: 'none', padding: 0 }}>
            {NAV.map(([to, label]) => (
              <li key={to}>
                <NavLink to={to} className="link-u">
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <Link to="/kontak" className="btn nav__cta">
          Mulai Proyek <Arrow />
        </Link>
        <button className="nav__burger" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Tutup menu' : 'Buka menu'} onClick={() => setOpen((o) => !o)}>
          <span />
        </button>
      </header>

      <div id="menu" className={`menu ${open ? 'is-open' : ''}`} aria-hidden={!open} inert={!open}>
        <nav aria-label="Menu seluler">
          <ol>
            {[...NAV, ['/kontak', 'Kontak']].map(([to, label], i) => (
              <li key={to}>
                <Link to={to}>
                  <small>0{i + 1}</small>
                  {label}
                </Link>
              </li>
            ))}
          </ol>
        </nav>
        <div className="menu__foot">
          <a className="btn btn--accent" href={waLink()} target="_blank" rel="noopener" style={{ justifySelf: 'start' }} onClick={() => track('click_whatsapp', { source: 'menu' })}>
            Chat WhatsApp <Arrow />
          </a>
          <span>{SITE.hours}</span>
        </div>
      </div>
    </>
  )
}

export function WhatsAppFloat() {
  return (
    <a className="wa" href={waLink()} target="_blank" rel="noopener" aria-label="Chat Raxiem Studio di WhatsApp" onClick={() => track('click_whatsapp', { source: 'float' })}>
      <span className="wa__icon">
        <WaIcon />
      </span>
      <span className="wa__label">Tanya via WhatsApp</span>
    </a>
  )
}

export function Footer() {
  return (
    <footer className="footer dark">
      <div className="wrap">
        <div className="footer__grid">
          <div>
            <p className="lead" style={{ maxWidth: '22ch' }}>
              Logo & website untuk UMKM yang ingin <span className="serif accent">naik kelas.</span>
            </p>
          </div>
          <div>
            <h4>Halaman</h4>
            <ul>
              {NAV.map(([to, l]) => (
                <li key={to}>
                  <Link className="link-u" to={to}>{l}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Layanan</h4>
            <ul>
              <li><Link className="link-u" to="/layanan/desain-logo">Desain Logo</Link></li>
              <li><Link className="link-u" to="/layanan/pembuatan-website">Pembuatan Website</Link></li>
              <li><Link className="link-u" to="/layanan/paket-bundling">Paket Bundling</Link></li>
              <li><Link className="link-u" to="/kontak">Audit website gratis</Link></li>
            </ul>
          </div>
          <div>
            <h4>Kontak</h4>
            <ul>
              <li><a className="link-u" href={waLink()} target="_blank" rel="noopener">WhatsApp</a></li>
              <li><a className="link-u" href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
              <li><a className="link-u" href={`https://instagram.com/${SITE.instagram}`} target="_blank" rel="noopener">Instagram @{SITE.instagram}</a></li>
              <li className="muted">{SITE.hours}</li>
            </ul>
          </div>
        </div>
        <div className="footer__word" aria-hidden="true">
          Raxiem<i />
        </div>
        <div className="footer__base">
          <span>© {new Date().getFullYear()} Raxiem Studio. {SITE.area}.</span>
          <span>Dibuat sendiri, tanpa template.</span>
        </div>
      </div>
    </footer>
  )
}

export function Cursor() {
  const ref = useRef(null)
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const el = ref.current
    let x = 0, y = 0, tx = 0, ty = 0, raf
    const move = (e) => {
      tx = e.clientX
      ty = e.clientY
      el.classList.add('is-on')
      const t = e.target.closest?.('a, button, summary, label, [data-cursor]')
      el.classList.toggle('is-hover', !!t)
    }
    const leave = () => el.classList.remove('is-on')
    const loop = () => {
      x += (tx - x) * 0.22
      y += (ty - y) * 0.22
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`
      raf = requestAnimationFrame(loop)
    }
    loop()
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
    }
  }, [])
  return <div ref={ref} className="cursor" aria-hidden="true" />
}
