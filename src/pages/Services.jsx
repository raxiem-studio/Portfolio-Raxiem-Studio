import { Link, useParams } from 'react-router-dom'
import { Lines, Arrow, Cta, WaButton } from '../components/ui'
import { ProjectCard } from '../components/Work'
import { SERVICES, ADDONS } from '../data/services'
import { PROJECTS } from '../data/projects'
import { rupiah } from '../data/site'
import { useMeta } from '../lib/meta'
import NotFound from './NotFound'

export function Services() {
  useMeta({ title: 'Layanan', path: '/layanan', description: 'Desain logo, pembuatan website, dan paket bundling untuk UMKM. Deliverables, durasi, dan revisi tertulis jelas.' })
  return (
    <>
      <header className="phead wrap">
        <p className="eyebrow rv">Layanan</p>
        <Lines as="h1" className="h1" lines={['Yang kami kerjakan,', <>dan <span className="serif">hanya itu.</span></>]} />
        <p className="lead muted rv">Kami sengaja fokus pada dua hal: logo dan website. Karena fokus, kami bisa cepat — dan rapi.</p>
      </header>
      <section className="wrap" style={{ paddingBottom: 'var(--section)' }}>
        {SERVICES.map((s, i) => (
          <Link key={s.slug} to={`/layanan/${s.slug}`} className="svc rv" style={{ '--d': `${i * 0.06}s` }}>
            <span className="svc__no">{s.no}</span>
            <span className="svc__title">{s.title}</span>
            <p className="muted" style={{ fontSize: 'var(--s-sm)' }}>{s.short}</p>
            <span className="svc__from">mulai<b>{rupiah(s.from)}</b></span>
          </Link>
        ))}
        <div className="grid" style={{ marginTop: 'var(--section)' }}>
          <div style={{ gridColumn: 'span 12', maxWidth: 520 }}>
            <p className="eyebrow rv">Layanan tambahan</p>
            <h2 className="h2 rv" style={{ marginTop: 14 }}>Tambahkan sesuai kebutuhan.</h2>
          </div>
          <table className="table rv" style={{ gridColumn: 'span 12', marginTop: 24 }}>
            <thead><tr><th scope="col">Layanan</th><th scope="col">Harga</th></tr></thead>
            <tbody>{ADDONS.map(([a, b]) => <tr key={a}><td>{a}</td><td>{b}</td></tr>)}</tbody>
          </table>
        </div>
      </section>
      <Cta />
    </>
  )
}

export function ServiceDetail() {
  const { slug } = useParams()
  const s = SERVICES.find((x) => x.slug === slug)
  useMeta({ title: s ? s.title : 'Tidak ditemukan', path: `/layanan/${slug}`, description: s?.short })
  if (!s) return <NotFound />
  const work = PROJECTS.filter((p) => s.work.includes(p.slug))
  const others = SERVICES.filter((x) => x.slug !== s.slug)

  return (
    <>
      <header className="phead wrap">
        <p className="eyebrow rv"><Link to="/layanan" className="link-u">Layanan</Link> / {s.no}</p>
        <Lines as="h1" className="h1" lines={[s.title]} />
        <p className="lead rv">{s.lead}</p>
        <div className="hero__ctas rv" style={{ marginTop: 32 }}>
          <WaButton message={`Halo Raxiem Studio, saya mau konsultasi soal ${s.title}.`} source={`service-${s.slug}`} />
          <Link to="/harga" className="btn btn--ghost">Lihat paket & harga <Arrow /></Link>
        </div>
      </header>

      <section className="wrap">
        <dl className="case-facts rv" style={{ borderTop: '1px solid var(--line)' }}>
          <div><dt>Mulai dari</dt><dd>{rupiah(s.from)}</dd></div>
          <div><dt>Durasi</dt><dd>{s.duration}</dd></div>
          <div><dt>Revisi</dt><dd>{s.revisions}</dd></div>
          <div><dt>Pembayaran</dt><dd>DP 50% · lunas saat serah terima</dd></div>
        </dl>
        <div className="case-block">
          <h2 className="h3 rv">Yang kamu dapat</h2>
          <ul className="rv" style={{ display: 'grid', gap: 14, paddingLeft: 0, listStyle: 'none' }}>
            {s.deliverables.map((d, i) => (
              <li key={d} style={{ display: 'flex', gap: 18, fontSize: 'var(--s-lg)', letterSpacing: '-0.015em', borderBottom: '1px solid var(--line)', paddingBottom: 14 }}>
                <span className="muted" style={{ fontSize: 'var(--s-sm)', paddingTop: 6, fontVariantNumeric: 'tabular-nums' }}>0{i + 1}</span>{d}
              </li>
            ))}
          </ul>
        </div>
        <div className="case-block">
          <h2 className="h3 rv">Alurnya</h2>
          <ol className="promises rv" style={{ listStyle: 'none', padding: 0 }}>
            {s.steps.map((st, i) => (
              <li key={st} className="promise" style={{ borderColor: 'var(--line)' }}>
                <span className="accent" style={{ fontSize: 'var(--s-sm)' }}>Tahap {i + 1}</span>
                <p style={{ fontSize: 'var(--s-md)', fontWeight: 550, marginTop: 6 }}>{st}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section wrap">
        <p className="eyebrow rv">Contoh hasil</p>
        <h2 className="h2 rv" style={{ margin: '14px 0 clamp(28px,4vw,56px)' }}>Dikerjakan dengan cara yang sama.</h2>
        <div className="work-grid">{work.map((p, i) => <ProjectCard key={p.slug} p={p} i={i} />)}</div>
      </section>

      <section className="wrap" style={{ paddingBottom: 'var(--section)' }}>
        <p className="eyebrow rv" style={{ marginBottom: 20 }}>Layanan lain</p>
        {others.map((o) => (
          <Link key={o.slug} to={`/layanan/${o.slug}`} className="svc rv">
            <span className="svc__no">{o.no}</span>
            <span className="svc__title">{o.title}</span>
            <p className="muted" style={{ fontSize: 'var(--s-sm)' }}>{o.short}</p>
            <span className="svc__from">mulai<b>{rupiah(o.from)}</b></span>
          </Link>
        ))}
      </section>
      <Cta />
    </>
  )
}
