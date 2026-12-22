# Audit layout homepage — section dan komponen

Snapshot teks dari [FigJam homepage audit](https://www.figma.com/board/m901fcFe5BaUWEpIdsivd9/Telkomsel-Enterprise?node-id=4-2), 22 Desember 2026. Visual di FigJam berupa skema, bukan screenshot. Audit satu evaluator; desktop 1440 px dan pengecekan awal emulasi mobile 390 px. Rekomendasi merupakan hipotesis dan masih perlu diuji.

Homepage UX audit

Telkomsel Enterprise • Section & component breakdown • 22 Desember 2026

Skema kotak merepresentasikan struktur, bukan replika UI. Catatan = observasi heuristik satu evaluator; peluang perlu divalidasi. Desktop 1440 px + cek awal mobile 390 px. Carousel dapat berubah.

## 01 · Navigasi & header

01 · Navigasi & header

SECTION · SUDAH BAIK: Navigasi menawarkan pilihan segmen, bahasa dan jalur konsultasi. SECTION · PERLU DITINGKATKAN: Perjelas hierarki navigasi serta hubungan CTA umum dan konteks produk.

### Struktur visual

STRUKTUR SECTION

Utility bar Personal · Enterprise · Tentang Kami · Temukan Kami · ID / EN Logo Enterprise Solusi Bisnis Insight Konsultasi

Representasi skematis • bukan screenshot

### Utility links & bahasa

Utility links & bahasa

SUDAH BAIK Akses segmen dan pilihan bahasa langsung tersedia. PERLU DITINGKATKAN Perjelas halaman/segmen aktif; uji keterbacaan dan target sentuh.

### Logo & menu utama

Logo & menu utama

SUDAH BAIK Identitas dan pintu masuk Solusi Bisnis serta Insight terlihat. PERLU DITINGKATKAN Jelaskan struktur menu untuk pengguna baru; uji keyboard dan label navigasi.

**H11 — Mega menu:** Solusi Bisnis sudah menyediakan Kategori Solusi, Sektor Bisnis dan Tantangan Bisnis. FleetSight tercantum pada sektor Transportasi dan Logistik. Deskripsi produk IoT terpotong pada viewport desktop yang diuji dan beberapa judul terpotong pada screenshot pengguna 1157 × 901. Pertahankan jalur eksplorasi yang ada dan perbaiki keterbacaan judul/deskripsi serta akses keyboard/mobile. [Lihat audit dan evidence H11](fleetsight-audit.md#h11--mega-menu-membantu-eksplorasi-tetapi-teks-produk-terpotong).

### CTA konsultasi header

CTA konsultasi header

SUDAH BAIK Jalur konsultasi tersedia sejak awal. PERLU DITINGKATKAN Bedakan konsultasi umum dari konsultasi kontekstual; jelaskan ekspektasi setelah klik.

## 02 · Hero / campaign carousel

02 · Hero / campaign carousel

SECTION · SUDAH BAIK: Campaign visual dan CTA menyediakan akses cepat ke penawaran. SECTION · PERLU DITINGKATKAN: Uji proposisi utama, perputaran konten, kontras dan keterbacaan mobile.

### Struktur visual

STRUKTUR SECTION

#PastiAdaSolusi Judul campaign + CTA Pelajari Selengkapnya [ VISUAL CAMPAIGN ] • • ━ • •

Representasi skematis • bukan screenshot

### Judul & pesan campaign

Judul & pesan campaign

SUDAH BAIK Headline singkat menghubungkan campaign dengan manfaat. PERLU DITINGKATKAN Uji apakah pengunjung baru memahami proposisi Enterprise secara umum, bukan hanya campaign aktif.

### Media & overlay

Media & overlay

SUDAH BAIK Foto/video memberi konteks dan menarik perhatian. PERLU DITINGKATKAN Pastikan kontras teks pada tiap slide; uji fallback ketika media belum siap.

### CTA & indikator carousel

CTA & indikator carousel

SUDAH BAIK CTA membawa ke detail dan indikator menunjukkan beberapa slide. PERLU DITINGKATKAN Uji kontrol pause, keyboard dan durasi; pastikan tujuan CTA mudah dipahami.

### Tampilan mobile

Tampilan mobile

SUDAH BAIK Hero menyesuaikan viewport dan menyediakan akses menu. PERLU DITINGKATKAN Pada capture mobile sebagian judul tampak terpotong saat transisi; cek ulang setelah animasi stabil dan pada perangkat lain.

## 03 · Finder & search

03 · Finder & search

SECTION · SUDAH BAIK: Filter dan pencarian memberikan beberapa jalur menemukan solusi. SECTION · PERLU DITINGKATKAN: Kurangi ketergantungan pada istilah internal dan jelaskan relevansi hasil.

### Struktur visual

STRUKTUR SECTION

[ Temukan Solusi ] [ Cari ] [ Industri ▾ ] [ Skala Bisnis ▾ ] [ Kebutuhan ▾ ] [ → ] Hasil / rekomendasi

Representasi skematis • bukan screenshot

### Tab finder & search

Tab finder & search

SUDAH BAIK Dua jalur eksplorasi: filter atau kata kunci. PERLU DITINGKATKAN Jelaskan perbedaan fungsi dan pastikan state aktif mudah dikenali.

**Pemeriksaan lanjutan 23 Desember 2026 (H08):** struktur aksesibilitas menunjukkan tablist, namun bidang putih “Temukan Solusi” dan bidang merah “Cari” menyerupai pasangan input dan tombol aksi menurut pengamatan pengguna pelapor. [Screenshot](fleetsight-evidence/H08-home-finder-tabs.png). Perjelas mode pencarian dan eksplorasi industri.

### Filter industri / skala / kebutuhan

Filter industri / skala / kebutuhan

SUDAH BAIK Visitor dapat mempersempit solusi berdasarkan konteks bisnis. PERLU DITINGKATKAN Gunakan label pilihan lengkap; sediakan reset dan penjelasan kategori saat belum yakin.

### Tombol hasil & kartu

Tombol hasil & kartu

SUDAH BAIK Filter logistik + efisiensi aset menghasilkan 4 produk, FleetSight pertama pada sesi sebelumnya. PERLU DITINGKATKAN Beri label aksi yang jelas dan alasan relevansi; uji hasil mobile serta akses keyboard.

### Pencarian

Pencarian

SUDAH BAIK FleetSight muncul sebagai saran dan hasil pencarian nama pada pengujian sebelumnya. PERLU DITINGKATKAN Query ‘pantau armada’ menghasilkan 0 produk pada sesi itu; uji sinonim dan fallback yang relevan.

**Pemeriksaan lanjutan 23 Desember 2026 (H09):** finder dengan semua pilihan default menampilkan [63 produk](fleetsight-evidence/H09-all-filters-63.png), sementara halaman search tanpa kata kunci menampilkan [5 produk](fleetsight-evidence/H09-empty-search-5.png). Perlu kejelasan cakupan hasil dan akses katalog lengkap. Aturan default dan indeks produk membutuhkan validasi dengan pemilik produk.

## 04 · Solusi bisnis per segmen

04 · Solusi bisnis per segmen

SECTION · SUDAH BAIK: Pengelompokan segmen dan kartu memudahkan penjelajahan. SECTION · PERLU DITINGKATKAN: Bantu pengunjung memilih segmen dan membedakan solusi armada.

### Struktur visual

STRUKTUR SECTION

Solusi Bisnis untuk SME / Enterprise Deskripsi segmen [ CTA segmen ] [ CARD ] [ CARD ] [ CARD ]

Representasi skematis • bukan screenshot

### Pilihan SME / Enterprise

Pilihan SME / Enterprise

SUDAH BAIK Membantu mengelompokkan konten menurut segmen bisnis. PERLU DITINGKATKAN Jelaskan kriteria segmen dan state aktif; uji apakah kontrol dikenali sebagai pilihan.

### Deskripsi & CTA segmen

Deskripsi & CTA segmen

SUDAH BAIK Deskripsi ringkas dan akses ke solusi segmen tersedia. PERLU DITINGKATKAN Perjelas perbedaan konten SME dan Enterprise serta tujuan tombol ‘solusi lainnya’.

**Pemeriksaan lanjutan 23 Desember 2026 (H10):** CTA [Enterprise](fleetsight-evidence/H10-home-enterprise-cta.png) menuju [halaman katalog Enterprise](fleetsight-evidence/H10-enterprise-destination.png), dan CTA [SME](fleetsight-evidence/H10-home-sme-cta.png) menuju [halaman katalog SME](fleetsight-evidence/H10-sme-destination.png). Pada section katalog tujuan, pengunjung menavigasi kategori produk, sementara finder homepage memakai industri, skala dan kebutuhan. Ringkasan segmen berguna. Peluang perbaikan ada pada kesinambungan konteks dan akses ke katalog yang konsisten. Lihat [audit FleetSight](fleetsight-audit.md) untuk detail H08–H10.

### Kartu produk

Kartu produk

SUDAH BAIK Judul, ringkasan dan visual membantu pemindaian. PERLU DITINGKATKAN Tunjukkan outcome dan konteks industri; jaga kontras teks di atas gambar dan konsistensi area klik.

### Relevansi armada

Relevansi armada

SUDAH BAIK FleetSense muncul pada kartu Enterprise pada snapshot. PERLU DITINGKATKAN Bantu visitor memahami hubungan dan perbedaan FleetSight/FleetSense; verifikasi posisi produk dengan pemilik produk.

## 05 · Customer stories / social proof

05 · Customer stories / social proof

SECTION · SUDAH BAIK: Kisah pelanggan dan metrik membangun dasar kepercayaan. SECTION · PERLU DITINGKATKAN: Perjelas relevansi, atribusi dan konteks hasil untuk keputusan B2B.

### Struktur visual

STRUKTUR SECTION

#PastiAdaSolusi untuk Misi Bisnis Mereka [ Logo ] [ Logo ] [ Logo ] [ Logo ] [ Logo ] [ Cerita pelanggan · metrik · kategori · CTA · video ]

Representasi skematis • bukan screenshot

### Pemilih logo pelanggan

Pemilih logo pelanggan

SUDAH BAIK Nama pelanggan memberi sinyal social proof dan akses ke kisah lain. PERLU DITINGKATKAN Perjelas logo aktif dan kontrol keyboard; jangan bergantung hanya pada logo.

### Konten studi kasus

Konten studi kasus

SUDAH BAIK Kisah menghubungkan masalah bisnis dengan solusi Telkomsel. PERLU DITINGKATKAN Tampilkan industri, tantangan, solusi dan konteks hasil agar mudah dibandingkan.

### Angka & bukti

Angka & bukti

SUDAH BAIK Metrik visual membuat hasil mudah dipindai. PERLU DITINGKATKAN Tambahkan sumber, periode dan metodologi jika tersedia; jangan memindahkan klaim antar kasus.

### Video & CTA detail

Video & CTA detail

SUDAH BAIK Video dan tautan memberi akses ke informasi lanjutan. PERLU DITINGKATKAN Beri label play yang deskriptif, caption dan fallback; verifikasi relevansi bukti untuk FleetSight.

## 06 · Insight bisnis

06 · Insight bisnis

SECTION · SUDAH BAIK: Konten blog dan news membantu edukasi lanjutan. SECTION · PERLU DITINGKATKAN: Uji apakah topik dan prioritas section mendukung tugas discovery.

### Struktur visual

STRUKTUR SECTION

Insight Bisnis Terbaru Lihat Semua [ Artikel / Blog ] [ Artikel / Blog ] [ News ] Gambar · kategori · judul

Representasi skematis • bukan screenshot

### Heading & Lihat Semua

Heading & Lihat Semua

SUDAH BAIK Section mudah dikenali dan menyediakan arsip lebih lengkap. PERLU DITINGKATKAN Jelaskan nilai artikel bagi pengunjung B2B dan pertimbangkan prioritasnya terhadap produk/CTA.

### Kartu artikel

Kartu artikel

SUDAH BAIK Gambar, label Blog/News dan judul membantu scan. PERLU DITINGKATKAN Uji seluruh kartu sebagai target klik, keterbacaan judul panjang, serta konsistensi gambar.

### Relevansi konten

Relevansi konten

SUDAH BAIK Konten edukasi memperkaya eksplorasi. PERLU DITINGKATKAN Uji pengelompokan menurut industri/kebutuhan; tampilkan tanggal jika relevan dan tersedia.

## 07 · CTA konsultasi akhir

07 · CTA konsultasi akhir

SECTION · SUDAH BAIK: CTA penutup memberikan kesempatan untuk berkonsultasi. SECTION · PERLU DITINGKATKAN: Jelaskan nilai dan langkah sesudah klik, serta pertahankan konteks yang relevan.

### Struktur visual

STRUKTUR SECTION

#PastiAdaSolusi Untuk Setiap Misi Bisnis Anda [ Konsultasi Sekarang ]

Representasi skematis • bukan screenshot

### Headline & value

Headline & value

SUDAH BAIK Ada penutup yang jelas setelah konten utama. PERLU DITINGKATKAN Spesifikkan bantuan yang diterima dan konteks yang diperlukan untuk konsultasi.

### Tombol konsultasi

Tombol konsultasi

SUDAH BAIK CTA terlihat menonjol dan menuju form umum. PERLU DITINGKATKAN Tambahkan ekspektasi tindak lanjut yang valid; uji apakah konteks journey dapat diteruskan.

## 08 · Footer

08 · Footer

SECTION · SUDAH BAIK: Tersedia identitas, kanal sosial dan tautan hukum/kontak. SECTION · PERLU DITINGKATKAN: Jaga keterlihatan dan akses tautan terutama saat widget tampil.

### Struktur visual

STRUKTUR SECTION

[ Logo Enterprise ] Terhubung bersama kami [ Social icons ] © Telkomsel Privasi · Syarat · Hubungi Kami

Representasi skematis • bukan screenshot

### Identitas & copyright

Identitas & copyright

SUDAH BAIK Menutup halaman dengan identitas brand dan copyright. PERLU DITINGKATKAN Pertimbangkan hirarki informasi agar visitor cepat menemukan informasi perusahaan.

### Social links

Social links

SUDAH BAIK Kanal sosial tersedia sebagai jalur lanjutan. PERLU DITINGKATKAN Periksa accessible name, focus state dan tujuan link; pertahankan hit area yang nyaman.

### Privasi / syarat / kontak

Privasi / syarat / kontak

SUDAH BAIK Tautan penting dan jalur kontak tersedia. PERLU DITINGKATKAN Pastikan tetap terlihat saat widget mengambang muncul dan mudah dijangkau di mobile.

## 09 · Elemen mengambang

09 · Elemen mengambang

SECTION · SUDAH BAIK: Finder sticky dan TED menjaga akses discovery/bantuan. SECTION · PERLU DITINGKATKAN: Kelola overlap, prioritas layer dan dampaknya pada ruang baca.

### Struktur visual

STRUKTUR SECTION

[ Sticky finder / search ] [ Cookie consent — first visit ] [ Widget TED / bantuan ]

Representasi skematis • bukan screenshot

### Sticky finder

Sticky finder

SUDAH BAIK Kontrol pencarian tetap dekat saat pengguna menggulir. PERLU DITINGKATKAN Ukur ruang viewport yang terpakai; hindari menutupi heading dan konten pada layar kecil.

### Widget TED

Widget TED

SUDAH BAIK Bantuan kontekstual tersedia tanpa meninggalkan halaman. PERLU DITINGKATKAN Pada beberapa capture widget tampak bertumpuk dengan konten; uji hit target, prioritas z-index dan collapse.

### Cookie banner

Cookie banner

SUDAH BAIK Menyediakan informasi dan pilihan privasi pada first visit. PERLU DITINGKATKAN Atur posisi agar tidak bertabrakan dengan widget dan tombol; uji pilihan dan state pada beberapa viewport.

