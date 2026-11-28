import { Link } from 'react-router-dom'
import { Arrow } from '../components/ui'
import { useMeta } from '../lib/meta'

export default function NotFound() {
  useMeta({ title: 'Halaman tidak ditemukan', path: '/404' })
  return (
    <section className="notfound">
      <svg viewBox="0 0 400 400" aria-hidden="true">
        <g stroke="var(--line)" strokeWidth=".6">
          {Array.from({ length: 21 }, (_, i) => <line key={i} x1={i * 20} y1="0" x2={i * 20} y2="400" />)}
          {Array.from({ length: 21 }, (_, i) => <line key={'h' + i} x1="0" y1={i * 20} x2="400" y2={i * 20} />)}
        </g>
        <path d="M80 60H220A70 70 0 0 1 220 200H210L320 340H246L140 200V340H80ZM140 110H215A20 20 0 0 1 215 150H140Z" fill="none" stroke="var(--ink)" strokeWidth="2" strokeDasharray="6 6" />
        <circle cx="322" cy="92" r="24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray="4 4" />
      </svg>
      <p className="eyebrow">Error 404</p>
      <h1 className="h1">Halaman ini <span className="serif accent">belum digambar.</span></h1>
      <p className="muted">Mungkin tautannya salah ketik, atau halamannya sudah dipindah.</p>
      <Link to="/" className="btn">Kembali ke beranda <Arrow /></Link>
    </section>
  )
}
