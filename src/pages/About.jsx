import { Lines, Mark, Cta } from '../components/ui'
import { useMeta } from '../lib/meta'

const VALUES = [
  ['Jujur soal harga', 'Harga tertulis di website dan di penawaran. Tidak ada biaya tersembunyi di tengah jalan.'],
  ['Jujur soal portofolio', 'Karya konsep kami beri label jelas. Kepercayaan dibangun dari keterbukaan, bukan klaim.'],
  ['Selesai tepat waktu', 'Timeline tertulis di hari pertama, lengkap dengan tanggal setiap tahap.'],
  ['Kamu bisa mandiri', 'Kami ajari cara update website sendiri. Kamu tidak bergantung pada kami selamanya.'],
]

export default function About() {
  useMeta({ title: 'Tentang Kami', path: '/tentang', description: 'Raxiem Studio adalah studio desain logo dan website yang fokus membantu UMKM dan brand lokal tampil profesional.' })
  return (
    <>
      <header className="phead wrap">
        <p className="eyebrow rv">Tentang Raxiem</p>
        <Lines as="h1" className="h1" lines={['Studio kecil', <>untuk usaha yang <span className="serif">baru mulai.</span></>]} />
      </header>
      <section className="wrap" style={{ paddingBottom: 'var(--section)' }}>
        <div className="case-block" style={{ borderTop: '1px solid var(--line)' }}>
          <Mark className="rv" title="" />
          <div style={{ display: 'grid', gap: 22 }}>
            <p className="lead rv" style={{ maxWidth: '36ch' }}>
              Banyak UMKM punya produk yang bagus, tapi tampil seadanya di internet — logo dari aplikasi gratis, tanpa website, harga yang hanya bisa ditanya lewat DM.
            </p>
            <p className="muted rv">
              Raxiem Studio lahir untuk menutup jarak itu. Kami percaya usaha kecil berhak tampil sama rapinya dengan brand besar, dengan harga yang masuk akal dan proses yang tidak membingungkan. Karena itu kami fokus pada dua hal saja — logo dan website — dan mengerjakannya dengan sungguh-sungguh.
            </p>
            <p className="muted rv">
              Huruf R di logo kami dibangun dari grid, lingkaran, dan satu titik oranye. Titik itu adalah ide: hal kecil yang membuat sebuah brand diingat. Itu juga yang kami cari di setiap proyek.
            </p>
          </div>
        </div>
        <div className="case-block">
          <h2 className="h3 rv">Visi</h2>
          <p className="lead rv" style={{ maxWidth: '36ch' }}>Menjadi studio pertama yang terpikir ketika UMKM Indonesia ingin go-digital dengan serius.</p>
        </div>
        <div className="case-block">
          <h2 className="h3 rv">Misi</h2>
          <ul className="rv" style={{ display: 'grid', gap: 10, paddingLeft: '1.1em' }}>
            <li>Membuat logo dan website berkualitas agensi dengan harga yang terjangkau UMKM.</li>
            <li>Menjalankan proses yang transparan: harga, timeline, dan revisi tertulis di awal.</li>
            <li>Membuat klien mandiri lewat pendampingan dan tutorial.</li>
          </ul>
        </div>
      </section>
      <section className="section dark">
        <div className="wrap">
          <p className="eyebrow rv">Nilai kerja</p>
          <h2 className="h1 rv" style={{ marginTop: 14 }}>Empat hal yang <span className="serif accent">tidak kami tawar.</span></h2>
          <div className="promises" style={{ marginTop: 'clamp(40px,6vw,90px)' }}>
            {VALUES.map(([h, t], i) => (
              <div key={h} className="promise rv" style={{ '--d': `${i * 0.08}s` }}>
                <span className="accent" style={{ fontSize: 'var(--s-sm)' }}>0{i + 1}</span>
                <h3 className="h3" style={{ margin: '10px 0' }}>{h}</h3>
                <p className="muted" style={{ fontSize: 'var(--s-sm)' }}>{t}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Cta />
    </>
  )
}
