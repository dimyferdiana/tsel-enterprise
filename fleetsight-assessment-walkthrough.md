# Assessment walkthrough — Homepage → FleetSight

**Tanggal:** 22 Desember 2026  
**Metode:** walkthrough heuristik satu evaluator pada situs publik Telkomsel Enterprise, Chrome, desktop (screenshot viewport sekitar 1440 px lebar) dan emulasi mobile 390 × 844.  
**Skenario:** Fleet/Operations Manager perusahaan transportasi/logistik ingin menemukan solusi untuk efisiensi dan pemantauan armada, mengevaluasi produk, lalu memeriksa cara mengajukan konsultasi.  
**Status:** langkah 01–12 adalah walkthrough desktop dalam urutan audit; 13–14 adalah pengecekan langsung halaman produk di mobile, bukan walkthrough homepage mobile. Screenshot merupakan tangkapan layar situs aktual, bukan mockup. Tidak ada data pribadi dimasukkan, CAPTCHA diselesaikan atau lead dikirim. Tampilan dapat berubah.

Sumber: [Homepage Enterprise](https://www.telkomsel.com/enterprise) · [FleetSight](https://www.telkomsel.com/enterprise/product-list-iot/fleetsight).

[Temuan & prioritas](fleetsight-audit.md) · [Flowchart, journey dan ideation](fleetsight-define-ideation.md) · [Rencana revamp](fleetsight-revamp-plan.md)

## A. Discovery dari homepage (desktop)

### 01. Buka homepage Telkomsel Enterprise

![01 — Buka homepage Telkomsel Enterprise](fleetsight-evidence/walkthrough/01-homepage.jpg)

**Task:** Buka halaman Enterprise sebagai calon pelanggan yang belum mengetahui nama produk; identifikasi value proposition, finder dan CTA.

**Observasi:** Homepage menampilkan hero kampanye dan finder dengan industri, skala bisnis, serta kebutuhan. Hero dapat berubah mengikuti carousel.

**Assessment / peluang:** Finder merupakan jalan masuk yang baik, tetapi hero kampanye dapat mengalihkan perhatian. Uji apakah visitor mengetahui dari mana memulai.

### 02. Pilih industri

![02 — Pilih industri](fleetsight-evidence/walkthrough/02-industry-picker.jpg)

**Task:** Buka dropdown Semua Industri, cari Transportasi dan Logistik.

**Observasi:** Pilihan industri tersedia dalam daftar. Pengguna perlu memilih kategori yang paling dekat dengan bisnisnya.

**Assessment / peluang:** Pertahankan filter industri; bantu visitor yang belum yakin kategori melalui jalur kebutuhan.

### 03. Pilih kebutuhan bisnis

![03 — Pilih kebutuhan bisnis](fleetsight-evidence/walkthrough/03-needs-picker.jpg)

**Task:** Pilih Transportasi dan Logistik, pertahankan Semua Skala, lalu buka Semua Kebutuhan.

**Observasi:** Efisiensi & Produktivitas Aset tersedia sebagai kebutuhan. Kategori ini lebih luas daripada pemantauan armada.

**Assessment / peluang:** Uji apakah istilah kebutuhan mudah dipahami visitor yang tidak mengenal terminologi produk.

### 04. Terapkan pilihan kebutuhan

![04 — Terapkan pilihan kebutuhan](fleetsight-evidence/walkthrough/04-needs-selected.jpg)

**Task:** Centang Efisiensi & Produktivitas Aset dan amati state filter.

**Observasi:** Dropdown tetap terbuka setelah pemilihan; label pilihan terpotong pada bidang filter.

**Assessment / peluang:** Beri umpan balik pilihan yang terbaca dan affordance yang jelas untuk menerapkan atau mengubahnya.

### 05. Periksa hasil rekomendasi

![05 — Periksa hasil rekomendasi](fleetsight-evidence/walkthrough/05-filter-results.jpg)

**Task:** Tutup dropdown dan tekan tombol panah merah untuk menerapkan kombinasi filter.

**Observasi:** Empat solusi muncul: FleetSight, IoT Asset Performance Management, IoT Smart Manufacturing dan NB-IoT; FleetSight berada di urutan pertama. Widget TED tampak bersinggungan dengan area CTA bawah.

**Assessment / peluang:** Rute discovery ini berhasil. Uji pemilihan produk tanpa mengetahui namanya; tambahkan alasan relevansi dan tata letak overlay yang tidak menutup CTA. H01, H02, H03.

## B. Product evaluation (desktop)

### 06. Buka halaman FleetSight

![06 — Buka halaman FleetSight](fleetsight-evidence/walkthrough/06-fleetsight-hero.jpg)

**Task:** Klik FleetSight dari hasil; baca hero, CTA dan navigasi section.

**Observasi:** Judul FleetSight dan deskripsi pengelolaan armada berbasis data real-time terlihat; tersedia Konsultasi Sekarang, Lihat Video dan anchor section.

**Assessment / peluang:** Pertahankan value proposition dan konteks produk. Tambahkan jalur evaluasi untuk visitor yang belum siap berkonsultasi.

### 07. Evaluasi studi kasus / outcome

![07 — Evaluasi studi kasus / outcome](fleetsight-evidence/walkthrough/07-case-study.jpg)

**Task:** Klik Studi Kasus, tinjau panel Efisiensi Biaya dan pilihan manfaat lainnya.

**Observasi:** Panel menampilkan 7,5–15% efisiensi bahan bakar dan 20% pemanfaatan armada; tidak terlihat sumber atau metodologi di dekat angka pada screenshot ini.

**Assessment / peluang:** Verifikasi basis, periode dan applicability angka sebelum memakai klaim pada desain ulang. F07.

### 08. Evaluasi manfaat

![08 — Evaluasi manfaat](fleetsight-evidence/walkthrough/08-benefits.jpg)

**Task:** Klik Manfaat dan pindai manfaat seperti tracking, analytics, keamanan, dashboard dan personalisasi.

**Observasi:** Manfaat bisnis dan kemampuan produk diuraikan dalam beberapa blok; beberapa detail tersedia melalui link.

**Assessment / peluang:** Pertahankan konten; susun manfaat sebagai cerita problem → outcome → kemampuan, dengan akses langsung untuk stakeholder teknis.

### 09. Evaluasi fitur dan cara kerja

![09 — Evaluasi fitur dan cara kerja](fleetsight-evidence/walkthrough/09-features.jpg)

**Task:** Klik Fitur dan tinjau ilustrasi kendaraan, sensor serta penjelasan sistem.

**Observasi:** Halaman menampilkan ilustrasi perangkat FleetSight dengan label komponen dan pengantar sistem end-to-end.

**Assessment / peluang:** Visual teknis berguna saat evaluasi. Uji keterbacaan diagram di mobile dan sediakan penjelasan ringkas bertahap, bukan klaim kemampuan baru.

### 10. Periksa FAQ

![10 — Periksa FAQ](fleetsight-evidence/walkthrough/10-faq.jpg)

**Task:** Klik FAQ dan buka pertanyaan tentang kendaraan melewati remote area.

**Observasi:** Accordion berhasil terbuka; penjelasan publik menyebut perangkat menyimpan data lokal dan mengunggahnya ketika koneksi tersedia kembali. CTA bawah terlihat.

**Assessment / peluang:** FAQ membantu menjawab feasibility. Pada cuplikan, anchor Hubungi Kami sedang aktif meski FAQ terlihat; uji sinkronisasi active state. H04.

## C. Consultation (desktop)

### 11. Buka konsultasi FleetSight

![11 — Buka konsultasi FleetSight](fleetsight-evidence/walkthrough/11-consultation-modal.jpg)

**Task:** Klik CTA Konsultasi Sekarang di bagian bawah; periksa judul dan field modal tanpa input data.

**Observasi:** Modal tetap berjudul konsultasi dengan tim FleetSight. Enam field bertanda wajib: nama, email, HP, perusahaan, bidang bisnis, skala bisnis; jumlah armada dan pertanyaan tidak bertanda wajib.

**Assessment / peluang:** Konteks produk merupakan kekuatan (F01). Field yang banyak berpotensi menambah effort (F02); validasi field minimum dan routing dengan sales.

### 12. Periksa akhir formulir dan submit state

![12 — Periksa akhir formulir dan submit state](fleetsight-evidence/walkthrough/12-consent-and-submit.jpg)

**Task:** Scroll modal hingga area opsi demo, persetujuan, reCAPTCHA dan Kirim. Periksa pilihan jumlah armada melalui struktur kontrol; jangan isi data atau submit.

**Observasi:** Tombol Kirim disabled saat kosong; opsi demo, consent, checkbox opsional, reCAPTCHA tersedia. Opsi jumlah armada mulai 20; widget terlihat bersamaan dalam viewport.

**Assessment / peluang:** Jelaskan eligibility di bawah 20 jika relevan (F03); pertahankan persetujuan/anti-spam yang diperlukan. Uji stacking overlay dan error state di lingkungan uji (H03).

## D. Responsive check (mobile)

### 13. Periksa halaman FleetSight di mobile

![13 — Periksa halaman FleetSight di mobile](fleetsight-evidence/walkthrough/13-mobile-hero.jpg)

**Task:** Buka ulang URL FleetSight pada emulasi layar 390 × 844, tinjau hero dan navigasi.

**Observasi:** CTA hero terlihat; hanya Studi Kasus dan Manfaat terlihat pada navigasi awal, sementara DOM memiliki Fitur, FAQ, Hubungi Kami. Tab manfaat berupa ikon.

**Assessment / peluang:** Beri affordance scroll/navigasi alternatif (F05) dan label deskriptif kontrol manfaat (F04).

### 14. Periksa konsultasi di mobile

![14 — Periksa konsultasi di mobile](fleetsight-evidence/walkthrough/14-mobile-consultation.jpg)

**Task:** Klik CTA hero Konsultasi Sekarang tanpa mengisi field.

**Observasi:** Dialog produk terbuka dengan layout satu kolom; field awal membutuhkan scroll, widget muncul di sisi bawah dekat field jumlah armada.

**Assessment / peluang:** Kurangi effort bila sales menyetujui, jaga area input dan modal dari overlay, uji fokus dan touch target. F02, H03.

## E. Alur aktual yang berhasil direkam

```mermaid
flowchart TD
 A["01 Homepage"] --> B["02 Industri: transportasi & logistik"]
 B --> C["03–04 Kebutuhan: efisiensi aset"]
 C --> D["05 Empat hasil; FleetSight #1"]
 D --> E["06 FleetSight"]
 E --> F["07–10 Evaluasi konten dan FAQ"]
 E --> G["CTA produk"]
 F --> G
 G --> H["11–12 Modal konsultasi FleetSight"]
 H --> I["Audit berhenti sebelum submit"]
 M["13 Direct entry mobile"] --> N["14 Modal mobile"]
```

## F. Ringkasan assessment

| Tahap | Apa yang sudah baik | Peluang desain |
| --- | --- | --- |
| Discovery | Filter berhasil menampilkan produk yang relevan | Jelaskan mengapa rekomendasi sesuai dan perjelas pilihan filter |
| Evaluation | Hero, anchor, manfaat, ilustrasi teknis dan FAQ tersedia | Perjelas konteks klaim, urutan cerita, dan navigasi mobile |
| Consultation | Judul form mempertahankan konteks produk | Uji field minimum, opsi ukuran armada, widget dan form mobile |

**Batas:** tidak ada pengujian peserta, data analytics, submit form, routing CRM, aksesibilitas menyeluruh, performa, hasil pencarian kata kunci, CTA global ataupun mobile discovery dari homepage dalam walkthrough ini. Seluruh dampak adalah hipotesis. Lihat daftar pekerjaan berikutnya dalam [audit](fleetsight-audit.md).
