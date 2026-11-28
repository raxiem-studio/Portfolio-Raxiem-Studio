export const SERVICES = [
  {
    slug: 'desain-logo',
    no: '01',
    title: 'Desain Logo',
    short: 'Identitas yang langsung dikenali, dari papan nama sampai foto profil Instagram.',
    lead: 'Logo bukan sekadar gambar cantik. Logo yang baik terbaca di ukuran 32 px, tetap kuat dalam hitam-putih, dan terasa seperti usahamu.',
    from: 499000,
    duration: '3–10 hari kerja',
    revisions: 'Hingga 5x revisi',
    deliverables: [
      'Riset singkat pesaing & moodboard',
      '2–4 konsep logo awal',
      'File master AI / SVG / PDF + PNG transparan',
      'Versi warna, hitam-putih, dan ikon',
      'Panduan penggunaan singkat (paket Premium)',
    ],
    steps: ['Brief & moodboard', 'Sketsa & konsep', 'Revisi terarah', 'File final & panduan'],
    work: ['senja-seduh', 'bolu-ranah', 'tenun-lane'],
  },
  {
    slug: 'pembuatan-website',
    no: '02',
    title: 'Pembuatan Website',
    short: 'Website cepat di HP, gampang di-update, dan mengarahkan pengunjung ke WhatsApp.',
    lead: 'Mayoritas calon pelangganmu membuka website dari HP dengan sinyal 4G biasa. Kami membangun website yang tampil dalam hitungan detik dan langsung menjawab: apa, berapa, di mana.',
    from: 1499000,
    duration: '5–30 hari kerja',
    revisions: '2–3x revisi',
    deliverables: [
      'Desain responsif, mobile-first',
      'Domain .com / .id + hosting 1 tahun',
      'Tombol WhatsApp & formulir kontak',
      'SEO dasar + Google Maps',
      'Video tutorial update konten sendiri',
      'Garansi bug 30 hari',
    ],
    steps: ['Struktur halaman', 'Desain tampilan', 'Development & isi konten', 'Live & pelatihan'],
    work: ['lumi-skin', 'ruangkerja', 'sekar-wening'],
  },
  {
    slug: 'paket-bundling',
    no: '03',
    title: 'Paket Bundling',
    short: 'Logo + website + Google Business Profile dalam satu pintu, lebih hemat.',
    lead: 'Satu tim, satu timeline, satu tagihan. Logo dan website dirancang bersamaan sehingga warna, huruf, dan nadanya konsisten sejak hari pertama.',
    from: 1799000,
    duration: '7–21 hari kerja',
    revisions: 'Mengikuti paket',
    deliverables: [
      'Semua isi paket logo & website pilihanmu',
      'Setup Google Business Profile',
      'Satu timeline tertulis di awal',
      'Hemat hingga Rp999.000',
    ],
    steps: ['Konsultasi', 'Logo', 'Website', 'Serah terima'],
    work: ['senja-seduh', 'lumi-skin', 'bolu-ranah'],
  },
]

export const ADDONS = [
  ['Halaman tambahan', 'Rp300.000 / halaman'],
  ['Maintenance & update konten', 'Rp250.000 / bulan'],
  ['Perpanjangan domain + hosting', 'Mulai Rp600.000 / tahun'],
  ['Desain 10 template post Instagram', 'Rp500.000'],
  ['Copywriting website', 'Rp150.000 / halaman'],
  ['Revisi ekstra di luar paket', 'Rp100.000 / revisi'],
  ['Express (selesai 50% lebih cepat)', '+30% dari harga paket'],
]

export const PRICING = {
  logo: {
    label: 'Desain Logo',
    plans: [
      { name: 'Logo Basic', price: 499000, duration: '3 hari kerja', revisions: '2x revisi', features: ['2 konsep logo', 'File PNG & JPG', 'Versi warna'] },
      { name: 'Logo Standard', price: 999000, popular: true, duration: '5 hari kerja', revisions: '3x revisi', features: ['3 konsep logo', 'File master AI / SVG / PDF', 'Versi warna & hitam-putih', 'Ikon untuk media sosial'] },
      { name: 'Logo Premium + Brand Kit', price: 2499000, duration: '7–10 hari kerja', revisions: '5x revisi', features: ['4 konsep logo', 'Mini brand guideline', 'Desain kartu nama', 'Template post Instagram'] },
    ],
  },
  web: {
    label: 'Website',
    plans: [
      { name: 'Landing Page', price: 1499000, duration: '5 hari kerja', revisions: '2x revisi', features: ['1 halaman responsif', 'Tombol WhatsApp', 'Domain .com/.id + hosting 1 tahun'] },
      { name: 'Company Profile', price: 3499000, popular: true, duration: '10 hari kerja', revisions: '3x revisi', features: ['Hingga 5 halaman', 'Formulir kontak', 'SEO dasar + Google Maps', 'Domain + hosting 1 tahun'] },
      { name: 'Business Pro', price: 6999000, duration: '14–21 hari kerja', revisions: '3x revisi', features: ['Hingga 10 halaman', 'Blog / CMS', 'Google Analytics', 'Pelatihan update konten'] },
      { name: 'Toko Online', price: 8999000, from: true, duration: '21–30 hari kerja', revisions: '3x revisi', features: ['Katalog produk & keranjang', 'Cek ongkir', 'Payment gateway'] },
    ],
  },
  bundle: {
    label: 'Bundling',
    plans: [
      { name: 'Starter UMKM', price: 1799000, save: 199000, duration: '±7 hari kerja', revisions: 'Sesuai paket', features: ['Logo Basic', 'Landing Page', 'Setup Google Business Profile'] },
      { name: 'Go Digital', price: 3999000, save: 499000, popular: true, duration: '±14 hari kerja', revisions: 'Sesuai paket', features: ['Logo Standard', 'Company Profile 5 halaman', 'Domain + hosting 1 tahun'] },
      { name: 'Brand Launch', price: 8499000, save: 999000, duration: '±21 hari kerja', revisions: 'Sesuai paket', features: ['Logo Premium + Brand Kit', 'Business Pro 10 halaman', 'Pelatihan update konten'] },
    ],
  },
}
