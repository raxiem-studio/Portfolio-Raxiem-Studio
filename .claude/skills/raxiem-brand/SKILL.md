---
name: raxiem-brand
description: Identitas brand Raxiem Studio (palet, font, nada bicara, positioning). Pakai setiap kali membuat atau mereview apa pun untuk Raxiem Studio, misalnya desain, website, kode UI, konten, proposal, atau deck, supaya warna, font, dan suara brand konsisten.
---

# Raxiem Studio: Brand Guidelines

Brand Raxiem adalah sumber kebenaran untuk semua output Raxiem. Kalau skill lain (misalnya ui-ux-pro-max, frontend-design, atau theme-factory) menyarankan palet, font, atau gaya yang berbeda, **brand ini yang menang**. Ambil aturan UX, aksesibilitas, dan pola layout dari skill lain, tapi jangan identitas visualnya.

## Positioning
- **Studio:** Strategic Digital Product Design Studio, independen, berbasis di Indonesia
- **Tagline:** Understand Before Design
- **Filosofi:** Understand Before Design · Better Decisions Before Better Solutions
- **Core statement:** Raxiem Studio does not simply sell design. It helps businesses understand problems, make better decisions, and build meaningful digital solutions.
- **Layanan:** UI/UX Design (mobile app, web app, dashboard, design system) · Website Design (company profile, landing page, business website, portfolio) · Branding (logo, brand identity, visual identity system) · Digital Products (UI kit, template, aset desain; masih dipertimbangkan)
- **Target:** UMKM yang sedang berkembang, bisnis lokal, startup tahap awal, startup digital dan perusahaan yang butuh produk digital

## Warna
| Token | Nama | Hex | Peran |
|---|---|---|---|
| `--rx-signal-blue` | Signal Blue | #0057FF | Primary, CTA, link, aksen utama |
| `--rx-depth-navy` | Depth Navy | #001A4D | Section gelap, hero premium, heading di atas terang |
| `--rx-clarity-blue` | Clarity Blue | #4DA3FF | Aksen sekunder, hover, ilustrasi, info |
| `--rx-canvas-mist` | Canvas Mist | #E6F0FF | Background lembut, card, highlight |
| `--rx-ground-ink` | Ground Ink | #0D111D | Teks utama, background dark mode |
| `--rx-blank-page` | Blank Page | #FFFFFF | Background dasar, teks di atas gelap |

Proporsi default: sekitar 60% Blank Page/Canvas Mist, 25% Ground Ink/Depth Navy, 10% Signal Blue, 5% Clarity Blue. Signal Blue itu "sinyal". Pakai seperlunya agar tetap menarik perhatian.

Aturan kontras (WCAG AA, teks normal butuh ≥4.5:1):
- Signal Blue di atas Blank Page lolos untuk teks dan tombol. Teks putih di atas tombol Signal Blue juga lolos.
- Clarity Blue di atas putih **tidak** lolos untuk teks kecil. Pakai hanya untuk aksen, ikon besar, atau teks ≥24px.
- Clarity Blue di atas Depth Navy atau Ground Ink lolos.
- Signal Blue di atas Depth Navy **tidak** lolos untuk teks (3.0:1). Di section gelap, pakai Clarity Blue sebagai aksen teks.
- Teks body selalu Ground Ink di atas terang, atau Blank Page di atas gelap.
Kalau ragu, hitung rasionya. Jangan menebak.

Warna status (error, sukses, warning) bukan bagian brand. Kalau dibutuhkan, tambahkan sebagai token semantik terpisah (`--rx-error`, dst.) dan jangan dipakai sebagai warna dekorasi.

## Tipografi
- **Host Grotesk** (primary): logo, heading H1–H4, angka besar. Weight 500–700. Letter-spacing sedikit rapat (−1% sampai −2%) untuk heading besar.
- **Plus Jakarta Sans** (secondary): body, UI, tombol, label, form. Weight 400–600. Body 16px, line-height 1.5–1.6.
- Fallback: `system-ui, -apple-system, "Segoe UI", sans-serif`.
- Keduanya dari Google Fonts:
  `https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap`

## Token dasar (CSS)
```css
:root {
  --rx-signal-blue: #0057FF;
  --rx-depth-navy: #001A4D;
  --rx-clarity-blue: #4DA3FF;
  --rx-canvas-mist: #E6F0FF;
  --rx-ground-ink: #0D111D;
  --rx-blank-page: #FFFFFF;

  --rx-color-primary: var(--rx-signal-blue);
  --rx-color-bg: var(--rx-blank-page);
  --rx-color-surface: var(--rx-canvas-mist);
  --rx-color-text: var(--rx-ground-ink);
  --rx-color-inverse-bg: var(--rx-depth-navy);

  --rx-font-display: "Host Grotesk", system-ui, sans-serif;
  --rx-font-body: "Plus Jakarta Sans", system-ui, sans-serif;
}
```
Komponen hanya memakai token semantik (`--rx-color-*`), bukan hex mentah.

## Gaya visual
- Bersih, struktural, dan tenang. Ruang kosong yang lega dan grid yang terlihat rapi, karena studionya menjual kejelasan.
- Biru dipakai sebagai sinyal keputusan (CTA, highlight insight), bukan sebagai wallpaper.
- Hindari gradient ungu-pink, glassmorphism berlebihan, emoji sebagai ikon, dan ilustrasi stok 3D yang generik.
- Ikon: line icon yang konsisten (misalnya Lucide), stroke 1.5–2px.

## Nada bicara
- Tenang, jelas, dan berbasis alasan. Tunjukkan proses berpikir, jangan hanya hasil.
- Bahasa Indonesia yang profesional tapi tidak kaku untuk UMKM dan bisnis lokal. Bahasa Inggris boleh untuk tagline atau istilah desain yang sudah lazim.
- Utamakan kata kerja dan masalah client daripada pujian diri. Contohnya "Kami bantu memetakan masalah sebelum mendesain", bukan "Studio desain terbaik dan terpercaya".
- Hindari jargon kosong ("next-level", "game changer", "solusi inovatif").

## Checklist sebelum menyerahkan
- [ ] Warna hanya dari palet di atas (plus token status kalau perlu)
- [ ] Heading Host Grotesk, body/UI Plus Jakarta Sans
- [ ] Kontras teks ≥4.5:1 sudah dicek
- [ ] Signal Blue dipakai untuk aksi/sorotan, bukan dekorasi masif
- [ ] Copy menjelaskan masalah, alasan, dan hasil, sesuai "Understand Before Design"
