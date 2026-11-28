import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Lines, Arrow, Cta, WaButton } from '../components/ui'
import { ProjectCard } from '../components/Work'
import ProjectArt from '../components/ProjectArt'
import { PROJECTS, FILTERS } from '../data/projects'
import { useMeta } from '../lib/meta'
import NotFound from './NotFound'

export function Portfolio() {
  useMeta({ title: 'Portofolio', path: '/portofolio', description: 'Karya logo, website, dan branding Raxiem Studio untuk UMKM, F&B, kecantikan, fashion, dan profesional.' })
  const industries = [...new Set(PROJECTS.map((p) => p.industry))]
  const [f, setF] = useState('Semua')
  const list = PROJECTS.filter((p) => f === 'Semua' || p.type.includes(f) || p.industry === f)
  const count = (x) => PROJECTS.filter((p) => x === 'Semua' || p.type.includes(x) || p.industry === x).length

  return (
    <>
      <header className="phead wrap">
        <p className="eyebrow rv">Portofolio</p>
        <Lines as="h1" className="h1" lines={['Setiap proyek,', <>satu <span className="serif">masalah</span> yang dipecahkan.</>]} />
        <p className="lead muted rv">Raxiem Studio baru dimulai, jadi kami jujur: karya di bawah adalah <i>concept project</i> — dikerjakan seserius proyek klien, lengkap dengan studi kasusnya.</p>
      </header>
      <section className="wrap" style={{ paddingBottom: 'var(--section)' }}>
        <div className="filters rv" role="group" aria-label="Filter portofolio" style={{ marginBottom: 'clamp(28px,4vw,56px)' }}>
          {[...FILTERS, ...industries].map((x) => (
            <button key={x} aria-pressed={f === x} onClick={() => setF(x)}>
              {x}<sup>{count(x)}</sup>
            </button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">{list.length} proyek ditampilkan</p>
        <div className="work-grid">{list.map((p, i) => <ProjectCard key={p.slug} p={p} i={i} />)}</div>
      </section>
      <Cta title={['Usahamu bisa jadi', <>studi kasus <span className="serif">berikutnya.</span></>]} />
    </>
  )
}

export function Project() {
  const { slug } = useParams()
  const idx = PROJECTS.findIndex((p) => p.slug === slug)
  const p = PROJECTS[idx]
  useMeta({ title: p ? p.name : 'Tidak ditemukan', path: `/portofolio/${slug}`, description: p?.tagline })
  if (!p) return <NotFound />
  const next = PROJECTS[(idx + 1) % PROJECTS.length]

  return (
    <>
      <header className="phead wrap">
        <p className="eyebrow rv"><Link to="/portofolio" className="link-u">Portofolio</Link> / {p.industry}</p>
        <Lines as="h1" className="h1" lines={[p.name]} />
        <p className="lead rv">{p.tagline}</p>
        {p.concept && <p className="rv" style={{ marginTop: 18 }}><span className="tag tag--concept">Concept Project — bukan klien nyata</span></p>}
      </header>
      <section className="wrap">
        <div className="case-hero rv" style={{ background: p.palette.bg }}>
          <ProjectArt project={p} wide />
        </div>
        <dl className="case-facts">
          <div><dt>Klien</dt><dd>{p.name}{p.concept ? ' (konsep)' : ''}</dd></div>
          <div><dt>Industri</dt><dd>{p.industry}</dd></div>
          <div><dt>Layanan</dt><dd>{p.type.join(', ')}</dd></div>
          <div><dt>Tahun</dt><dd>{p.year}</dd></div>
        </dl>
        {[
          ['Tantangan', p.challenge],
          ['Solusi', p.solution],
          ['Hasil', p.result],
        ].map(([h, t]) => (
          <div key={h} className="case-block">
            <h2 className="h3 rv">{h}</h2>
            <p className="lead rv" style={{ maxWidth: '40ch' }}>{t}</p>
          </div>
        ))}
        <div className="case-block">
          <h2 className="h3 rv">Deliverables & palet</h2>
          <div className="rv" style={{ display: 'grid', gap: 28 }}>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>{p.deliverables.map((d) => <span key={d} className="tag">{d}</span>)}</div>
            <div className="swatches">{Object.values(p.palette).map((c) => <span key={c} style={{ background: c }} title={c} />)}</div>
          </div>
        </div>
      </section>
      <section className="section wrap">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
          <WaButton message={`Halo Raxiem Studio, saya suka studi kasus ${p.name}. Saya mau yang serupa untuk usaha saya.`} source="project">Mau yang seperti ini</WaButton>
          <Link to={`/portofolio/${next.slug}`} className="link-u h3" style={{ display: 'inline-flex', gap: 12, alignItems: 'center' }}>
            <span className="muted" style={{ fontSize: 'var(--s-sm)', fontWeight: 400 }}>Berikutnya</span> {next.name} <Arrow />
          </Link>
        </div>
      </section>
    </>
  )
}
