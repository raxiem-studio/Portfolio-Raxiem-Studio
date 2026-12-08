// Pengaturan halaman "sedang dibangun".
// Mode ini aktif secara default. Untuk menampilkan website lengkap lagi,
// set environment variable VITE_MAINTENANCE=false (di .env atau di Cloudflare Pages).
export const MAINTENANCE = import.meta.env.VITE_MAINTENANCE !== 'false'

export const CONTACT = {
  instagram: 'raxiem.studio',
  email: 'raxiemstudio@gmail.com',
}
