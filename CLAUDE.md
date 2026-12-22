# Raxiem Studio Website: aturan untuk Claude Code

Website resmi Raxiem Studio, sebuah *Strategic Digital Product Design Studio* (UI/UX, website, branding). Tagline: **Understand Before Design**.
Live: https://raxiemstudio.pages.dev/ (Cloudflare Pages, build `npm run build`, output `dist/`).

## Status saat ini (Des 2026)
- Mode maintenance AKTIF: semua route menampilkan `src/maintenance/ComingSoon.jsx`. Jangan matikan (`VITE_MAINTENANCE=false`) tanpa izin founder.
- `src/pages/`, `src/components/`, `src/styles/global.css`, `CONCEPT.md` = **website v1 lama** (krem #F1ECE2, oranye #E8461E, Bricolage Grotesque, "7 hari untuk UMKM"). Itu arah lama dan **bukan acuan desain**. Jangan dipakai sebagai referensi gaya. Struktur data (`src/data/`), routing, `functions/api/brief.js`, `public/_headers`, dan `public/_redirects` boleh dipakai ulang kalau masih relevan.
- Arah baru terlihat di `src/maintenance/maintenance.css`: bg #F5F5F7, ink #1D1D1F, royal #0057FF, header pill kaca, radius besar, easing cubic-bezier(.22,1,.36,1).

## Sumber kebenaran desain
1. **Figma "Company Profile"**: https://www.figma.com/design/Vel59oOcOqqwmUuMV9nt9V/Company-Profile
   - Halaman `↳ Style Guide` = token (Variables, Text Styles, Effect Styles).
   - Halaman `↳ Design System` = komponen.
   - Halaman `↳ Wireframe` = moodboard (baca saja).
   Ambil nilai lewat Figma MCP (`get_variable_defs`, `get_design_context`). Jangan menebak angka. Load skill `figma-design-to-code` sebelum `get_design_context`.
2. Skill `raxiem-brand` untuk palet, font, dan voice.
3. Kalau Figma dan kode berbeda, **Figma yang menang**, lalu laporkan perbedaannya.

## Aturan kode
- Stack: React 19 + Vite + react-router + GSAP + Lenis. Jangan ganti stack tanpa diskusi.
- Semua warna, spacing, radius, shadow, dan tipografi dari **token CSS** (`src/styles/tokens.css`, dibuat dari Figma). Tidak boleh ada hex atau angka mentah di komponen.
- Ukuran dan spacing berasal dari skala atau rumus yang konsisten (mis. kelipatan 4/8, type scale dengan rasio tetap). Bukan angka acak.
- Font: Host Grotesk (heading), Plus Jakarta Sans (body/UI) via `@fontsource`. Bricolage Grotesque dan Instrument Serif dihapus setelah halaman lama diganti.
- Aksesibilitas wajib: HTML semantik, focus terlihat, kontras ≥4.5:1, target sentuh ≥44px, alt text, `prefers-reduced-motion`.
- Copy website berbahasa **Inggris**, bercerita, tidak terdengar seperti AI, dan tanpa tanda pisah panjang (em dash).
- Jangan mengarang testimoni, angka hasil, atau nama client. Portofolio yang ada berlabel *Concept Project*.
- Kontak resmi ada di `src/maintenance/config.js` (WhatsApp 628218283788, raxiemstudio@gmail.com, @raxiem.studio). Pakai satu sumber ini.

## Commit & atribusi
- JANGAN menambahkan baris `Co-Authored-By: Claude ...`, `Claude-Session: ...`, atau "Generated with Claude Code" di commit message maupun deskripsi PR. Pemilik repo tidak ingin Claude tercatat sebagai kontributor.
- Commit message ditulis singkat dalam bahasa Indonesia, menjelaskan apa yang berubah dan alasannya.

## Cara kerja
- Pakai skill yang relevan setiap kali (ui-consistency, frontend-design, vercel-react-best-practices, web-design-guidelines, systematic-debugging, verification-before-completion).
- Kerjakan di branch `redesign/...`, bukan langsung di `main`. Cloudflare Pages membuat preview URL per branch.
- Sebelum perubahan besar, tunjukkan rencana singkat (file yang dibuat atau diubah) dan tunggu persetujuan.
- Jangan bilang selesai sebelum `npm run build` sukses dan halaman dicek di `npm run dev` (desktop 1440 + mobile 375).
- Keputusan teknis penting dicatat di akhir jawaban dengan judul "KEPUTUSAN UNTUK DICATAT".
