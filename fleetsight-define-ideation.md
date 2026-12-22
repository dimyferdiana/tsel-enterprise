# Define & Ideation — FleetSight

Status: 23 Desember 2026. Evidence aktual tersedia di [walkthrough 01–14](fleetsight-assessment-walkthrough.md) dan [audit](fleetsight-audit.md), termasuk screenshot tambahan H05–H10. Persona, dampak, dan prioritas merupakan hipotesis desain. Belum ada interview atau data funnel.

## Tujuan dan pengguna

**Perubahan scope:** prototype difokuskan pada komponen mega menu Solusi Bisnis di homepage. Pertahankan jalur kategori, sektor dan tantangan yang telah ada, lalu perbaiki keterbacaan dan orientasi pilihan. Skala dan kebutuhan menjadi opsi lanjutan bila relevan. Alur FleetSight dan form tetap menjadi konteks studi untuk validasi berikutnya. [Audit H11](fleetsight-audit.md#h11--mega-menu-membantu-eksplorasi-tetapi-teks-produk-terpotong).

Fleet/Operations Manager perusahaan transportasi/logistik (primary) ingin melihat posisi, status dan performa armada, menjelaskan kebutuhan kepada decision maker dan berdiskusi dengan vendor. Secondary: business owner (nilai bisnis), IT/engineering (feasibility), procurement (evaluasi vendor). Sales membutuhkan kebutuhan dan kontak yang cukup untuk routing.

**JTBD 1:** Ketika saya ingin meningkatkan efisiensi armada tetapi belum mengenal solusi, bantu saya memahami pilihan yang relevan agar dapat memilih tanpa harus mengetahui istilah teknis.
**JTBD 2:** Ketika saya menemukan FleetSight, bantu saya menilai manfaat, cara kerja, batasan dan bukti yang kredibel agar dapat membahasnya dengan stakeholder dan konsultasi dengan konteks yang tepat.

## Problem statement

Calon pengelola armada yang belum mengenal FleetSight perlu menghubungkan industrinya dengan solusi relevan, menilai bukti produk dan menyampaikan kebutuhan saat konsultasi. Mode discovery, konteks klaim dan kesinambungan form berpotensi menambah usaha. Tingkat dampak belum diukur.

**How might we:** Bagaimana membantu calon pelanggan menjelajahi solusi berdasarkan industri, menilai relevansi FleetSight, dan memulai konsultasi dengan konteks yang jelas?

## Journey saat ini (as-is)

```mermaid
flowchart TD
 A["Homepage Enterprise"] --> B["Finder: industri, skala, kebutuhan"]
 B --> C["4 hasil untuk kombinasi yang diuji"]
 C --> D["FleetSight"]
 E["Direct entry mobile"] --> D
 D --> F["Studi kasus, manfaat, fitur, FAQ"]
 D --> G["CTA konsultasi"]
 F --> G
 G --> H["Modal spesifik FleetSight"]
 H --> I["Consent, CAPTCHA, Kirim"]
 I -. belum diuji .-> J["Konfirmasi dan follow-up"]
 A --> K["Cari"]
 K --> L["Search tanpa kata kunci: 5 produk"]
 K --> M["Query pantau armada: 0 produk"]
 A --> N["Finder semua filter: 63 produk"]
 A --> O["CTA SME / Enterprise"]
 O --> P["Halaman segmen: kategori produk"]
 D --> Q["CTA global: form umum"]
```

| Tahap | Tindakan/tujuan | Evidence | Potensi friksi | Peluang |
| --- | --- | --- | --- | --- |
| Awareness | Buka Enterprise, cari solusi | 01 | Kampanye dan finder bersaing | Entry kebutuhan yang mudah ditemukan |
| Discovery | Finder, search atau katalog segmen | 02–05, audit H05, H08–H10 | Label terpotong, mode pencarian ambigu, cakupan hasil dan pola katalog berbeda | Eksplorasi industri, pencarian natural, alasan rekomendasi dan katalog konsisten |
| Evaluation | Baca hero, outcome, benefit, diagram, FAQ | 06–10 | Konteks angka, active state; navigasi mobile | Storytelling dengan bukti dan akses section |
| Consultation | Buka CTA spesifik, review form | 11–14 | Enam field wajib, pilihan armada, overlay | Form kontekstual, progressive enrichment |
| Follow-up | Menunggu tanggapan sales | Belum diuji | SLA dan routing belum diketahui | Konfirmasi yang jelas; validasi bersama sales |

## Prioritas masalah dan traceability

P0 berarti perlu terwakili dalam prototype. Urutan fokus desain adalah discovery, evaluation, lalu consultation. Awareness dan aksesibilitas dasar tetap tercakup. P1 mencakup audit aksesibilitas yang lebih menyeluruh.

| ID | Temuan | Evidence | Prioritas prototype | HMW / proposal |
| --- | --- | --- | --- | --- |
| H01 | Rute finder berhasil tetapi istilah kategori umum dan label pilihan terpotong | 02–05 | P0 | Jelaskan pilihan dan alasan rekomendasi |
| H02 | Empat solusi ditampilkan; relevansi perlu dinilai visitor | 05 | P0 | Deskripsi outcome, alasan, compare/ubah filter |
| H05 | Query kebutuhan menghasilkan 0 produk; nama FleetSight menghasilkan 1 pada sesi uji | [Audit H05](fleetsight-audit.md) | P0 | Bahasa natural, sinonim, fallback relevan |
| H08 | Tab Temukan Solusi dan Cari menyerupai field dan tombol aksi | [Audit H08](fleetsight-audit.md#h08--tab-finder-dan-pencarian-menyerupai-field-dan-tombol-aksi) | P0 | Perjelas dua jalur discovery dan state aktif |
| H09 | Finder semua filter menampilkan 63 produk; search tanpa keyword menampilkan 5 | [Audit H09](fleetsight-audit.md#h09--cakupan-produk-yang-ditampilkan-berbeda-antara-finder-dan-pencarian-kosong) | P0 | Jelaskan cakupan hasil dan akses katalog lengkap |
| H10 | CTA SME/Enterprise menuju halaman dengan kategori produk yang berbeda dari filter finder | [Audit H10](fleetsight-audit.md#h10--cta-segmen-mengarahkan-pengunjung-ke-pola-katalog-yang-berbeda) | P0 | Jaga konteks segmen, industri dan kebutuhan melalui pola katalog konsisten |
| H11 | Mega menu menyediakan tiga jalur discovery; sebagian teks produk terpotong dan daftar sektor panjang | [Audit H11](fleetsight-audit.md#h11--mega-menu-membantu-eksplorasi-tetapi-teks-produk-terpotong) | P0 | Nama lengkap, ringkasan jelas, akses daftar penuh dan keyboard/mobile |
| F07 | Angka tanpa atribusi terlihat di panel | 07 | P0 | Evidence verified, sumber dan konteks |
| F01/F02/F03 | Form kontekstual; enam field wajib; pilihan ukuran armada opsional dimulai dari 20 | 11–12, audit awal | P0 | Pertahankan konteks, uji minimum, validasi eligibility |
| H06 | CTA global menuju form umum tanpa konteks FleetSight yang terlihat | [Audit H06](fleetsight-audit.md) | P0 | Pertahankan konteks yang dapat diedit |
| H03/F06 | Widget dan layer cookie/modal dapat bersaing secara visual | 05, 08–14, audit awal | P1 | Safe area dan hide/collapse widget saat modal |
| F04/F05/H04 | Ikon tab generik, sebagian nav mobile tidak terlihat; active state perlu dicek | 10, 13 | P1 | Label deskriptif, visible affordance, sinkronisasi anchor |

## Ide solusi untuk eksplorasi

| Ide | Hipotesis | Validasi |
| --- | --- | --- |
| Eksplorasi industri | Industri membantu visitor baru menemukan kebutuhan dan solusi relevan | Task tanpa menyebut FleetSight; success dan waktu |
| Pencarian natural | Bahasa kebutuhan membantu menemukan solusi tanpa tahu nama produk | Bandingkan query kebutuhan dan nama produk |
| Digital sales brochure | Urutan cerita meningkatkan pemahaman | Recall manfaat/cara kerja, kebutuhan stakeholder |
| Lead form kontekstual | Input minimum menurunkan effort | Completion, kualitas kontak dan fit |
| Returning visitor | Preferensi terkontrol membantu kontinuitas | First visit, consent, reset dan fallback |

## Journey yang diusulkan (to-be)

```mermaid
flowchart TD
 A["Homepage atau direct entry"] --> B{"Intent visitor"}
 B -->|Tahu produk atau kebutuhan| C["Cari bahasa natural / katalog / FleetSight"]
 B -->|Ingin eksplorasi industri| D["Jelajahi industri lalu pilih kebutuhan"]
 B -->|Ingin diskusi| H["Konsultasi umum"]
 D --> E["Rekomendasi dan alasan relevansi"]
 E --> C
 C --> F["Product story: outcome, bukti, cara kerja, FAQ"]
 F --> G["Konsultasi kontekstual"]
 C --> G
 G --> I{"Validasi dan consent"}
 H --> I
 I -->|Perlu koreksi| R["Kembali ke form asal"]
 R --> I
 I -->|Valid| J["Submit: simulasi prototype"]
 J --> K{"Berhasil?"}
 K -->|Gagal| L["Retry, pertahankan input"]
 L --> J
 K -->|Ya| M["Konfirmasi dan enrichment opsional"]
 M -. produksi, perlu integrasi .-> N["Sales qualification dan follow-up"]
```

Jalur error form umum perlu kembali ke form asal pada implementasi. Tidak ada SLA atau performa yang dijanjikan. Pada direct entry, visitor tak perlu mengulang discovery.

## Flow konsultasi dan enrichment

```mermaid
flowchart TD
 A["CTA di FleetSight"] --> B["Ringkasan produk + kebutuhan"]
 B --> C["Nama, perusahaan, satu kontak, intent"]
 C --> D{"Valid dan consent?"}
 D -->|Tidak| E["Inline error + fokus"]
 E --> C
 D -->|Ya| F["Loading / cegah duplikasi"]
 F --> G{"Submit berhasil?"}
 G -->|Tidak| H["Pesan error, retry"]
 H --> F
 G -->|Ya| I["Konfirmasi"]
 I --> J{"Tambah detail?"}
 J -->|Ya| K["Jumlah armada, bidang, skala, timeline"]
 J -->|Lewati| L["Selesai"]
 K --> L
```

## Design brief eksplorasi visual

**Scope terbaru:** perbaiki section mega menu homepage sebagai komponen terisolasi. Gunakan pengalaman dan konten yang sudah ada sebagai acuan, dengan tiga jalur navigasi tetap tersedia. Tampilan baru harus memperlihatkan nama produk secara utuh, deskripsi ringkas, dan jalur sektor → produk. Halaman FleetSight penuh, lead form dan penggantian section lain menjadi pekerjaan lanjutan.

Tiga konsep menggunakan konten, struktur dan flow yang sama untuk homepage Enterprise dan halaman FleetSight, pada desktop dan mobile. Homepage mencakup value, industri, kebutuhan, rekomendasi, bukti dan CTA. FleetSight mencakup outcome, bukti, cara kerja, manfaat, FAQ dan konsultasi. Pencarian natural, katalog dan direct entry tetap tersedia. Eksplorasi mencakup tipografi, komposisi, warna, imagery, ritme scroll dan interaksi dengan mempertimbangkan identitas Telkomsel. Pilihan konsep dinilai berdasarkan kejelasan discovery dan produk, kemudahan konsultasi, aksesibilitas, mobile, karakter visual dan kelayakan implementasi.

## Konsep prioritas wireframe

1. Homepage default: value, pilihan industri, kebutuhan, hasil dan konsultasi umum; pencarian natural dan katalog tersedia.
2. Hasil: FleetSight dengan alasan relevansi; kartu lain, perbandingan, reset filter.
3. Product brochure: problem armada → visual tracking/sensor → outcome → detail kemampuan → bukti/FAQ → CTA. Gunakan data ilustratif yang ditandai.
4. Form simulasi dengan service states dan konteks yang terlihat.
5. Homepage returning visitor yang mengizinkan personalisasi; pengalaman default tetap utuh.

## Eksperimen dan keputusan

- Uji pencarian kebutuhan dan nama FleetSight, CTA global, mobile discovery, dan state form tanpa submit nyata.
- Review prototype dengan 3–5 calon pengguna jika tersedia, serta sales/product owner; ukur task success, waktu, pemahaman, completion; dokumentasikan temuan.
- Klarifikasi kriteria lead, eligibility ukuran armada, sumber klaim, kebijakan consent, akses analytics dan aturan rekomendasi.
- Bandingkan konsep visual A/B/C dengan IA dan copy sama. Rekomendasi final setelah evaluasi.
