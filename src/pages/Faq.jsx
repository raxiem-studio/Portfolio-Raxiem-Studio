import { useEffect } from 'react'
import { Lines, Cta } from '../components/ui'
import { FAQ } from '../data/faq'
import { useMeta } from '../lib/meta'

export default function Faq() {
  useMeta({ title: 'FAQ', path: '/faq', description: 'Pertanyaan umum soal pembayaran, revisi, durasi, domain & hosting, kepemilikan file, garansi, dan refund.' })

  useEffect(() => {
    const s = document.createElement('script')
    s.type = 'application/ld+json'
    s.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    })
    document.head.appendChild(s)
    return () => s.remove()
  }, [])

  return (
    <>
      <header className="phead wrap">
        <p className="eyebrow rv">FAQ</p>
        <Lines as="h1" className="h1" lines={['Pertanyaan yang', <><span className="serif">sering</span> ditanyakan.</>]} />
      </header>
      <section className="wrap faq" style={{ paddingBottom: 'var(--section)', maxWidth: 1100, marginInline: 'auto' }}>
        {FAQ.map(([q, a], i) => (
          <details key={q} className="rv" open={i === 0}>
            <summary>{q}<i aria-hidden="true" /></summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
      <Cta title={['Masih ada', <>yang <span className="serif">bingung?</span></>]} text="Tanya langsung saja. Kami balas di jam kerja, biasanya dalam hitungan menit." />
    </>
  )
}
