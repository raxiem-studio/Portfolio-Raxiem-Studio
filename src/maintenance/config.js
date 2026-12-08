// Pengaturan landing page Raxiem Studio (mode MAINTENANCE).
// Mode ini aktif secara default. Untuk menampilkan website lengkap yang lama,
// set environment variable VITE_MAINTENANCE=false (di .env atau di Cloudflare Pages).
export const MAINTENANCE = import.meta.env.VITE_MAINTENANCE !== 'false'

export const CONTACT = {
  instagram: 'raxiem.studio',
  threads: 'raxiem.studio', // Threads memakai username yang sama dengan Instagram
  linkedin: 'https://www.linkedin.com/company/raxiemstudio',
  email: 'raxiemstudio@gmail.com',
  whatsapp: '628218283788',
}

export const WA_MESSAGE = "Hi Raxiem Studio, I'd like to discuss a project."

export const waLink = (text = WA_MESSAGE) =>
  `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`
