import { Link } from 'react-router-dom'
import ProjectArt from './ProjectArt'
import { PRICING } from '../data/services'
import { rupiah, waLink, track } from '../data/site'
import { Arrow } from './ui'

export function ProjectCard({ p, i = 0 }) {
  return (
    <Link to={`/portofolio/${p.slug}`} className="card rv" style={{ '--d': `${(i % 2) * 0.08}s` }}>
      <div className="card__art">
        <ProjectArt project={p} />
        {p.concept && <span className="tag tag--concept">Concept Project</span>}
      </div>
      <div className="card__meta">
        <h3>{p.name}</h3>
        <span>{p.industry} · {p.type.join(', ')}</span>
      </div>
    </Link>
  )
}

export function Plans({ group }) {
  const g = PRICING[group]
  return (
    <div className="plans">
      {g.plans.map((p) => {
        const msg = `Halo Raxiem Studio, saya tertarik dengan paket *${p.name}* (${p.from ? 'mulai ' : ''}${rupiah(p.price)}). Boleh dijelaskan langkah selanjutnya?`
        return (
          <article key={p.name} className={`plan ${p.popular ? 'plan--pop' : ''}`}>
            {p.popular && <span className="plan__badge">Paling Populer</span>}
            <h3 className="plan__name">{p.name}</h3>
            <p className="plan__price">
              <small>{p.from ? 'Mulai dari' : p.save ? `Hemat ±${rupiah(p.save)}` : 'Harga paket'}</small>
              {rupiah(p.price)}
            </p>
            <div className="plan__facts">
              <span>{p.duration}</span>
              <span>{p.revisions}</span>
            </div>
            <ul>
              {p.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <a className="btn" href={waLink(msg)} target="_blank" rel="noopener" onClick={() => track('select_package', { package: p.name })}>
              Pilih Paket <Arrow />
            </a>
          </article>
        )
      })}
    </div>
  )
}
