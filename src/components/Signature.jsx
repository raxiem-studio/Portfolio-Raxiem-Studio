import { useLayoutEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, useReducedMotion } from '../lib/motion'
import { R_PATH } from './ui'

// Draft R (leg too upright) → final R. Same command structure so we can lerp numbers.
const DRAFT = 'M80 60H220A70 70 0 0 1 220 200H210L276 340H204L140 200V340H80ZM140 110H215A20 20 0 0 1 215 150H140Z'
const nums = (d) => d.match(/-?\d+(\.\d+)?/g).map(Number)
const A = nums(DRAFT), B = nums(R_PATH)
const lerpPath = (t) => {
  let i = 0
  return DRAFT.replace(/-?\d+(\.\d+)?/g, () => {
    const v = A[i] + (B[i] - A[i]) * t
    i++
    return +v.toFixed(2)
  })
}

const STEPS = [
  { no: '01', title: 'Konsultasi', day: 'Hari 1', text: 'Ngobrol 15 menit soal usahamu, pelanggan, dan rasa yang ingin ditampilkan. Kami susun brief dan moodboard.' },
  { no: '02', title: 'Desain', day: 'Hari 2–4', text: 'Konsep dibangun di atas grid — bukan asal gambar. Setiap lengkung punya alasan, setiap ukuran punya ritme.' },
  { no: '03', title: 'Revisi', day: 'Hari 5–6', text: 'Masukanmu kami terapkan dengan terarah. Jumlah revisi tertulis di awal, jadi tidak ada yang molor.' },
  { no: '04', title: 'Serah terima', day: 'Hari 7', text: 'File master SVG, PDF, dan PNG siap pakai — dari papan nama sampai foto profil Instagram. Milikmu sepenuhnya.' },
]

const GRID = Array.from({ length: 21 }, (_, i) => i * 20)
const KEY_X = [80, 140, 210, 290, 320]
const KEY_Y = [60, 110, 150, 200, 340]

/** The construction drawing. `stage` renders a fixed frame (reduced motion); omit for animated mode. */
function Drawing({ stage, refs = {} }) {
  const s = stage ?? 0
  const show = (cond) => (stage === undefined ? undefined : cond ? 1 : 0)
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true">
      <g ref={refs.grid} opacity={stage === undefined ? undefined : [1, 0.45, 0.3, 0][s]}>
        {GRID.map((v) => (
          <g key={v} stroke="var(--line)" strokeWidth="0.6">
            <line x1={v} y1="0" x2={v} y2="400" />
            <line x1="0" y1={v} x2="400" y2={v} />
          </g>
        ))}
        {KEY_X.map((x) => <line key={'x' + x} x1={x} y1="20" x2={x} y2="380" stroke="var(--accent)" strokeWidth="0.7" strokeDasharray="3 4" />)}
        {KEY_Y.map((y) => <line key={'y' + y} x1="20" y1={y} x2="380" y2={y} stroke="var(--accent)" strokeWidth="0.7" strokeDasharray="3 4" />)}
      </g>
      <g ref={refs.guides} fill="none" stroke="var(--ink)" strokeWidth="0.8" opacity={stage === undefined ? undefined : [1, 0.5, 0.35, 0][s]}>
        <circle cx="220" cy="130" r="70" pathLength="1" strokeDasharray="1" />
        <circle cx="215" cy="130" r="20" pathLength="1" strokeDasharray="1" />
        <circle cx="322" cy="92" r="24" pathLength="1" strokeDasharray="1" />
        <line x1="210" y1="200" x2="320" y2="340" pathLength="1" strokeDasharray="1" />
      </g>
      <g ref={refs.notes} fontFamily="var(--f-serif)" fontStyle="italic" fontSize="17" fill="var(--ink)" opacity={show(s === 0)}>
        <text x="236" y="252">hangat, tapi tegas</text>
        <text x="18" y="38">mudah diingat</text>
        <text x="250" y="386">terbaca di 32px</text>
        <path d="M232 246c-14-6-22-14-26-26" fill="none" stroke="var(--ink)" strokeWidth="1" />
      </g>
      <path
        ref={refs.outline}
        d={s >= 2 ? R_PATH : DRAFT}
        fill="none"
        stroke="var(--ink)"
        strokeWidth="2"
        pathLength="1"
        strokeDasharray="1"
        strokeDashoffset={stage === undefined ? undefined : s >= 1 ? 0 : 1}
        opacity={stage === undefined ? undefined : s === 3 ? 0 : 1}
      />
      <path ref={refs.fill} d={R_PATH} fill="var(--ink)" fillRule="evenodd" opacity={show(s === 3)} />
      <g ref={refs.marks} fill="none" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" opacity={show(s === 2)}>
        <ellipse cx="252" cy="272" rx="52" ry="80" transform="rotate(-24 252 272)" pathLength="1" strokeDasharray="1" />
        <path d="M300 214c20-6 38-2 52 10m-10-14 10 14-16 4" pathLength="1" strokeDasharray="1" />
        <text x="300" y="200" fill="var(--accent)" stroke="none" fontFamily="var(--f-serif)" fontStyle="italic" fontSize="17">lebih miring</text>
      </g>
      <circle ref={refs.dot} cx="322" cy="92" r="24" fill="var(--accent)" opacity={show(s === 3)} />
      <g ref={refs.tags} fontFamily="var(--f-sans)" fontSize="11" fontWeight="600" opacity={show(s === 3)}>
        {['SVG', 'PDF', 'PNG'].map((t, i) => (
          <g key={t} transform={`translate(${80 + i * 62} 362)`}>
            <g className="sig__tag">
              <rect width="52" height="24" rx="12" fill="none" stroke="var(--ink)" />
              <text x="26" y="16" textAnchor="middle" fill="var(--ink)">{t}</text>
            </g>
          </g>
        ))}
      </g>
    </svg>
  )
}

export default function Signature() {
  const reduced = useReducedMotion()
  const root = useRef(null)
  const pin = useRef(null)
  const bar = useRef(null)
  const refs = {
    grid: useRef(null), guides: useRef(null), notes: useRef(null), outline: useRef(null),
    fill: useRef(null), marks: useRef(null), dot: useRef(null), tags: useRef(null),
  }
  const [active, setActive] = useState(0)

  useLayoutEffect(() => {
    if (reduced) return
    const r = Object.fromEntries(Object.entries(refs).map(([k, v]) => [k, v.current]))
    const guides = r.guides.children
    const marks = r.marks.querySelectorAll('ellipse, path')
    const morph = { t: 0 }

    const ctx = gsap.context(() => {
      gsap.set(r.grid, { opacity: 0 })
      gsap.set(guides, { strokeDashoffset: 1 })
      gsap.set([r.notes, r.fill, r.marks, r.tags], { opacity: 0 })
      gsap.set(r.outline, { strokeDashoffset: 1, attr: { d: lerpPath(0) } })
      gsap.set(marks, { strokeDashoffset: 1 })
      gsap.set(r.dot, { opacity: 0, y: -260 })
      const tagEls = r.tags.querySelectorAll('.sig__tag')
      gsap.set(tagEls, { y: 12 })

      const tl = gsap.timeline({ defaults: { ease: 'none' } })
      // 0–1 Konsultasi
      tl.to(r.grid, { opacity: 1, duration: 0.35 }, 0)
        .to(guides, { strokeDashoffset: 0, duration: 0.5, stagger: 0.1 }, 0.15)
        .to(r.notes, { opacity: 1, duration: 0.25 }, 0.45)
      // 1–2 Desain
        .to(r.notes, { opacity: 0, duration: 0.2 }, 1.05)
        .to(r.outline, { strokeDashoffset: 0, duration: 0.85, ease: 'power1.inOut' }, 1.05)
        .to(r.grid, { opacity: 0.45, duration: 0.4 }, 1.3)
      // 2–3 Revisi
        .to(r.marks, { opacity: 1, duration: 0.05 }, 2.0)
        .to(marks, { strokeDashoffset: 0, duration: 0.35, stagger: 0.1 }, 2.0)
        .to(morph, { t: 1, duration: 0.45, ease: 'power2.inOut', onUpdate: () => r.outline.setAttribute('d', lerpPath(morph.t)) }, 2.4)
        .to(r.marks, { opacity: 0, duration: 0.2 }, 2.8)
      // 3–4 Serah terima
        .to(r.fill, { opacity: 1, duration: 0.4 }, 3.0)
        .to([r.grid, r.guides, r.outline], { opacity: 0, duration: 0.35 }, 3.05)
        .to(r.dot, { opacity: 1, duration: 0.05 }, 3.35)
        .to(r.dot, { y: 0, duration: 0.35, ease: 'bounce.out' }, 3.35)
        .to(r.tags, { opacity: 1, duration: 0.1 }, 3.65)
        .to(tagEls, { y: 0, duration: 0.25, stagger: 0.05, ease: 'power2.out' }, 3.65)
        .to({}, { duration: 0.1 }, 3.9)

      const mm = gsap.matchMedia()
      mm.add({ desk: '(min-width: 901px)', mob: '(max-width: 900px)' }, (c) => {
        ScrollTrigger.create({
          trigger: pin.current,
          start: 'top top',
          end: c.conditions.desk ? '+=320%' : '+=240%',
          pin: true,
          scrub: 0.6,
          animation: tl,
          onUpdate: (self) => {
            const p = self.progress
            bar.current.style.transform = `scaleX(${p})`
            setActive(Math.min(3, Math.floor(p * 4 * 0.999)))
          },
        })
      })
    }, root)
    return () => ctx.revert()
  }, [reduced])

  const head = (
    <div className="sig__head">
      <p className="eyebrow">Cara kami bekerja</p>
      <h2 className="h2" style={{ marginTop: 14 }}>
        Tujuh hari, <span className="serif accent">satu huruf.</span>
      </h2>
    </div>
  )

  if (reduced) {
    return (
      <section className="sig sig--static section wrap" aria-labelledby="sig-t">
        <div id="sig-t">{head}</div>
        <div className="sig__frames">
          {STEPS.map((s, i) => (
            <figure key={s.no}>
              <Drawing stage={i} />
              <figcaption>
                <b>{s.no} {s.title}</b> · <span className="muted">{s.day}</span>
                <br />
                <span className="muted">{s.text}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    )
  }

  return (
    <section ref={root} className="sig" aria-label="Proses kerja Raxiem Studio dalam 7 hari">
      <div ref={pin} className="sig__pin wrap">
        <div>
          {head}
          <ol className="sig__steps" style={{ listStyle: 'none', padding: 0 }}>
            {STEPS.map((s, i) => (
              <li key={s.no} className={`sig__step ${i === active ? 'is-active' : ''}`} aria-current={i === active ? 'step' : undefined}>
                <span className="no">{s.no}</span>
                <h3>
                  {s.title} <small>{s.day}</small>
                </h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="sig__canvas">
          <div className="sig__day" aria-hidden="true">
            Hari
            <b>{['1', '2–4', '5–6', '7'][active]}</b>
          </div>
          <Drawing refs={refs} />
          <div className="sig__progress" aria-hidden="true"><i ref={bar} /></div>
        </div>
      </div>
    </section>
  )
}
