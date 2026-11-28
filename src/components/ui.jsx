import { Link } from 'react-router-dom'
import { waLink, track } from '../data/site'

export const R_PATH =
  'M80 60H220A70 70 0 0 1 220 200H210L320 340H246L140 200V340H80ZM140 110H215A20 20 0 0 1 215 150H140Z'

/** Raxiem mark: geometric R + the accent "titik". */
export function Mark({ className, title = 'Raxiem Studio', dot = true }) {
  return (
    <svg className={className} viewBox="60 40 300 320" role="img" aria-label={title}>
      <path d={R_PATH} fill="currentColor" fillRule="evenodd" />
      {dot && <circle cx="322" cy="92" r="24" fill="var(--accent)" />}
    </svg>
  )
}

/** Heading whose lines rise out of a mask on enter. */
export function Lines({ as: Tag = 'h2', lines, className = '', delay = 0, step = 0.08 }) {
  return (
    <Tag className={className}>
      {lines.map((l, i) => (
        <span key={i} className="line-mask rv-line" style={{ '--d': `${delay + i * step}s` }}>
          <span>{l}</span>
        </span>
      ))}
    </Tag>
  )
}

export const Arrow = () => (
  <svg className="arrow" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
    <path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
  </svg>
)

export const WaIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="#fff"
      d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"
    />
  </svg>
)

export function WaButton({ message, children = 'Konsultasi Gratis via WhatsApp', className = 'btn', source = 'cta' }) {
  return (
    <a className={className} href={waLink(message)} target="_blank" rel="noopener" onClick={() => track('click_whatsapp', { source })}>
      {children} <Arrow />
    </a>
  )
}

export function Cta({ title = ['Siap punya brand', <>yang <span className="serif">dipercaya?</span></>], text }) {
  return (
    <section className="cta dark section" aria-labelledby="cta-title">
      <div className="cta__dot" aria-hidden="true" />
      <div className="wrap" style={{ position: 'relative' }}>
        <p className="eyebrow rv">Mulai proyek</p>
        <Lines as="h2" className="display cta__title" lines={title} />
        <p className="lead rv" style={{ marginTop: 28, color: '#cfc7b9' }}>
          {text || 'Ceritakan usahamu dalam 15 menit. Kami balas dengan rekomendasi paket dan timeline tertulis — gratis, tanpa kewajiban.'}
        </p>
        <div className="hero__ctas rv" style={{ marginTop: 36 }}>
          <WaButton source="cta-block" />
          <Link className="btn btn--ghost" to="/kontak">
            Isi formulir brief <Arrow />
          </Link>
        </div>
      </div>
    </section>
  )
}
