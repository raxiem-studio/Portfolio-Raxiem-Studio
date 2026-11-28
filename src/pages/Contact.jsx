import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Lines, Arrow, WaButton } from '../components/ui'
import { SITE, waLink, track } from '../data/site'
import { useMeta } from '../lib/meta'

const SERVICES = ['Desain Logo', 'Website', 'Logo + Website', 'Audit website gratis', 'Lainnya']
const BUDGETS = ['< Rp1 juta', 'Rp1–3 juta', 'Rp3–7 juta', '> Rp7 juta', 'Belum tahu']

export function Contact() {
  useMeta({ title: 'Kontak & Mulai Proyek', path: '/kontak', description: 'Isi formulir brief atau chat WhatsApp. Kami balas dengan rekomendasi paket dan timeline tertulis dalam 1 hari kerja.' })
  const nav = useNavigate()
  const form = useRef(null)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | error

  const validate = (fd) => {
    const e = {}
    if (!fd.get('name')?.trim()) e.name = 'Nama wajib diisi.'
    const wa = (fd.get('whatsapp') || '').replace(/\D/g, '')
    if (wa.length < 9) e.whatsapp = 'Masukkan nomor WhatsApp yang valid, mis. 0812xxxxxxx.'
    const em = fd.get('email')?.trim()
    if (em && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) e.email = 'Format email belum benar.'
    if (!fd.get('service')) e.service = 'Pilih salah satu layanan.'
    if ((fd.get('message') || '').trim().length < 10) e.message = 'Ceritakan sedikit tentang usaha dan kebutuhanmu (min. 10 karakter).'
    const file = fd.get('reference')
    if (file && file.size > 5 * 1024 * 1024) e.reference = 'Ukuran file maksimal 5 MB.'
    return e
  }

  const summary = (fd) =>
    `Halo Raxiem Studio, saya ${fd.get('name')}${fd.get('business') ? ` dari ${fd.get('business')}` : ''}.\nLayanan: ${fd.get('service') || '-'}\nBudget: ${fd.get('budget') || '-'}\nDeadline: ${fd.get('deadline') || '-'}\n\n${fd.get('message') || ''}`

  const onSubmit = async (ev) => {
    ev.preventDefault()
    const fd = new FormData(form.current)
    const e = validate(fd)
    setErrors(e)
    if (Object.keys(e).length) {
      form.current.querySelector(`[name="${Object.keys(e)[0]}"]`)?.focus()
      return
    }
    setStatus('sending')
    try {
      const res = await fetch('/api/brief', { method: 'POST', body: fd })
      if (!res.ok) throw new Error(await res.text())
      track('submit_brief', { service: fd.get('service') })
      nav('/terima-kasih', { state: { name: fd.get('name') } })
    } catch {
      setStatus('error')
    }
  }

  const err = (k) => errors[k] && <span className="err" id={`${k}-err`} role="alert">{errors[k]}</span>
  const a = (k) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${k}-err` : undefined })

  return (
    <>
      <header className="phead wrap">
        <p className="eyebrow rv">Mulai proyek</p>
        <Lines as="h1" className="h1" lines={['Ceritakan usahamu,', <>kami <span className="serif">dengarkan.</span></>]} />
        <p className="lead muted rv">Isi brief singkat di bawah. Dalam 1 hari kerja kami kirim rekomendasi paket, estimasi harga, dan timeline tertulis — gratis.</p>
      </header>

      <section className="wrap grid" style={{ paddingBottom: 'var(--section)', rowGap: 64 }}>
        <form ref={form} className="form rv" style={{ gridColumn: 'span 12', maxWidth: 900 }} onSubmit={onSubmit} noValidate encType="multipart/form-data">
          <div className="field">
            <label htmlFor="name">Nama *</label>
            <input id="name" name="name" autoComplete="name" {...a('name')} />
            {err('name')}
          </div>
          <div className="field">
            <label htmlFor="business">Nama usaha <span className="muted">(opsional)</span></label>
            <input id="business" name="business" autoComplete="organization" />
          </div>
          <div className="field">
            <label htmlFor="whatsapp">Nomor WhatsApp *</label>
            <input id="whatsapp" name="whatsapp" type="tel" inputMode="tel" autoComplete="tel" placeholder="0812…" {...a('whatsapp')} />
            {err('whatsapp')}
          </div>
          <div className="field">
            <label htmlFor="email">Email <span className="muted">(opsional)</span></label>
            <input id="email" name="email" type="email" autoComplete="email" {...a('email')} />
            {err('email')}
          </div>
          <fieldset className="field field--full chips" {...a('service')}>
            <legend>Layanan yang dibutuhkan *</legend>
            {SERVICES.map((s) => (
              <label key={s}><input type="radio" name="service" value={s} /><span>{s}</span></label>
            ))}
            {err('service')}
          </fieldset>
          <fieldset className="field field--full chips">
            <legend>Perkiraan budget</legend>
            {BUDGETS.map((s) => (
              <label key={s}><input type="radio" name="budget" value={s} /><span>{s}</span></label>
            ))}
          </fieldset>
          <div className="field">
            <label htmlFor="deadline">Target selesai <span className="muted">(opsional)</span></label>
            <input id="deadline" name="deadline" type="date" />
          </div>
          <div className="field">
            <label htmlFor="reference">Referensi desain <span className="muted">(gambar/PDF, maks 5 MB)</span></label>
            <input id="reference" name="reference" type="file" accept="image/*,.pdf" {...a('reference')} />
            {err('reference')}
          </div>
          <div className="field field--full">
            <label htmlFor="message">Ceritakan usaha & kebutuhanmu *</label>
            <textarea id="message" name="message" rows="5" placeholder="Mis. kedai kopi di Malang, buka 6 bulan, butuh logo baru dan website menu + lokasi." {...a('message')} />
            {err('message')}
          </div>
          <div className="hp" aria-hidden="true">
            <label htmlFor="company_site">Jangan diisi</label>
            <input id="company_site" name="company_site" tabIndex={-1} autoComplete="off" />
          </div>
          <div className="field--full" style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn--accent" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Mengirim…' : 'Kirim brief'} <Arrow />
            </button>
            <span className="muted" style={{ fontSize: 'var(--s-xs)' }}>Data kamu hanya dipakai untuk menghubungimu soal proyek ini.</span>
          </div>
          {status === 'error' && (
            <div className="field--full" role="alert" style={{ padding: 18, borderRadius: 'var(--radius)', background: 'var(--paper-2)' }}>
              <p>Maaf, brief belum terkirim karena gangguan jaringan. Kirim lewat WhatsApp saja — isinya sudah kami siapkan:</p>
              <a className="btn" style={{ marginTop: 12 }} href={waLink(summary(new FormData(form.current)))} target="_blank" rel="noopener" onClick={() => track('click_whatsapp', { source: 'brief-fallback' })}>
                Kirim via WhatsApp <Arrow />
              </a>
            </div>
          )}
        </form>

        <aside style={{ gridColumn: 'span 12' }} className="rv">
          <hr className="rule" style={{ marginBottom: 40 }} />
          <div className="promises">
            <div className="promise" style={{ borderColor: 'var(--line)' }}>
              <span className="muted" style={{ fontSize: 'var(--s-xs)' }}>WHATSAPP</span>
              <p style={{ marginTop: 8 }}><a className="link-u" href={waLink()} target="_blank" rel="noopener">Chat langsung</a></p>
            </div>
            <div className="promise" style={{ borderColor: 'var(--line)' }}>
              <span className="muted" style={{ fontSize: 'var(--s-xs)' }}>EMAIL</span>
              <p style={{ marginTop: 8 }}><a className="link-u" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
            </div>
            <div className="promise" style={{ borderColor: 'var(--line)' }}>
              <span className="muted" style={{ fontSize: 'var(--s-xs)' }}>INSTAGRAM</span>
              <p style={{ marginTop: 8 }}><a className="link-u" href={`https://instagram.com/${SITE.instagram}`} target="_blank" rel="noopener">@{SITE.instagram}</a></p>
            </div>
            <div className="promise" style={{ borderColor: 'var(--line)' }}>
              <span className="muted" style={{ fontSize: 'var(--s-xs)' }}>JAM KERJA</span>
              <p style={{ marginTop: 8 }}>{SITE.hours}</p>
            </div>
          </div>
        </aside>
      </section>
    </>
  )
}

export function Thanks() {
  useMeta({ title: 'Terima kasih', path: '/terima-kasih' })
  return (
    <section className="notfound">
      <p className="eyebrow">Brief terkirim</p>
      <h1 className="h1">Terima kasih, <span className="serif accent">kita mulai dari sini.</span></h1>
      <p className="muted">Kami akan menghubungimu lewat WhatsApp dalam 1 hari kerja dengan rekomendasi paket dan timeline. Kalau tidak sabar, chat saja sekarang.</p>
      <div className="hero__ctas" style={{ justifyContent: 'center' }}>
        <WaButton source="thanks">Chat sekarang</WaButton>
        <Link to="/portofolio" className="btn btn--ghost">Lihat portofolio <Arrow /></Link>
      </div>
    </section>
  )
}
