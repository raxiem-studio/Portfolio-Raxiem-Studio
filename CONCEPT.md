# Raxiem Studio — Concept & Art Direction

## Concept statement
**"Dari coretan pertama sampai brand yang siap jualan — kamu bisa melihat prosesnya."**
Website ini memperlihatkan cara Raxiem bekerja: logo "R" Raxiem dibangun di depan mata
pengunjung, dari grid sketsa → garis → revisi → brand jadi, dipetakan ke 7 hari kerja.

## Audiens & register
UMKM dan brand lokal yang baru go-digital, dibuka dari HP lewat Instagram/WhatsApp.
Register: **editorial-hangat** — kertas krem, tinta hitam, satu aksen oranye bata.
Terasa seperti meja kerja desainer, bukan template korporat.

## Signature moment — "Tujuh Hari, Satu Huruf"
Section pinned di beranda (≈300vh desktop, ≈220vh mobile). Scroll menggerakkan konstruksi logo R:

| Fase | Hari | Yang terjadi di SVG |
|------|------|---------------------|
| 01 Konsultasi | Hari 1 | Grid konstruksi + lingkaran panduan muncul, catatan brief tulisan tangan |
| 02 Desain | Hari 2–4 | Outline R tergambar (stroke-dashoffset) |
| 03 Revisi | Hari 5–6 | Kaki R bergeser ke sudut final, coretan revisi oranye muncul lalu hilang |
| 04 Serah terima | Hari 7 | R terisi tinta, "titik" oranye jatuh, label file master (SVG/PDF/PNG) muncul |

- Reduced motion: empat frame statis berdampingan, tanpa pin.
- Mobile: pin lebih pendek, teks fase di atas SVG.

## Token
- Kertas `#F1ECE2`, Tinta `#141210`, Aksen `#E8461E` (bata), Muted `#6B655C`, Garis `#D9D1C3`
- Display/Body: **Bricolage Grotesque Variable**; aksen italic: **Instrument Serif** (maks 2 font)
- Skala fluid berbasis `clamp()`, grid 12 kolom, gutter `clamp(16px, 2vw, 28px)`
- Motion: ease `expo.out` untuk masuk, `power2.inOut` untuk transisi; durasi 0.6–1.1s
