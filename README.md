# Raxiem Studio — Website

React (Vite) + GSAP + Lenis, di-deploy ke **Cloudflare Pages**. Konsep & art direction: lihat [CONCEPT.md](CONCEPT.md).

## Mode "sedang dibangun" (aktif sekarang)
Selama redesign, semua alamat menampilkan halaman pemberitahuan dengan animasi pembuka (`src/maintenance/`).
- Logo diambil dari Google Drive: Asset Raxiem > 01. Logo > raxiem-logo-export (primary lockup).
- Kontak di halaman ini diatur di `src/maintenance/config.js`.
- Untuk menampilkan website lengkap lagi: set environment variable `VITE_MAINTENANCE=false`
  (Cloudflare Pages > Settings > Environment variables, lalu deploy ulang).

## Jalankan lokal
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # hasil di dist/
```

## Sebelum live — wajib diganti
- `src/data/site.js` → nomor WhatsApp, email, Instagram asli.
- `public/og.png` → gambar share 1200×630 (belum ada; dipakai saat link dibagikan di WhatsApp/IG).
- Domain di `index.html`, `public/sitemap.xml`, `public/robots.txt` kalau bukan `raxiemstudio.com`.
- Proyek di `src/data/projects.js` masih *Concept Project* — ganti dengan klien asli begitu ada izin publikasi.
- Google Analytics 4: tambahkan tag gtag di `index.html`; event `click_whatsapp`, `select_package`, `submit_brief` sudah dikirim otomatis.

## Deploy ke Cloudflare Pages
1. Push repo ke GitHub, lalu Cloudflare Dashboard → Workers & Pages → Create → Pages → hubungkan repo.
2. Build command `npm run build`, output directory `dist`.
3. Settings → Environment variables (untuk formulir brief, `functions/api/brief.js`):
   - `RESEND_API_KEY` — API key dari resend.com
   - `BRIEF_TO` — email penerima brief
   - `BRIEF_FROM` — pengirim terverifikasi, mis. `Raxiem Brief <brief@raxiemstudio.com>`
4. `public/_redirects` sudah mengatur SPA routing; `public/_headers` mengatur cache & header keamanan.

Jika formulir gagal terkirim, pengunjung otomatis ditawari mengirim brief yang sama lewat WhatsApp.
