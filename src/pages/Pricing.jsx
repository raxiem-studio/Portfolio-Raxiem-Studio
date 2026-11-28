import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Lines, Arrow, Cta } from '../components/ui'
import { Plans } from '../components/Work'
import { PRICING, ADDONS } from '../data/services'
import { useMeta } from '../lib/meta'

export default function Pricing() {
  useMeta({ title: 'Harga', path: '/harga', description: 'Daftar harga transparan: logo mulai Rp499.000, website mulai Rp1.499.000, bundling mulai Rp1.799.000.' })
  const keys = Object.keys(PRICING)
  const [tab, setTab] = useState('bundle')

  const onKey = (e) => {
    const i = keys.indexOf(tab)
    if (e.key === 'ArrowRight') setTab(keys[(i + 1) % keys.length])
    if (e.key === 'ArrowLeft') setTab(keys[(i - 1 + keys.length) % keys.length])
  }

  return (
    <>
      <header className="phead wrap">
        <p className="eyebrow rv">Harga</p>
        <Lines as="h1" className="h1" lines={['Harga di depan,', <><span className="serif">bukan</span> di belakang.</>]} />
        <p className="lead muted rv">Tidak ada “hubungi untuk harga” di paket dasar. Pilih paket, ketuk tombolnya, dan kita lanjut ngobrol di WhatsApp.</p>
      </header>

      <section className="wrap" style={{ paddingBottom: 'var(--section)' }}>
        <div className="tabs rv" role="tablist" aria-label="Kategori paket" onKeyDown={onKey}>
          {keys.map((k) => (
            <button key={k} role="tab" id={`tab-${k}`} aria-selected={tab === k} aria-controls={`panel-${k}`} tabIndex={tab === k ? 0 : -1} onClick={() => setTab(k)}>
              {PRICING[k].label}
            </button>
          ))}
        </div>
        <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} key={tab}>
          <Plans group={tab} />
        </div>

        <div className="founding" style={{ marginTop: 'clamp(40px,6vw,80px)' }}>
          <span className="founding__pct">−30%</span>
          <div>
            <h2 className="h3">Founding Client</h2>
            <p className="muted" style={{ fontSize: 'var(--s-sm)', marginTop: 6 }}>Untuk 5 klien pertama, semua paket diskon 30% dengan syarat testimoni dan izin publikasi portofolio.</p>
          </div>
          <Link className="btn btn--ghost" to="/kontak">Daftar <Arrow /></Link>
        </div>

        <div className="grid" style={{ marginTop: 'var(--section)', rowGap: 48 }}>
          <div style={{ gridColumn: 'span 12' }} className="rv">
            <p className="eyebrow">Add-on</p>
            <h2 className="h2" style={{ marginTop: 14 }}>Layanan tambahan</h2>
          </div>
          <table className="table rv" style={{ gridColumn: 'span 12' }}>
            <thead><tr><th scope="col">Layanan</th><th scope="col">Harga</th></tr></thead>
            <tbody>{ADDONS.map(([a, b]) => <tr key={a}><td>{a}</td><td>{b}</td></tr>)}</tbody>
          </table>
          <div style={{ gridColumn: 'span 12' }} className="rv">
            <h2 className="h3">Ketentuan pembayaran</h2>
            <ul className="muted" style={{ marginTop: 14, display: 'grid', gap: 8, paddingLeft: '1.1em' }}>
              <li>DP 50% sebelum pengerjaan, pelunasan 50% sebelum serah terima file final atau website live.</li>
              <li>File master dan hak penggunaan logo diserahkan setelah lunas.</li>
              <li>Paket bertanda “mulai dari” disesuaikan dengan kebutuhan; penawaran tertulis dikirim sebelum mulai.</li>
              <li>Butuh penawaran resmi untuk instansi? <Link className="link-u accent" to="/kontak">Isi formulir brief</Link>.</li>
            </ul>
          </div>
        </div>
      </section>
      <Cta />
    </>
  )
}
