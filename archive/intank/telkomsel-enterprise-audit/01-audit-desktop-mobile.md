# Tahap 1 — UI/UX Audit Telkomsel Enterprise

**Website revamp case study · Audit interaktif desktop & mobile · 21 Desember 2026**

## Ringkasan eksekutif

Telkomsel Enterprise sudah memiliki fondasi discovery B2B yang kuat, termasuk tiga taksonomi navigasi, filter multidimensi, pencarian, asisten TED, halaman produk, materi bukti pelanggan dan jalur konsultasi. Dalam pengujian, kombinasi industri pertambangan dan kebutuhan efisiensi aset berhasil menghasilkan dua produk yang relevan, yaitu Fuel Management System dan IoT INTANK. Namun, hasil dan kualitas bantuan berbeda antarjalur. Visitor perlu menavigasi klasifikasi beberapa kali, membandingkan solusi dengan informasi terbatas, dan mengulang konteks ketika memilih jalur konsultasi umum.

Temuan paling menentukan untuk case study ini adalah **konsistensi discovery, kualitas evaluasi produk, dan kontinuitas konteks menuju lead**. Desain selanjutnya perlu memanfaatkan kemampuan website yang sudah ada sambil membangun journey yang lebih terarah.

| Jumlah temuan | P0 — prioritas utama | P1 — improvement penting | P2 — opportunity |
| ---: | ---: | ---: | ---: |
| 19 | 9 | 9 | 1 |

- **Discovery** — Pada halaman tantangan bisnis, INTANK diklasifikasikan di kelompok solusi industrial, sementara kebutuhan penggunaan bahan bakar hanya menampilkan Fuel Management System. Finder dapat menemukan keduanya. Pencarian mobile menggunakan bahasa kebutuhan sehari-hari juga menghasilkan nol hasil meski pencarian nama produk berhasil.
- **Conversion** — CTA konsultasi pada header desktop membawa visitor INTANK ke form umum dengan kategori produk kosong. Form umum menampilkan delapan field bertanda wajib; form INTANK menampilkan enam field bertanda wajib, satu textarea, dua checkbox dan reCAPTCHA.
- **Mobile** — Kontrol konsultasi pada area navigasi awal terbatas, area finder memiliki beberapa lapis scroll, label use case menjadi ikon saja, dan diagram fitur terlalu kecil untuk dibaca dengan nyaman.
- **Accessibility & overlay** — Widget TED menutupi sebagian kontrol penting pada beberapa state. Navigasi utama melewatkan fokus keyboard pada desktop dan teks navigasi anchor produk memiliki rasio kontras rendah.

**Rekomendasi arah revamp** — Membangun discovery berdasarkan masalah bisnis dengan hasil yang menjelaskan relevansi produk, mempermudah evaluasi INTANK, mempertahankan konteks sampai konsultasi, dan mengukur konversi yang berkualitas bersama sales.

## 1. Metodologi dan cakupan

Audit dilakukan langsung pada Chrome, dengan viewport desktop **1440 × 900 CSS px** serta emulasi viewport mobile **390 × 844 CSS px** (portrait). Screenshot berasal dari halaman live; beberapa screenshot awal desktop memiliki ukuran capture sedikit berbeda dari viewport evaluasi, sedangkan evidence mobile utama diambil melalui Chrome DevTools pada ukuran tersebut. Screenshot merekam state interaksi tanpa anotasi di gambar asli. Nama file `D` untuk desktop dan `M` untuk mobile.

| Halaman / fitur | URL atau lokasi | Desktop | Mobile |
| --- | --- | --- | --- |
| Homepage Enterprise | [Homepage](https://www.telkomsel.com/enterprise) | Ditinjau | Ditinjau |
| Navigasi / product finder | Menu Solusi Bisnis, Temukan Solusi, Cari | Diuji | Diuji |
| Tantangan bisnis efisiensi aset | [Efisiensi & Produktivitas Aset](https://www.telkomsel.com/enterprise/improve-asset-efficiency-and-productivity) | Diuji | Diuji |
| Search | [Pencarian](https://www.telkomsel.com/enterprise/search) dan suggestion di homepage | Suggestion TED diuji | Exact query, natural-language query, dan riwayat pencarian diuji |
| Product detail | [IoT INTANK](https://www.telkomsel.com/enterprise/product-list-iot/iot-intank) | Diuji | Diuji |
| Form konsultasi produk | Modal pada halaman INTANK | Diuji sampai sebelum submit, termasuk email dummy invalid | Diuji sampai sebelum submit |
| Form konsultasi umum | [Konsultasi Sekarang](https://www.telkomsel.com/enterprise/form/konsultasi-sekarang) | Diuji | Diuji |
| Customer proof | [Studi kasus PAMA](https://www.telkomsel.com/enterprise/testimoni-view-list/pama) | Ditinjau | Bukti ringkas pada product/home; detail tidak dievaluasi penuh |
| Accessibility | Inspeksi DOM/AX, navigasi Tab aktual, computed contrast, label, alt text | Spot-check | Spot-check |

**Batas pengujian.** Ini adalah task-based heuristic review oleh evaluator, dengan satu konfigurasi browser dan viewport mobile yang disimulasikan. Dampak terhadap bounce, form drop-off, lead acceptance, dan revenue adalah hipotesis. Submit form asli, penyelesaian CAPTCHA, CRM, field validation server, screen reader menyeluruh, pengujian perangkat fisik, serta Lighthouse/Core Web Vitals lapangan masih memerlukan pengujian lanjutan. Tidak ada data kontak asli yang dimasukkan.

Definisi prioritas untuk challenge: **P0** berpengaruh langsung pada penemuan solusi, akses terhadap tindakan penting atau penyelesaian lead. **P1** memperbaiki kualitas pemahaman, UX, aksesibilitas atau konsistensi. **P2** adalah peluang pengembangan dengan ketergantungan data atau kebijakan tambahan. Prioritas ini merupakan judgement desain berbasis evidence yang bisa disesuaikan setelah riset pengguna dan analytics.

## 2. Task walkthrough — alur yang diamati

Skenario utama menggunakan persona Operations Manager di pertambangan yang ingin memantau stok bahan bakar di beberapa lokasi dan belum mengenal INTANK.

| Task | Desktop | Mobile | Hasil |
| --- | --- | --- | --- |
| Temukan solusi melalui filter | Buka industri → pilih pertambangan → buka kebutuhan → pilih efisiensi aset → tutup dropdown → klik panah hasil | Tap Temukan Solusi → 63 produk → pilih industri (9 hasil) → pilih kebutuhan dan konfirmasi (2 hasil) | Berhasil; kedua produk tersedia. [D43](evidence/D43-desktop-two-results-stable.jpg) · [M12](evidence/M12-mobile-discovery-default.jpg) · [M16](evidence/M16-mobile-two-results.jpg) |
| Temukan melalui navigasi berbasis masalah | Solusi Bisnis → Tantangan Bisnis → Efisiensi & Produktivitas Aset → subkategori bahan bakar | Hamburger → Tantangan Bisnis → Efisiensi & Produktivitas Aset → subkategori bahan bakar | Fuel Management System muncul; INTANK berada di grup industrial. [D34](evidence/D34-challenge-fuel-group.jpg) · [M11](evidence/M11-challenge-industrial-group.jpg) |
| Cari berdasarkan nama produk | Jalur Cari tersedia di homepage; input kebutuhan dan suggestion TED diuji | Cari → halaman pencarian → masukkan INTANK → jalankan pencarian | Satu hasil INTANK ditemukan pada mobile. [M32](evidence/M32-mobile-exact-search-recent.jpg) |
| Cari berdasarkan kebutuhan | Ketik `pantau stok bahan bakar`; TED menawarkan dua reformulasi. Memilih salah satu membuka chat. Respons masih loading selama beberapa capture; tidak ada hasil produk yang terverifikasi dari chat. | Masukkan frasa yang sama pada halaman Cari dan jalankan pencarian | Mobile menunjukkan nol produk, berita, dan kisah sukses. [D25](evidence/D25-search-natural-language-result.jpg) · [D26](evidence/D26-TED-search-result.jpg) · [M33](evidence/M33-mobile-need-search-results.jpg) |
| Pahami produk INTANK | Buka dari finder, gunakan anchor Studi Kasus, Fitur, FAQ dan CTA | Buka dari finder, gunakan anchor horizontal, tab use case dan fitur | Manfaat dan bukti tersedia, detail cara kerja tersebar, keterbacaan diagram mobile rendah. [D10](evidence/D10-intank-hero.jpg) · [M19](evidence/M19-intank-feature-mobile.jpg) · [M22](evidence/M22-intank-mobile-FAQ-expanded.jpg) |
| Ajukan konsultasi produk | CTA hero/sticky membawa modal INTANK; CTA header membawa form umum | CTA hero/bagian akhir membawa modal INTANK, form dapat digulir | Konteks dipertahankan dalam modal INTANK; form umum meminta kategori lagi. Pengujian berhenti sebelum submit. [D15](evidence/D15-intank-form-fields.jpg) · [D19](evidence/D19-general-consultation-form.jpg) · [M25](evidence/M25-intank-mobile-form-bottom.jpg) |
| Kembali ke homepage | Finder kembali ke Semua Industri, Semua Skala dan Semua Kebutuhan pada navigasi baru | Riwayat keyword tersedia pada halaman Cari dengan kontrol hapus | Default fallback terverifikasi; pengembangan preferensi berizin adalah opportunity. [D22](evidence/D22-return-default.jpg) · [M34](evidence/M34-mobile-recent-search.jpg) |

### Existing journey yang terverifikasi

```mermaid
flowchart TD
    A[Homepage] --> B[Solusi Bisnis / Tantangan Bisnis]
    A --> C[Temukan Solusi: filter]
    A --> D[Cari: keyword atau sugesti TED]
    B --> E[Halaman kebutuhan dan kelompok produk]
    C --> F[Daftar produk hasil filter]
    D --> G[Search results atau panel TED]
    E --> H[Detail INTANK]
    F --> H
    G --> H
    H --> I[CTA hero / sticky / akhir halaman]
    H --> J[CTA header desktop]
    I --> K[Modal konsultasi INTANK]
    J --> L[Form umum: pilih kategori dan jelaskan kebutuhan]
    F --> L
    A --> L
    K --> M[Submit dan tindak lanjut sales - perlu validasi]
    L --> M
```

## 3. Detail temuan dan screenshot evidence

### U01 — Homepage lebih menonjolkan campaign dan memperlambat pemahaman portofolio

**P1 · Homepage · Desktop + mobile**

**Observasi.** Bagian hero adalah carousel lima campaign dengan CTA yang berubah sesuai campaign. Contoh slide berupa aktivasi SIM biometrik dan Private Network. Pada desktop, finder berada dekat bawah hero disusul segmentasi yang secara default menampilkan SME. Pada mobile, area hero mengisi sekitar 670 px sebelum tab finder dan terdapat ruang besar di atas copy; subjek visual pada slide tertentu terpotong. Visitor menerima informasi campaign terlebih dahulu dan harus menyimpulkan hubungan Telkomsel dengan kebutuhan bisnisnya.

![D29 — Hero desktop dan finder, dengan SME sebagai segment default](evidence/D29-home-desktop-stable.jpg)

![M06 — Hero mobile, dengan finder mendekati bawah viewport](evidence/M06-home-mobile-reloaded.jpg)

**Dampak potensial.** First-time visitor memerlukan waktu lebih banyak untuk memahami posisi, ragam kemampuan, dan jalur discovery. Campaign bisa mendominasi konteks pada first impression.

**Perbaikan.** Beri headline periodik yang menjelaskan value proposition Enterprise, CTA discovery yang konsisten serta trust signal ringkas pada bagian atas. Sajikan promosi sebagai section atau modular highlight dan gunakan crop khusus mobile agar fokus gambar tetap relevan. Pertahankan segmentasi SME/Enterprise dengan hierarki yang mudah ditemukan.

**Evidence tambahan** — [D36, slide Private Network](evidence/D36-home-keyboard-focus.jpg) · [M05, gambar berisi teks yang terpotong setelah perubahan viewport](evidence/M05-home-hero-mobile.jpg).

### U02 — Finder mobile segera membuka katalog besar dengan beberapa lapis scroll

**P1 · Product discovery · Mobile, dengan pembanding desktop**

**Observasi.** Tap pada finder mobile membuka panel dengan tiga filter dan 63 hasil awal. Setelah memilih pertambangan, hasil menyusut menjadi sembilan; saat memilih efisiensi aset menjadi dua hasil. Filter detail memakai bottom sheet dengan container scroll tersendiri, hasil produk juga memiliki scrollbar, dan CTA konfirmasi berada di bawah daftar pilihan kebutuhan. Screenshot memperlihatkan dua scrollbar serta pemotongan area pilihan saat perlu scroll.

![M12 — 63 produk pada finder mobile sebelum filter](evidence/M12-mobile-discovery-default.jpg)

**Dampak potensial.** Beban memilah pilihan berpindah kepada visitor yang baru memahami masalahnya. Nested scroll dan state konfirmasi menambah usaha pada layar kecil. Visitor yang sudah tahu industri tetap terbantu oleh filter ini.

**Perbaikan.** Jadikan kebutuhan sebagai entry yang mudah dipilih, industri sebagai refinement opsional, dengan hasil langsung yang tetap dapat diakses. Gunakan satu pola sheet yang konsisten, sticky action berlabel dan filter chips dengan count hasil. Berikan akses lengkap ke katalog bagi visitor berintensi eksplorasi.

**Evidence tambahan** — [M13, pilihan industri](evidence/M13-mobile-industry-filter.jpg) · [M14, sheet kebutuhan dan 9 hasil](evidence/M14-mobile-needs-filter.jpg) · [M15, tombol konfirmasi berada di bawah area scroll](evidence/M15-mobile-needs-selected.jpg) · [M16, dua hasil](evidence/M16-mobile-two-results.jpg).

### U03 — Label, affordance, dan feedback filter desktop tidak konsisten

**P1 · Finder · Desktop + mobile**

**Observasi.** Pada dropdown Industri muncul heading “Pilih Kebutuhan”. Nilai industri dan kebutuhan yang dipilih terpotong dengan elipsis pada desktop. Tindakan menampilkan hasil merupakan panah merah tanpa label; DOM menunjukkan anchor `#btn-search-results` berisi `div.button` tanpa label/teks. Dropdown kebutuhan desktop memerlukan pemilihan checkbox lalu menutup panel sebelum menekan panah, sedangkan mobile menampilkan tombol Pilih.

![D41 — Dropdown Industri berjudul Pilih Kebutuhan](evidence/D41-desktop-industry-filter-stable.jpg)

**Dampak potensial.** Visitor perlu menebak fungsi panah, dapat ragu apakah pilihannya telah diterapkan, dan sulit memastikan nilai panjang yang sedang aktif. Pola tindakan berbeda antarperangkat.

**Perbaikan.** Gunakan label sesuai jenis filter, semantic button “Lihat solusi” (tambahkan jumlah hasil bila tersedia), feedback pilihan yang jelas, dan tampilan filter aktif lengkap. Terapkan model interaksi konsisten dan aksesibel lintas viewport.

**Evidence tambahan** — [D42, pilihan kebutuhan](evidence/D42-desktop-needs-filter-stable.jpg) · [D43, summary terpotong](evidence/D43-desktop-two-results-stable.jpg) · [M13, label industri pada mobile](evidence/M13-mobile-industry-filter.jpg).

### U04 — Taksonomi discovery membuat produk yang relevan muncul di jalur berbeda

**P0 · Navigasi Tantangan Bisnis dan finder · Desktop + mobile**

**Observasi.** Setelah memilih masalah efisiensi aset, halaman kebutuhan memiliki beberapa subkategori. Di dalam subkategori “Manajemen penggunaan bahan bakar” hanya ada Fuel Management System. INTANK berada pada subkategori “Solusi end-to-end di area industrial”. Pada finder, kombinasi pertambangan + efisiensi aset menghasilkan kedua produk sekaligus. Studi kasus PAMA sendiri menjelaskan bahwa INTANK digunakan untuk monitoring bahan bakar.

![D34 — Kelompok manajemen bahan bakar hanya memperlihatkan Fuel Management System](evidence/D34-challenge-fuel-group.jpg)

![D35 — INTANK berada di kelompok solusi industrial](evidence/D35-challenge-industrial-group.jpg)

**Dampak potensial.** Visitor yang telah memilih kebutuhan spesifik dapat kehilangan kesempatan menemukan alternatif yang relevan karena pengelompokan berbeda antar-entry point. Produk yang sebenarnya sesuai dengan masalah terlihat seperti solusi untuk kebutuhan lain.

**Perbaikan.** Terapkan taxonomy berbasis relasi kebutuhan industri dan use case (satu produk dapat relevan untuk beberapa kebutuhan). Tambahkan lintas tautan ke INTANK di konteks pemantauan bahan bakar, disertai alasan dan perbedaan peruntukan terhadap Fuel Management System yang disetujui product owner. Pastikan aturan ini dipakai di menu, katalog, search, rekomendasi, dan CMS.

**Evidence tambahan** — [M10, kategori bahan bakar](evidence/M10-challenge-fuel-management.jpg) · [M11, INTANK di grup industrial](evidence/M11-challenge-industrial-group.jpg) · [D43, dua hasil finder](evidence/D43-desktop-two-results-stable.jpg) · [D37, studi kasus PAMA](evidence/D37-pama-case-study.jpg).

### U05 — Hasil discovery minim bantuan untuk membandingkan produk

**P0 · Finder results · Desktop + mobile**

**Observasi.** Finder berhasil menyaring 63 produk menjadi dua: Fuel Management System dan IoT INTANK. Card berisi kategori, gambar, nama dan deskripsi singkat. Deskripsi Fuel Management System menjelaskan penyimpanan/distribusi bahan bakar, sementara INTANK menjelaskan visibilitas aset likuid. Tidak terlihat label relevansi terhadap kebutuhan yang dipilih, batas peruntukan, atau perbandingan yang membantu menentukan produk untuk skenario stok tangki.

![D43 — Dua hasil yang relevan dengan deskripsi katalog singkat dan CTA fallback](evidence/D43-desktop-two-results-stable.jpg)

**Dampak potensial.** Visitor harus membuka dan membandingkan beberapa halaman secara manual; CTA konsultasi umum berada setelah daftar hasil, ketika visitor mungkin masih ragu memilih opsi.

**Perbaikan.** Card menampilkan outcome utama, use-case fit, alasan rekomendasi, dan akses ke studi kasus atau detail. Pada dua produk yang berdekatan, beri ringkasan “cocok untuk” berdasarkan dokumentasi resmi. Sediakan konsultasi tanpa pilihan produk menjadi syarat awal.

**Evidence tambahan** — [M16, kartu satu kolom membuat produk kedua perlu scroll](evidence/M16-mobile-two-results.jpg).

### U06 — Pencarian dengan bahasa kebutuhan gagal pada mobile walaupun pencarian nama produk berhasil

**P0 · Search · Mobile + desktop suggestion**

**Observasi.** Query `INTANK` menghasilkan satu produk dan tiga berita pada halaman pencarian mobile. Query `pantau stok bahan bakar` menghasilkan nol untuk ketiga jenis konten, meskipun INTANK dan Fuel Management System sudah muncul melalui finder. Desktop memberikan dua sugesti TED yang relevan untuk frasa yang sama. Ketika sugesti dipilih, panel chat terbuka di atas pencarian; selama beberapa capture jawaban masih dalam loading dan belum terlihat kartu produk.

![M33 — Query kebutuhan menghasilkan zero result](evidence/M33-mobile-need-search-results.jpg)

![D25 — Sugesti TED memahami kebutuhan, tetapi daftar kartu di bawah tetap produk populer yang berbeda](evidence/D25-search-natural-language-result.jpg)

**Dampak potensial.** Visitor yang belum tahu terminologi produk memiliki risiko menemui dead end. Pengalaman hasil pencarian dan bantuan TED menjadi jalur yang berbeda dan menambah satu tahap sebelum produk ditemukan.

**Perbaikan.** Gunakan normalisasi sinonim dan metadata use case (misalnya stok bahan bakar, tangki, fuel monitoring); tampilkan rekomendasi produk yang relevan langsung dalam hasil. Pertahankan TED sebagai bantuan eksplorasi dan sediakan fallback saat tidak ada hasil berupa pilihan kebutuhan, rekomendasi, atau diskusi dengan expert.

**Evidence tambahan** — [M32, exact search berhasil](evidence/M32-mobile-exact-search-recent.jpg) · [M34, query tersimpan di pencarian terakhir](evidence/M34-mobile-recent-search.jpg) · [D26, sugesti membuka chat](evidence/D26-TED-search-result.jpg).

### U07 — Bahasa dan feedback berubah pada pencarian serta form

**P1 · Search, form dan TED · Desktop + mobile**

**Observasi.** Setelah menjalankan pencarian `INTANK` dari UI Indonesia, hasil yang ditampilkan pada rute `/enterprise/search` menggunakan teks “Search”, “Product”, “1 found based on” dan deskripsi produk bahasa Inggris, sementara `document.documentElement.lang` tetap `id` dan footer/riwayat masih berbahasa Indonesia. Setelah query selesai, input juga kembali ke placeholder, sedangkan keyword ada pada ringkasan hasil/riwayat. Form INTANK menampilkan pesan “Email not valid” setelah mengisi nilai dummy invalid. TED juga menggunakan copy bahasa Inggris pada beberapa state.

![M32 — Hasil dalam bahasa Inggris dengan footer Indonesia, tanpa perubahan bahasa dari tester](evidence/M32-mobile-exact-search-recent.jpg)

**Dampak potensial.** Pergantian bahasa dan kosongnya field pencarian dapat membuat visitor ragu atas state atau menyulitkan iterasi query. Pesan error harus dapat dipahami audiens Indonesia.

**Perbaikan.** Terapkan locale yang konsisten pada search, widget, hasil, CTA dan validation message. Pertahankan query di field setelah pencarian agar mudah disunting. Buat error yang memberi solusi, misalnya “Masukkan alamat email dengan format yang valid”. Uji ulang pemilihan ID/EN dan perubahan route.

**Evidence tambahan** — [M30, UI sebelum pencarian berbahasa Indonesia](evidence/M30-mobile-search-page.jpg) · [M34, bahasa campuran pada riwayat pencarian](evidence/M34-mobile-recent-search.jpg) · [D17, error email](evidence/D17-intank-form-validation-state.jpg).

### U08 — Opportunity untuk melanjutkan eksplorasi berdasarkan preferensi visitor

**P2 · Returning experience · Desktop + mobile**

**Observasi.** Setelah memilih pertambangan dan efisiensi aset, membuka INTANK lalu menavigasi lagi ke homepage, finder kembali pada Semua Industri, Semua Skala, Semua Kebutuhan. Pengujian awal memilih “Nanti saja” pada cookie banner. Di halaman pencarian mobile sudah ada riwayat `INTANK` dan `pantau stok bahan bakar`, lengkap dengan kontrol hapus per query.

![D22 — Homepage kembali ke filter default](evidence/D22-return-default.jpg)

**Dampak potensial.** Pengguna yang mempunyai siklus pertimbangan B2B panjang berpotensi mengulang navigasi. Existing riwayat adalah modal personalisasi yang sudah baik; pengalaman default pada kondisi consent ditunda merupakan fallback yang wajar.

**Perbaikan.** Buat “Lanjutkan eksplorasi” menggunakan preferensi industri/kebutuhan dan produk terakhir yang diizinkan. Rekomendasi memiliki alasan, kontrol edit dan reset. Kaji perilaku consent serta retensi data bersama tim Telkomsel sebelum produksi. Implementasi storage saat ini dan inferensi preferensi belum diverifikasi.

**Evidence tambahan** — [M34, riwayat pencarian existing](evidence/M34-mobile-recent-search.jpg). [Kebijakan Privasi Telkomsel](https://www.telkomsel.com/kebijakan-privasi)

### U09 — Widget TED bertabrakan dengan komponen kritis

**P0 · Homepage, filter, product detail dan form · Desktop + mobile**

**Observasi.** Saat cookie banner muncul pada desktop, toast TED menutupi area di kanan banner tempat kontrol persetujuan berada. Pada hasil finder, toast menutupi sebagian tombol “Bicara Dengan Kami”. Pada mobile, toast menutupi sebagian opsi industri/kebutuhan dan avatar TED tetap berada di atas modal konsultasi dekat tombol Kirim. Ini adalah konflik visual yang terlihat langsung; sebagian kontrol masih dapat diakses setelah menutup atau mengecilkan widget.

![D01 — Cookie banner dan TED saling menutupi](evidence/D01-home-first-visit.jpg)

![M25 — Avatar TED menutupi sisi kanan area tombol Kirim pada modal](evidence/M25-intank-mobile-form-bottom.jpg)

**Dampak potensial.** Mengganggu pemilihan preferensi, discovery, dan jalur konversi, termasuk komponen dialog yang semestinya memiliki fokus utama. Popup otomatis juga bersaing dengan konteks halaman.

**Perbaikan.** Atur overlay stack dan safe area bersama untuk consent banner, dialog, form, dan widget. Sembunyikan atau minimalkan TED ketika modal, picker, atau cookie banner aktif. Tampilkan bantuan sebagai tindakan yang dapat dipanggil visitor, tanpa menutupi area penting.

**Evidence tambahan** — [D43, toast terhadap CTA fallback](evidence/D43-desktop-two-results-stable.jpg) · [M13, toast pada pilihan industri](evidence/M13-mobile-industry-filter.jpg) · [M14, toast pada pilihan kebutuhan](evidence/M14-mobile-needs-filter.jpg) · [M24, widget pada textarea](evidence/M24-intank-mobile-form-top.jpg).

### U10 — CTA konsultasi kurang terjangkau ketika visitor menelusuri mobile

**P0 · Homepage/mobile product detail · Mobile dengan desktop sebagai pembanding**

**Observasi.** Header desktop memiliki “Konsultasi Sekarang”. Header homepage mobile hanya memiliki logo dan hamburger. Di halaman menu mobile yang dibuka, CTA konsultasi umum tidak terlihat; link konsultasi tersedia di bagian akhir homepage dan jalur finder. Pada produk, CTA terlihat di hero dan bagian akhir. Sticky anchor navigation horizontal di posisi “Hubungi Kami” memiliki CTA product sticky di x≈427 sampai 667 px, di luar viewport 390 px, sehingga tidak terlihat pada keadaan yang diaudit.

![M07 — Menu mobile tanpa CTA konsultasi yang menonjol](evidence/M07-mobile-menu.jpg)

![M23 — CTA produk tersedia di akhir halaman; sticky CTA tidak berada dalam viewport](evidence/M23-intank-mobile-bottom-cta.jpg)

**Dampak potensial.** Intent untuk berbicara dengan expert mungkin muncul saat membaca manfaat atau FAQ. Visitor harus kembali ke atas, berpindah anchor atau menggulir ke akhir untuk mengakses tindakan tersebut.

**Perbaikan.** Berikan akses konsultasi yang mudah ditemukan pada navigasi mobile dan pertimbangkan sticky CTA produk yang compact, dengan safe-area yang mempertimbangkan TED dan native keyboard. Gunakan CTA kontekstual pada product page dan hasil discovery.

**Evidence tambahan** — [D10, CTA header dan hero desktop](evidence/D10-intank-hero.jpg) · [M17, CTA hero mobile](evidence/M17-intank-hero-mobile.jpg) · [M18, tidak ada CTA konsultasi pada sticky bar](evidence/M18-intank-use-cases-mobile.jpg).

### U11 — Penjelasan fungsi dan cara kerja produk tersebar sampai FAQ

**P1 · Product detail INTANK · Desktop + mobile**

**Observasi.** Hero menjelaskan produk dengan istilah “aset likuid” dan dashboard real-time. Setelah hero, visitor melihat testimonial, use case dan manfaat. Gambaran fitur utama untuk memonitor volume bahan bakar menggunakan sensor ketinggian baru terbaca secara eksplisit pada FAQ pertama. Section Fitur menampilkan ilustrasi “Manfaat dan Nilai Potensial”, dengan isi lebih banyak menjelaskan dampak daripada alur operasi sensor, konektivitas, dan dashboard.

![M22 — Cara kerja sensor dan contoh aset cair di dalam jawaban FAQ](evidence/M22-intank-mobile-FAQ-expanded.jpg)

**Dampak potensial.** Business buyer perlu menafsirkan istilah teknis, sedangkan technical buyer perlu memilah materi untuk mengetahui fungsi dasar. Pencarian produk relevan tidak otomatis berarti visitor memahami cara implementasinya.

**Perbaikan.** Perjelas manfaat bisnis di hero dengan contoh nyata (monitor stok bahan bakar, beberapa lokasi); jelaskan bagaimana sensor, konektivitas dan dashboard bekerja berdasarkan fakta produk. Sajikan high-level overview sebelum detail FAQ, serta gunakan istilah yang konsisten.

**Evidence tambahan** — [D10, hero produk](evidence/D10-intank-hero.jpg) · [D13, section fitur](evidence/D13-intank-features.jpg) · [M19, tampilan fitur](evidence/M19-intank-feature-mobile.jpg).

### U12 — Gambar fitur sulit dibaca dan belum mempunyai alternatif informasi lengkap

**P1 · Product detail, fitur INTANK · Mobile + desktop**

**Observasi.** Diagram “Manfaat dan Nilai Potensial” adalah satu image berukuran asli 1224 × 612 px dengan alt text `IoT INTANK Feature`. Pada mobile, diagram dirender sekitar 327 × 164 px; label kecil seperti Condition Monitoring dan Predictive Maintenance sulit terbaca. Klik gambar membuka popup yang memenuhi lebar layar, namun teks internal tetap sangat kecil. Gambar dapat diklik melalui handler, tetapi belum ada label aksi perbesar yang terlihat.

![M19 — Diagram kompleks diskalakan menjadi sekitar 327 px](evidence/M19-intank-feature-mobile.jpg)

![M20 — Popup pembesaran tetap menampilkan label berukuran kecil](evidence/M20-intank-feature-popup.jpg)

**Dampak potensial.** Detail penting dapat terlewat pada mobile dan informasi di dalam gambar sulit diakses dengan teknologi bantu. Viewer juga perlu menebak bahwa ilustrasi bisa dibuka.

**Perbaikan.** Ubah label fitur menjadi konten HTML responsif yang dapat dibaca, pilih diagram sederhana yang mendukung penjelasan cara kerja, sertakan text equivalent/alt yang bermakna dan tombol pembesaran dengan label jelas.

**Evidence tambahan** — [D13, diagram desktop](evidence/D13-intank-features.jpg).

### U13 — Navigasi anchor produk memiliki kontras rendah dan sebagian label terpotong

**P1 · Product dan halaman tantangan · Desktop + mobile**

**Observasi.** Di desktop, teks anchor tidak aktif pada product detail memiliki computed color `rgb(179, 186, 198)` di atas permukaan putih. Perhitungan rasio kontras warna memberikan sekitar **1,95:1**, di bawah rasio 4,5:1 untuk teks normal pada WCAG AA. Pada mobile, anchor ditampilkan horizontal dengan sebagian pilihan berada di luar layar, tanpa indikator eksplisit bahwa bar dapat digeser. Setelah menekan Studi Kasus, screenshot masih menunjukkan active line pada `#PastiAdaSolusi` ketika isi use case sudah terlihat; kondisi serupa terlihat pada FAQ.

![M18 — Hanya dua anchor terlihat dan indikator aktif masih pada bagian sebelumnya](evidence/M18-intank-use-cases-mobile.jpg)

**Dampak potensial.** Visitor lebih sulit menemukan bagian konten dan memahami posisi saat ini, terutama pengguna dengan penglihatan rendah atau saat layar kecil. Menu yang terpotong dapat mengaburkan keberadaan FAQ atau konsultasi.

**Perbaikan.** Terapkan semantic anchor navigation dengan warna teks memenuhi contrast target, state selected yang sinkron dengan scroll, serta indikator overflow atau pola menu mobile yang lebih jelas. Pertahankan kemampuan jump-to-section yang sudah bermanfaat.

**Evidence tambahan** — [D12, state anchor saat Studi Kasus terlihat](evidence/D12-intank-use-case-claims.jpg) · [M19, label terpotong](evidence/M19-intank-feature-mobile.jpg) · [M22, state aktif saat FAQ terlihat](evidence/M22-intank-mobile-FAQ-expanded.jpg) · [W3C WCAG 2.2 – Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).

### U14 — Use case tabs mobile berubah menjadi ikon tanpa label bermakna

**P1 · Product detail, studi kasus · Mobile**

**Observasi.** Desktop menampilkan tiga pilihan use case dengan nama (Monitoring Genset, Vessel Monitoring, Monitor Kualitas Minyak Sawit). Mobile hanya menampilkan tiga ikon, dengan judul case muncul terpisah setelah panel dipilih. Inspeksi DOM menunjukkan tab mobile tanpa `aria-label` dan teks visible, dengan alt ikon `case1`, `case2`, dan `case3`.

![M18 — Tiga ikon tanpa nama use case di atas panel konten](evidence/M18-intank-use-cases-mobile.jpg)

**Dampak potensial.** Visitor perlu mencoba ikon untuk mengetahui topik dan pembaca layar memperoleh nama tab generik yang kurang deskriptif.

**Perbaikan.** Tampilkan label ringkas di bawah ikon atau gunakan segmented control/selectable card yang memberi nama use case; berikan nama aksesibel, selected state dan keyboard navigation yang jelas.

**Evidence pembanding** — [D12, use case tabs desktop dengan nama](evidence/D12-intank-use-case-claims.jpg).

### U15 — Bukti bisnis perlu konteks dan atribusi yang konsisten

**P0 · Customer proof dan product detail · Desktop + mobile**

**Observasi.** Pada homepage dan halaman customer story PAMA, angka 35% penghematan operasional serta 20% peningkatan akurasi stok ditautkan secara visual dengan kisah monitoring tangki bahan bakar PAMA. Pada halaman INTANK, angka yang sama tampil pada panel Monitoring Genset tanpa nama klien, periode atau metodologi di panel tersebut. Halaman produk juga menyediakan testimonial PTPN IV yang berbeda. Tidak dapat dipastikan dari panel apakah angka Genset merujuk pada proyek yang sama atau studi lain.

![D12 — Angka 35% dan 20% pada use case Monitoring Genset](evidence/D12-intank-use-case-claims.jpg)

![D37 — Angka yang sama ditampilkan pada headline customer story PAMA](evidence/D37-pama-case-study.jpg)

**Dampak potensial.** Decision maker dapat membutuhkan konteks tambahan agar bisa menilai klaim, menggunakan angka dalam business case, dan menyampaikan hasilnya ke procurement/atasan.

**Perbaikan.** Pasangkan setiap claim dengan nama studi/proyek, periode/baseline yang dapat dipublikasikan, sumber dan link detail. Sajikan manfaat umum sebagai deskripsi dan gunakan angka khusus proyek pada card yang beratribusi. Verifikasi basis klaim dengan product marketing sebelum memakai angka dalam prototype final.

**Evidence tambahan** — [D40, proof PAMA pada homepage](evidence/D40-home-PAMA-proof.jpg) · [D38, tautan dari case ke produk](evidence/D38-pama-case-product-cta.jpg).

### U16 — Beban pengisian form konsultasi tinggi

**P0 · Form umum dan modal INTANK · Desktop + mobile**

**Observasi.** Form INTANK menampilkan enam field bertanda wajib (nama, email, HP, perusahaan, industri, skala), satu textarea pertanyaan tanpa tanda wajib, dua checkbox, CAPTCHA, dan Kirim yang awalnya disabled. Di desktop modal memiliki scroll extent 1126 px pada viewport 900 px. Di mobile modal 1406 px pada viewport 844 px; CTA Kirim hanya terlihat setelah scroll sekitar 562 px. Form umum memuat delapan field bertanda wajib (termasuk kategori produk dan deskripsi kebutuhan), dua checkbox, serta CAPTCHA. Total halaman form umum pada mobile yang terukur sekitar 2518 px termasuk hero dan footer. Dua consent menyebut S&K/kebijakan privasi dengan salah satunya opsional; tujuan pilihan tambahan belum dijelaskan dengan jelas pada label yang terlihat.

![D15 — Form INTANK memiliki enam field bertanda wajib dan satu textarea sebelum area consent](evidence/D15-intank-form-fields.jpg)

![M24 — Modal mobile menyusun field satu kolom dan memerlukan scroll](evidence/M24-intank-mobile-form-top.jpg)

![M27 — Form umum meminta informasi perusahaan, kategori produk dan pertanyaan wajib](evidence/M27-general-form-mobile-fields.jpg)

**Dampak potensial.** Pengisian dua kanal kontak dan detail perusahaan sebelum mengetahui kecocokan solusi bisa menambah effort atau membuat visitor eksplorasi menunda konsultasi. Lead quality tetap memerlukan konteks perusahaan, kontak dan kebutuhan yang dapat ditindaklanjuti.

**Perbaikan.** Uji form awal dengan nama, perusahaan, satu kanal kontak yang dipilih, kebutuhan singkat, dan produk terisi dari konteks halaman. Field industri/skala/volume/timeline dapat ditawarkan secara opsional untuk pengayaan lead sesudah submit atau setelah diberi alasan yang jelas. Pastikan sales dapat menindaklanjuti lead dan mempertahankan consent serta anti-bot flow yang sesuai kebutuhan. Jelaskan tujuan masing-masing persetujuan dan langkah setelah submit; SLA dikonfirmasi bersama tim Telkomsel.

**Evidence tambahan** — [D16, checkbox, CAPTCHA dan disabled submit](evidence/D16-intank-form-consent-captcha.jpg) · [D20, bagian kedua form umum](evidence/D20-general-form-product-required.jpg) · [M25, bagian bawah modal](evidence/M25-intank-mobile-form-bottom.jpg) · [M26, awal form umum mobile](evidence/M26-general-form-mobile-top.jpg) · [M28, tombol Kirim di bagian akhir](evidence/M28-general-form-mobile-submit.jpg).

### U17 — Semantik label form dan feedback aksesibilitas perlu ditingkatkan

**P1 · Form konsultasi · Desktop (inspeksi), mobile (tampilan)**

**Observasi.** Field teks memiliki label visual dan placeholder. Pada inspeksi DOM field utama modal INTANK, enam input/select yang bertanda wajib memiliki `required=false`, `aria-required` tidak ada, dan tidak ada asosiasi `labels` HTML yang terlihat. Combobox di accessibility snapshot tampil tanpa nama. Email invalid memunculkan pesan merah inline, yang merupakan feedback berguna, tetapi copy berbahasa Inggris (U07). Form memakai button disabled hingga syarat terpenuhi; validasi submit end-to-end belum diuji.

![D17 — Label visual, feedback inline email invalid, dan keadaan fokus di field HP](evidence/D17-intank-form-validation-state.jpg)

**Dampak potensial.** Teknologi bantu mungkin tidak menyampaikan tujuan dan status wajib field secara lengkap. Visitor dapat kehilangan konteks jika placeholder menghilang ketika mengetik. Penggunaan tanda bintang perlu sejalan dengan validasi programatik.

**Perbaikan.** Hubungkan label HTML dengan ID input, tambah semantic required/aria-required sesuai validation rules, dan asosiasikan hint/error via `aria-describedby`. Pastikan feedback diumumkan ke teknologi bantu, error dapat ditindaklanjuti, dan tab order/focus dialog sesuai alur. Uji validasi di lingkungan test.

**Evidence tambahan** — [D15, placeholder dan label form](evidence/D15-intank-form-fields.jpg) · [M24, form mobile](evidence/M24-intank-mobile-form-top.jpg) · [WCAG 2.2 – Labels or Instructions](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html).

### U18 — Jalur konsultasi global kehilangan konteks produk

**P0 · Header, product CTA, form umum · Desktop + mobile**

**Observasi.** Pada desktop INTANK terdapat dua CTA dengan label sama “Konsultasi Sekarang”. CTA hero/sticky membuka modal yang tertulis nama INTANK. CTA header diuji dan membawa ke `/enterprise/form/konsultasi-sekarang`, dengan select kategori produk kembali ke placeholder. Form umum menandai produk yang ingin diketahui sebagai wajib, tetapi pilihannya merupakan delapan kategori solusi; opsi “belum tahu” tidak terlihat. Field industri dan skala juga kosong setelah perjalanan dari produk.

![D10 — CTA header dan CTA hero memakai label yang sama](evidence/D10-intank-hero.jpg)

![D19 — CTA header dari INTANK membuka halaman konsultasi umum](evidence/D19-general-consultation-form.jpg)

**Dampak potensial.** Intent yang sudah jelas dapat kehilangan konteks saat visitor memilih CTA global, sementara visitor yang belum tahu produk diminta mengklasifikasikan kebutuhannya sendiri. Sales juga bisa menerima informasi kategori tanpa mengetahui produk spesifik yang memicu permintaan.

**Perbaikan.** Pertahankan konteks produk dan preferensi yang sudah dipilih pada seluruh CTA konsultasi, tampilkan sebagai summary editable, serta beri opsi konsultasi bantuan menentukan solusi. Pastikan konteks routing terlihat dan terhubung ke data lead.

**Evidence tambahan** — [D15, modal produk memiliki konteks INTANK](evidence/D15-intank-form-fields.jpg) · [D20, kategori produk wajib](evidence/D20-general-form-product-required.jpg).

### U19 — Navigasi utama melewatkan fokus keyboard dan kontrol belum memiliki nama aksesibel

**P0 · Header dan product finder · Desktop + mobile**

**Observasi.** Pengujian 12 kali Tab dari homepage desktop menghasilkan urutan link Personal, Enterprise, Tentang Kami, Temukan Kami, ID, EN, dua link logo yang tidak bernama, link konsultasi, button konsultasi, CTA campaign, hingga tab Temukan Solusi. Solusi Bisnis dan Insight terlewati. DOM trigger Solusi Bisnis berupa `<div id="megaMenuToggle">` tanpa role atau tabindex yang dapat digunakan. Pada mobile hamburger berupa `<img id="openSideMobile">`, tanpa alt, role, dan dengan `tabIndex=-1`. Anchor finder desktop berupa panah tanpa nama (U03).

![D36 — Header Solusi Bisnis/Insight, CTA konsultasi dan kontrol finder pada homepage](evidence/D36-home-keyboard-focus.jpg)

**Dampak potensial.** Pengguna keyboard berpotensi sulit membuka jalur discovery langsung dari header. Nama kontrol yang generik atau kosong menyulitkan teknologi bantu, dan fokus CTA yang berulang menambah langkah navigasi.

**Perbaikan.** Gunakan button/link semantic dengan accessible name, focus indicator, expanded state dan keyboard operation. Gunakan satu elemen interaktif untuk tiap CTA agar tidak memiliki fokus ganda. Uji pembukaan/penutupan menu dan pengembalian fokus melalui keyboard.

**Evidence tambahan** — [D31, mega menu saat terbuka dengan mouse](evidence/D31-desktop-mega-menu-stable.jpg) · [M07, menu mobile](evidence/M07-mobile-menu.jpg) · [WCAG 2.2 – Keyboard](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html).

## 4. Hal yang sudah baik dan dapat dimanfaatkan

| Fondasi yang telah tersedia | Evidence | Arah yang dapat diteruskan |
| --- | --- | --- |
| Navigasi berdasarkan kategori, sektor dan tantangan | [D31](evidence/D31-desktop-mega-menu-stable.jpg) · [M08](evidence/M08-mobile-menu-challenges.jpg) | Jadikan taxonomy terhubung dengan kebutuhan, keyword, use case dan katalog. |
| Finder memfilter hingga dua produk relevan | [D43](evidence/D43-desktop-two-results-stable.jpg) · [M16](evidence/M16-mobile-two-results.jpg) | Tingkatkan bantuan evaluasi setelah filter dan sederhanakan state. |
| Exact search, riwayat dan sugesti TED | [M32](evidence/M32-mobile-exact-search-recent.jpg) · [M34](evidence/M34-mobile-recent-search.jpg) · [D25](evidence/D25-search-natural-language-result.jpg) | Perluas relevansi bahasa kebutuhan dan integrasikan rekomendasi langsung. |
| Studi kasus dan bukti pelanggan yang spesifik | [D37](evidence/D37-pama-case-study.jpg) · [D38](evidence/D38-pama-case-product-cta.jpg) · [D39](evidence/D39-home-segmentation-and-proof.jpg) | Sajikan bukti dengan konteks, source, serta akses ke informasi produk. |
| Halaman produk memiliki breadcrumb, CTA, manfaat, use case, FAQ dan related products | [D10](evidence/D10-intank-hero.jpg) · [M17](evidence/M17-intank-hero-mobile.jpg) · [M22](evidence/M22-intank-mobile-FAQ-expanded.jpg) | Pertahankan konten, rapikan hierarchy, detail teknis dan pola responsif. |
| Form spesifik produk dan validasi inline | [D15](evidence/D15-intank-form-fields.jpg) · [D17](evidence/D17-intank-form-validation-state.jpg) | Perluas konteks ke semua CTA, ringkas field, dan validasi secara aksesibel. |

## 5. Prioritas hasil audit dan scope ideation

| Priority | ID | Fokus perbaikan untuk desain |
| --- | --- | --- |
| P0 | U04, U05, U06 | Discovery yang konsisten melalui taxonomy, search berdasarkan masalah dan alasan rekomendasi. |
| P0 | U09, U10, U18, U19 | CTA kontekstual yang terjangkau, pengelolaan overlay, serta kontrol navigasi yang bisa diakses. |
| P0 | U15, U16 | Bukti bisnis dengan atribusi yang transparan dan formulir yang lebih ringan untuk lead berkualitas. |
| P1 | U01, U02, U03, U11, U12, U13, U14 | Hierarchy homepage/product detail, struktur finder dan keterbacaan mobile, komponen yang reusable. |
| P1 | U07, U17 | Konsistensi bahasa, label, validasi, dan accessibility semantics. |
| P2 | U08 | Personalisasi preferensi dan continuity antar-kunjungan setelah consent yang relevan. |

### Tiga ketegangan desain yang perlu dibawa ke FigJam

1. **Visitor tahu masalah, website punya katalog.** Bagaimana menghubungkan taxonomy dan bahasa pengguna dengan produk yang tepat? Gunakan U04/U06 sebagai evidence inti dan U05 untuk menyusun card yang menjelaskan relevansi.
2. **Visitor mencoba menilai teknologi dan hasil bisnis.** Bagaimana menunjukkan fungsi produk dan hasil pelanggan secara jelas sehingga bisa dievaluasi berbagai stakeholder B2B? Gunakan U11–U15, beserta bukti PAMA.
3. **Visitor sudah siap berbicara, flow kehilangan konteks atau meminta effort tinggi.** Bagaimana menyederhanakan konsultasi dengan mempertahankan informasi yang sales butuhkan? Gunakan U09/U10/U16/U18 sebagai evidence inti.

### Hipotesis solusi yang menjadi input tahap Define & Ideation

| Hipotesis | Perubahan desain | Validasi berikutnya |
| --- | --- | --- |
| Bahasa kebutuhan memudahkan discovery. | Outcome-led hero, pilihan problem, pencarian sinonim, card relevan dengan alasan. | Skenario menemukan INTANK tanpa menyebut nama, bandingkan success dan waktu. |
| Konten product detail yang terstruktur membantu evaluasi. | Overview, cara kerja, manfaat, use case, proof beratribusi, FAQ. | Tes pemahaman manfaat, siapa yang terbantu, dan cara kerja produk. |
| Form kontekstual dan singkat dapat mengurangi friction. | Satu kontak utama, perusahaan, kebutuhan, produk otomatis; pengayaan opsional. | Bandingkan completion dan kejelasan, lalu qualified-lead rate di pilot produksi. |
| Relevansi kunjungan dapat meningkat bila preferensi dibawa kembali. | Continue exploring dan pemilihan industri/kebutuhan yang editable dengan izin relevan. | Returning task dan relevansi rekomendasi; cek fallback default. |

## 6. Accessibility dan performance — catatan baseline

- Fokus desktop telah diperiksa melalui Tab aktual dan DOM. Temuan U03/U14/U17/U19 perlu verifikasi ulang menggunakan screen reader dan keyboard pada prototype serta staging produksi. Audit ini menggunakan spot-check pada alur yang dipilih.
- Pada navigasi produk, #B3BAC6 di atas putih memiliki rasio kontras sekitar 1,95:1. Rekomendasi untuk teks normal mengacu ke [WCAG 2.2 – Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).
- Pada Chrome DevTools, satu sampel reload desktop homepage menunjukkan `DomContentLoaded - NavigationStart ≈ 0,72 detik` tanpa throttling. Sampel ini merupakan timing diagnostik pada lingkungan audit, dan belum mencakup pengalaman visual loading atau Core Web Vitals.
- Beberapa UI menampilkan skeleton, carousel/transition, dan loading suggestion TED. Loading state merupakan bagian normal dari interaksi. Durasi yang cukup untuk menilai performa, respons chatbot dan nilai LCP/INP/CLS perlu pengukuran terkontrol serta data lapangan.

## 7. Checklist tahap pertama

- [x] Audit desktop dan mobile (viewport tercatat).
- [x] Walkthrough discovery lewat filter dan menu tantangan bisnis.
- [x] Uji pencarian nama produk dan natural-language query, termasuk existing TED dan recent searches.
- [x] Audit detail INTANK, social proof PAMA, fitur, FAQ dan CTA.
- [x] Audit form produk dan form umum, termasuk marker wajib, scroll, checkbox, CAPTCHA dan feedback validasi dummy.
- [x] Spot-check keyboard, accessible naming, contrast dan responsive readability.
- [x] Kumpulkan screenshot evidence untuk seluruh 19 temuan dan judgement prioritas.
- [x] Dokumentasikan existing strengths dan arah perbaikan untuk case study.
- [ ] Impor evidence inti dan problem clusters ke FigJam dalam tahap Define & Ideation.
- [ ] Lengkapi baseline Lighthouse/PageSpeed Insights dan analytics internal jika tersedia.
- [ ] Validasi asumsi dengan pengguna B2B, sales dan product owner; uji seluruh state submit di test environment.

Laporan ini menjadi referensi untuk wireframe, tiga konsep visual dengan content structure yang sama, perbandingan before/after, dan slide presentasi seleksi. [Kembali ke rencana revamp](../telkomsel-enterprise-revamp-plan.md).
