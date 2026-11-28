// ⚠️ Ganti nilai kontak di bawah dengan data asli Raxiem Studio sebelum live.
export const SITE = {
  name: 'Raxiem Studio',
  url: 'https://raxiemstudio.com',
  whatsapp: '6281234567890', // TODO: nomor WhatsApp asli (format 62…, tanpa + / spasi)
  email: 'halo@raxiemstudio.com', // TODO: email asli
  instagram: 'raxiemstudio', // TODO: username Instagram asli
  hours: 'Senin–Jumat, 09.00–18.00 WIB',
  area: 'Melayani klien di seluruh Indonesia',
}

export const waLink = (message = 'Halo Raxiem Studio, saya mau konsultasi gratis soal logo/website.') =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`

export const track = (event, params = {}) => {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') window.gtag('event', event, params)
}

export const rupiah = (n) => 'Rp' + n.toLocaleString('id-ID')
