import { LOCKUP_VIEWBOX, MARK, MARK_VIEWBOX, WORDMARK } from './logo-paths'

/** Primary lockup (horizontal): logomark + wordmark "Raxiem". Bagian dipisah untuk animasi. */
export function Lockup({ className, title = 'Raxiem Studio' }) {
  return (
    <svg className={className} viewBox={LOCKUP_VIEWBOX} role="img" aria-label={title} fill="currentColor">
      <path className="lk-mark" d={MARK} />
      {WORDMARK.map((d, i) => (
        <path key={i} className="lk-letter" d={d} />
      ))}
    </svg>
  )
}

/** Logomark saja. */
export function Mark({ className }) {
  return (
    <svg className={className} viewBox={MARK_VIEWBOX} aria-hidden="true" fill="currentColor">
      <path d={MARK} />
    </svg>
  )
}
