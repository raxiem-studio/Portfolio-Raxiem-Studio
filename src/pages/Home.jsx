import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Lines, Mark, WaButton, Arrow, Cta } from '../components/ui'
import Signature from '../components/Signature'
import { ProjectCard } from '../components/Work'
import { SERVICES } from '../data/services'
import { PROJECTS, FILTERS } from '../data/projects'
import { rupiah } from '../data/site'
import { useMeta } from '../lib/meta'

export default function Home() {
  useMeta({ title: 'Raxiem Studio — Logo & Website untuk UMKM, Jadi dalam 7 Hari', path: '/' })
  const [filter, setFilter] = useState('Semua')
  const list = PROJECTS.filter((p) => filter === 'Semua' || p.type.includes(filter)).slice(0, 4)

  return (
    <>
      <section className="hero wrap">
        <Mark className="hero__mark rv" title="" />
        <p className="eyebrow rv">Studio logo & website untuk UMKM</p>
        <Lines
          as="h1"
          className="display hero__title"
          delay={0.1}
          lines={['Logo & website', 'yang bikin', <>usahamu <span className="serif">dipercaya.</span></>]}
        />
        <div className="hero__bottom">
          <div>
            <p className="lead rv" style={{ '--d': '.35s' }}>
              Jadi dalam 7 hari kerja. Harga tampil di depan, timeline tertulis di awal, revisi jelas.
            </p>
            <div className="hero__ctas rv" style={{ '--d': '.45s', marginTop: 28 }}>
              <WaButton source="hero" />
              <Link className="btn btn--ghost" to="/harga">
                Lihat Harga <Arrow />
              </Link>
            </div>
          </div>
          <dl className="hero__meta rv" style={{ '--d': '.55s' }}>
            <div><dt className="muted">Logo mulai</dt><dd><b>{rupiah(499000)}</b></dd></div>
            <div><dt className="muted">Website mulai</dt><dd><b>{rupiah(1499000)}</b></dd></div>
          </dl>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[0, 1].map((k) =>
            ['Desain logo', 'Company profile', 'Landing page', 'Brand kit', 'Toko online', 'Google Business Profile'].map((t) => <span key={k + t}>{t}</span>),
          )}
        </div>
      </div>

      <section className="section wrap" aria-label="Layanan">
        <div className="grid" style={{ alignItems: 'end', marginBottom: 'clamp(32px,5vw,72px)' }}>
          <div style={{ gridColumn: 'span 12' }}>
            <p className="eyebrow rv">Layanan</p>
            <Lines as="h2" className="h1" lines={['Satu pintu untuk', <>brand yang <span className="serif accent">utuh.</span></>]} />
          </div>
        </div>
        {SERVICES.map((s, i) => (
          <Link key={s.slug} to={`/layanan/${s.slug}`} className="svc rv" style={{ '--d': `${i * 0.06}s` }}>
            <span className="svc__no">{s.no}</span>
            <span className="svc__title">{s.title}</span>
            <p className="muted" style={{ fontSize: 'var(--s-sm)' }}>{s.short}</p>
            <span className="svc__from">mulai<b>{rupiah(s.from)}</b></span>
          </Link>
        ))}
      </section>

      <Signature />

      <section className="section wrap" aria-labelledby="work-t">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', gap: 24, flexWrap: 'wrap', marginBottom: 'clamp(28px,4vw,56px)' }}>
          <div>
            <p className="eyebrow rv">Portofolio</p>
            <Lines as="h2" className="h1" lines={[<span id="work-t">Karya pilihan</span>]} />
          </div>
          <div className="filters rv" role="group" aria-label="Filter kategori">
            {FILTERS.map((f) => (
              <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>
            ))}
          </div>
        </div>
        <div className="work-grid">
          {list.map((p, i) => <ProjectCard key={p.slug} p={p} i={i} />)}
        </div>
        <p className="muted rv" style={{ marginTop: 40, fontSize: 'var(--s-sm)' }}>
          Karya berlabel <i>Concept Project</i> adalah proyek konsep yang kami rancang untuk menunjukkan cara berpikir dan kualitas kerja kami.
        </p>
        <Link to="/portofolio" className="btn btn--ghost rv" style={{ marginTop: 20 }}>
          Semua portofolio <Arrow />
        </Link>
      </section>

      <section className="section dark" aria-labelledby="prom-t">
        <div className="wrap">
          <p className="eyebrow rv">Janji kami, tertulis</p>
          <Lines as="h2" className="h1" lines={[<span id="prom-t">Tanpa kejutan</span>, <span className="serif accent">di tengah jalan.</span>]} />
          <div className="promises" style={{ marginTop: 'clamp(40px,6vw,90px)' }}>
            {[
              ['7', 'hari', 'Paket starter selesai dalam 7 hari kerja, dengan tanggal tiap tahap tertulis di awal.'],
              ['3', 'x', 'Revisi jelas di tiap paket. Masukanmu didengar, tapi proyek tidak molor.'],
              ['30', 'hari', 'Garansi bug website setelah live. Ada yang error, kami perbaiki gratis.'],
              ['0', 'ribet', 'Video tutorial update konten sendiri, dalam Bahasa Indonesia.'],
            ].map(([n, u, t], i) => (
              <div key={u + n} className="promise rv" style={{ '--d': `${i * 0.08}s` }}>
                <b>{n}<sup>{u}</sup></b>
                <p className="muted" style={{ fontSize: 'var(--s-sm)' }}>{t}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section wrap" aria-labelledby="fc-t">
        <div className="founding rv">
          <span className="founding__pct">−30%</span>
          <div>
            <h2 id="fc-t" className="h3">Program Founding Client</h2>
            <p className="muted" style={{ fontSize: 'var(--s-sm)', marginTop: 6 }}>
              Diskon 30% untuk 5 klien pertama Raxiem Studio, dengan syarat testimoni dan izin menampilkan hasilnya di portofolio. Testimoni asli dari kalian yang akan mengisi bagian ini.
            </p>
          </div>
          <WaButton message="Halo Raxiem Studio, saya mau ikut program Founding Client." source="founding">
            Ambil slot
          </WaButton>
        </div>
      </section>

      <Cta />
    </>
  )
}
