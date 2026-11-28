import { lazy, Suspense, useEffect, useRef } from 'react'
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import { Nav, Footer, WhatsAppFloat, Cursor } from './components/Layout'
import { Mark } from './components/ui'
import { useScrollSpine, useReveal, scrollTop, prefersReduced, gsap, ScrollTrigger } from './lib/motion'
import Home from './pages/Home'

const Services = lazy(() => import('./pages/Services').then((m) => ({ default: m.Services })))
const ServiceDetail = lazy(() => import('./pages/Services').then((m) => ({ default: m.ServiceDetail })))
const Portfolio = lazy(() => import('./pages/Portfolio').then((m) => ({ default: m.Portfolio })))
const Project = lazy(() => import('./pages/Portfolio').then((m) => ({ default: m.Project })))
const Pricing = lazy(() => import('./pages/Pricing'))
const About = lazy(() => import('./pages/About'))
const Faq = lazy(() => import('./pages/Faq'))
const Contact = lazy(() => import('./pages/Contact').then((m) => ({ default: m.Contact })))
const Thanks = lazy(() => import('./pages/Contact').then((m) => ({ default: m.Thanks })))
const NotFound = lazy(() => import('./pages/NotFound'))

/** Intercepts internal link clicks: curtain up → route change → curtain away. */
function useCurtain(curtain) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const busy = useRef(false)
  const covered = useRef(false)

  useEffect(() => {
    gsap.set(curtain.current, { y: 0, yPercent: 100 })
  }, [curtain])

  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = e.target.closest('a[href]')
      if (!a || a.target === '_blank' || a.hasAttribute('download')) return
      const url = new URL(a.href, location.href)
      if (url.origin !== location.origin) return
      e.preventDefault()
      e.stopPropagation()
      const to = url.pathname + url.search + url.hash
      if (url.pathname === location.pathname) {
        scrollTop()
        return
      }
      if (prefersReduced() || busy.current) {
        navigate(to)
        return
      }
      busy.current = true
      gsap.fromTo(curtain.current, { yPercent: 100 }, {
        yPercent: 0, duration: 0.55, ease: 'power3.inOut',
        onComplete: () => {
          covered.current = true
          navigate(to)
          busy.current = false
        },
      })
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [navigate, curtain])

  useEffect(() => {
    scrollTop()
    requestAnimationFrame(() => ScrollTrigger.refresh())
    if (covered.current) {
      covered.current = false
      gsap.to(curtain.current, { yPercent: -100, duration: 0.65, ease: 'power3.inOut', delay: 0.08 })
    }
    const main = document.getElementById('main')
    main?.focus({ preventScroll: true })
  }, [pathname, curtain])
}

function RouteReveal() {
  const { pathname } = useLocation()
  useReveal(pathname)
  return null
}

export default function App() {
  useScrollSpine()
  const curtain = useRef(null)
  useCurtain(curtain)

  return (
    <>
      <a className="skip" href="#main">Langsung ke konten</a>
      <Nav />
      <main id="main" tabIndex={-1} style={{ outline: 'none' }}>
        <Suspense fallback={<div style={{ minHeight: '100svh' }} />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/layanan" element={<Services />} />
            <Route path="/layanan/:slug" element={<ServiceDetail />} />
            <Route path="/portofolio" element={<Portfolio />} />
            <Route path="/portofolio/:slug" element={<Project />} />
            <Route path="/harga" element={<Pricing />} />
            <Route path="/tentang" element={<About />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/kontak" element={<Contact />} />
            <Route path="/terima-kasih" element={<Thanks />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <RouteReveal />
        </Suspense>
      </main>
      <Footer />
      <WhatsAppFloat />
      <Cursor />
      <div ref={curtain} className="curtain" aria-hidden="true">
        <Mark title="" />
      </div>
    </>
  )
}
