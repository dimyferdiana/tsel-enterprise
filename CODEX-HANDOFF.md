# Codex local handoff — Telkomsel Enterprise × FleetSight

**Snapshot:** 22 Desember 2026 · branch `fleetsight-case-study` · [draft PR #1](https://github.com/dimyferdiana/tsel-enterprise/pull/1)

## Tujuan
Revamp pengalaman homepage Enterprise → discovery → FleetSight → konsultasi untuk case study UI/UX. Gunakan Framer + MCP sebagai platform utama prototype, AI sebagai alat bantu dan GitHub sebagai pusat dokumentasi. Semua klaim peningkatan bisnis dan persona masih hipotesis hingga tervalidasi.

## Mulai di lokal

Jika repository sudah ada, periksa perubahan lokal terlebih dahulu:

```bash
git status
git fetch origin
git switch fleetsight-case-study
git pull --ff-only origin fleetsight-case-study
```

Jika belum di-clone:

```bash
git clone https://github.com/dimyferdiana/tsel-enterprise.git
cd tsel-enterprise
git switch -c fleetsight-case-study --track origin/fleetsight-case-study
```

Repository private memerlukan autentikasi GitHub yang memiliki akses. Jangan overwrite perubahan lokal; selesaikan perubahan yang ada bila `git status` atau `git switch` menunjukkan konflik. Branch belum di-merge ke main.

## Baca dahulu
1. [README](README.md) dan [rencana revamp](fleetsight-revamp-plan.md).
2. [Walkthrough 14 screenshot](fleetsight-assessment-walkthrough.md) dan [audit FleetSight](fleetsight-audit.md).
3. [Audit layout homepage](homepage-layout-audit.md) — 9 section dan 30 komponen, snapshot teks dari FigJam.
4. [FigJam define & ideation](fleetsight-figjam-define-ideation.md) dan [define & ideation repo](fleetsight-define-ideation.md).
5. [Framer workflow](fleetsight-ai-assisted-framer-workflow.md) dan [draft deck](fleetsight-case-study-draft.md).

[FigJam asli](https://www.figma.com/board/m901fcFe5BaUWEpIdsivd9/Telkomsel-Enterprise) memiliki enam section define yang diperbarui dan visual homepage audit. Salinan di GitHub tidak tersinkron otomatis dengan perubahan berikutnya.

## Status aktual
- Evidence tambahan H05–H07 direkam pada 22 Desember 2026 dan disimpan di `fleetsight-evidence/`. Perbandingan pencarian, form umum dan form FleetSight serta hasil filter mobile ditautkan di [audit](fleetsight-audit.md).
- Deck pembuka 12 slide tersedia di [PPTX lokal](fleetsight-case-study-opening.pptx) dan sebagai presentasi Spaces yang dapat diedit. File PPTX dibuat ulang dari konten dan tata letak Spaces karena unduhan langsung terkendala akses.
- Filter logistik + efisiensi aset mengembalikan 4 produk dengan FleetSight pertama pada sesi audit desktop/mobile. Query desktop “pantau armada” menghasilkan 0 produk; saran “fleetSight” menghasilkan 1 produk. Hasil dapat berubah; ini bukan bukti masalah semua pencarian.
- CTA produk membuka form FleetSight dengan enam field wajib; opsi jumlah armada mulai 20. CTA global membuka form umum tanpa FleetSight terlihat dipilih. Tidak ada submit; routing CRM dan kelayakan <20 kendaraan belum diketahui.
- 14 screenshot untuk walkthrough awal tersedia di repo. Audit lanjutan search, mobile discovery dan CTA global memiliki catatan teks tetapi belum screenshot khusus.
- Eksplorasi HTML v2 menggunakan identifier FleetSight. Sintaks JavaScript telah diperiksa; interaksi dan responsivitas masih perlu diuji di browser.
- Project Framer **FleetSight — Discovery & Consultation Prototype** sudah dibuat di workspace Dimy, terpisah dari repo. Prototype awal menggunakan satu React code component: pilihan kebutuhan → rekomendasi → form simulasi → konfirmasi. Konten selain judul diubah melalui kode; interaksi belum diuji menyeluruh. Tidak ada pengiriman lead atau integrasi CRM. **Source Framer tidak otomatis tersimpan di GitHub**; untuk melanjutkan akses project melalui Framer MCP atau export dengan cara yang didukung.
- Halaman terpisah **Visual Exploration** ditambahkan ke project Framer yang sama, dengan pemilih tiga konsep dan dua halaman dalam React code component. Prototype awal tetap tersedia di Home. Screenshot default A pada desktop dan phone telah diperiksa; konsep B/C dan seluruh interaksi masih memerlukan pemeriksaan di preview. Rekomendasi, pencarian dan form bersifat simulasi. Source Framer dan file eksplorasi HTML v3 di repo adalah implementasi terpisah.
- Scope terbaru berfokus pada mega menu homepage. Halaman **Homepage — Mega Menu Refinement** di project Framer mendemonstrasikan tiga jalur dan skenario Transportasi dan Logistik → FleetSight. Desktop dan phone telah diperiksa secara visual pada state awal. Pilihan lain menggunakan placeholder, isi dan urutan rekomendasi adalah contoh, dan interaksi keyboard/preview perlu diuji. Komponen adalah usulan terisolasi, bukan perubahan pada situs Telkomsel. Detail [H11](fleetsight-audit.md#h11--mega-menu-membantu-eksplorasi-tetapi-teks-produk-terpotong).
- PPTX sebelumnya belum disesuaikan dengan audit terbaru; gunakan draft Markdown sebagai referensi.

## Langkah berikutnya
1. Uji prototype Framer dalam browser pada desktop/mobile: pilihan kebutuhan, ubah kebutuhan, field wajib, simulasi submit, restart, focus/keyboard dan reduced motion; dokumentasikan masalah tanpa memasukkan data nyata.
2. Ambil screenshot tambahan H05–H07, perbarui walkthrough/evidence dan deck dengan konteks serta tanggal.
3. Verifikasi eligibility jumlah armada, perbedaan FleetSight/FleetSense, spesifikasi, serta sumber/lingkup angka dengan product owner.
4. Siapkan uji formatif 3–5 peserta relevan jika tersedia; catat task success, waktu, pemahaman, hambatan. Jangan klaim conversion uplift tanpa data produksi.
5. Finalisasi desain Framer, motion, responsive dan handoff setelah feedback. Jaga aksesibilitas, fallback statis dan consent.

## Konteks historis
Dokumen dan evidence INTANK berada di `archive/intank/` untuk referensi historis. Jangan memakai temuan atau angka INTANK sebagai evidence FleetSight.
