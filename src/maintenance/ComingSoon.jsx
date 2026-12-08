import { useLayoutEffect, useMemo, useRef } from 'react'
import { gsap } from 'gsap'
import { Lockup, Mark } from './Logo'
import { CONTACT } from './config'
import './maintenance.css'

const SEEN_KEY = 'raxiem-intro-seen'
const TITLE = ['Website', 'kami', 'sedang', 'dirancang', 'ulang.']

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function seenBefore() {
  try {
    const seen = sessionStorage.getItem(SEEN_KEY) === '1'
    sessionStorage.setItem(SEEN_KEY, '1')
    return seen
  } catch {
    return false
  }
}

/** Bintang dengan posisi tetap (pseudo-random ber-seed) supaya tidak berubah tiap render. */
function useStars(count) {
  return useMemo(() => {
    let s = 7
    const rnd = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646
    return Array.from({ length: count }, () => ({
      left: rnd() * 100,
      top: rnd() * 78,
      size: 1 + rnd() * 1.8,
      delay: rnd() * 6,
      dur: 2.5 + rnd() * 4,
      dim: 0.25 + rnd() * 0.6,
    }))
  }, [count])
}

export default function ComingSoon() {
  const root = useRef(null)
  const stars = useStars(120)

  useLayoutEffect(() => {
    document.title = 'Raxiem Studio | Website sedang dirancang ulang'
    const el = root.current
    const reduced = reducedMotion()

    const ctx = gsap.context(() => {
      if (reduced) return

      // ---------- Animasi pembuka ----------
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      if (seenBefore()) tl.timeScale(2.2)

      tl.from('.cs-glow', { autoAlpha: 0, scale: 0.6, duration: 2.2 }, 0)
        .from('.cs-star', { autoAlpha: 0, duration: 0.8, stagger: { amount: 1.2, from: 'random' } }, 0)
        .from('.cs-planet-body', { yPercent: 55, duration: 2 }, 0.15)
        .from(
          '.cs-float-fly',
          { xPercent: -520, yPercent: 260, scale: 0.25, rotate: -140, autoAlpha: 0, duration: 2.4, ease: 'power4.out' },
          0.3,
        )
        .from('.cs-lockup .lk-mark', { scale: 0, rotate: -90, transformOrigin: '50% 50%', duration: 1.1 }, 0.55)
        .from('.cs-lockup .lk-letter', { y: 900, duration: 1, stagger: 0.06 }, 0.75)
        .from('.cs-title .w > span', { yPercent: 115, duration: 1.1, stagger: 0.07 }, 1)
        .from('.cs-text, .cs-actions', { autoAlpha: 0, y: 24, duration: 1, stagger: 0.1 }, 1.35)
        .from('.cs-meta span', { autoAlpha: 0, y: -8, duration: 0.8, stagger: 0.05 }, 1.4)

      // ---------- Parallax mengikuti kursor ----------
      const layers = gsap.utils.toArray('[data-depth]').map((node) => ({
        depth: Number(node.dataset.depth),
        x: gsap.quickTo(node, 'x', { duration: 1.2, ease: 'power3.out' }),
        y: gsap.quickTo(node, 'y', { duration: 1.2, ease: 'power3.out' }),
      }))
      const onMove = (e) => {
        const nx = e.clientX / window.innerWidth - 0.5
        const ny = e.clientY / window.innerHeight - 0.5
        layers.forEach((l) => {
          l.x(nx * 60 * l.depth)
          l.y(ny * 40 * l.depth)
        })
      }
      window.addEventListener('pointermove', onMove)
      return () => window.removeEventListener('pointermove', onMove)
    }, el)

    return () => ctx.revert()
  }, [])

  // Logomark yang melayang bisa diklik: berputar satu kali.
  const spin = (e) => {
    if (reducedMotion()) return
    gsap.to(e.currentTarget, { rotate: '+=360', duration: 1.4, ease: 'expo.inOut', overwrite: 'auto' })
  }

  const year = new Date().getFullYear()

  return (
    <div ref={root} className="cs">
      <div className="cs-sky" aria-hidden="true">
        <div className="cs-glow" />
        <div className="cs-stars" data-depth="0.15">
          {stars.map((s, i) => (
            <i
              key={i}
              className="cs-star"
              style={{
                left: `${s.left}%`,
                top: `${s.top}%`,
                width: s.size,
                height: s.size,
                '--dim': s.dim,
                animationDelay: `${s.delay}s`,
                animationDuration: `${s.dur}s`,
              }}
            />
          ))}
        </div>
        <span className="cs-shoot" />
        <span className="cs-shoot is-late" />
        <div className="cs-planet" data-depth="0.35">
          <div className="cs-planet-body" />
        </div>
        <div className="cs-float" data-depth="0.9">
          <div className="cs-float-fly">
            <div className="cs-float-bob">
              <button type="button" className="cs-float-btn" onClick={spin} tabIndex={-1}>
                <Mark className="cs-float-mark" />
              </button>
            </div>
          </div>
        </div>
        <div className="cs-grain" />
      </div>

      <header className="cs-meta is-top">
        <span>Raxiem Studio</span>
        <span>(Sedang dibangun)</span>
      </header>

      <main className="cs-center">
        <Lockup className="cs-lockup" />
        <h1 className="cs-title">
          {TITLE.map((word, i) => (
            <span key={i} className={`w${i === TITLE.length - 1 ? ' is-accent' : ''}`}>
              <span>{word}</span>
            </span>
          ))}
        </h1>
        <p className="cs-text">
          Kami sedang menyiapkan tampilan baru Raxiem Studio. Untuk informasi lebih lanjut, silakan hubungi kami
          melalui DM.
        </p>
        <div className="cs-actions">
          <a
            className="cs-btn is-primary"
            href={`https://instagram.com/${CONTACT.instagram}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            DM Instagram
          </a>
          <a className="cs-btn" href={`mailto:${CONTACT.email}`}>
            Kirim email
          </a>
        </div>
      </main>

      <footer className="cs-meta is-bottom">
        <span>Understand Before Design</span>
        <span>© {year}</span>
      </footer>
    </div>
  )
}
