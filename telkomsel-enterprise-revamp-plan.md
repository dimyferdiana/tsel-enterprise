# UI/UX Design Challenge — Telkomsel Enterprise Website Revamp

**Rencana seleksi UI/UX Designer · Draft strategi dan checklist eksekusi**

- Website yang dikaji — [Telkomsel Enterprise](https://www.telkomsel.com/enterprise).
- Fokus desain — product discovery, kepercayaan calon pelanggan B2B, dan konversi konsultasi yang berkualitas.
- Produk percontohan — [IoT INTANK](https://www.telkomsel.com/enterprise/product-list-iot/iot-intank).
- Deliverable utama — FigJam untuk proses, audit dengan screenshot, tiga konsep visual, Figma untuk desain terpilih dan design system, prototype interaktif di Vercel, serta slide deck case study untuk presentasi seleksi.

Dokumen ini memuat desk research awal dari halaman publik Telkomsel Enterprise dan proposal desain. Audit interaktif desktop dan mobile tanggal 21 Desember 2026 tersedia di [Laporan audit Tahap 1](telkomsel-enterprise-audit/01-audit-desktop-mobile.md). Gunakan laporan tersebut sebagai sumber temuan aktual dan prioritas desain. Perilaku pengguna nyata, efektivitas funnel, pilihan konsep, analytics internal, CRM, brand guideline resmi, dan proses penanganan lead perlu validasi lebih lanjut.

## 1. Tujuan dan arah revamp

**Membantu calon pelanggan memahami kebutuhan bisnisnya, menemukan solusi Telkomsel yang relevan, mengevaluasi manfaatnya, lalu berkonsultasi dengan effort yang wajar.**

Tujuan yang ingin dicapai bersama tim bisnis dan desain meliputi:

- Mempercepat visitor menemukan produk yang sesuai, termasuk visitor yang belum memahami terminologi teknologi Telkomsel.
- Mengkomunikasikan nilai Telkomsel Enterprise secara jelas kepada pengambil keputusan bisnis maupun tim teknis.
- Membangun kepercayaan dengan bukti implementasi, manfaat yang kontekstual, dan informasi produk yang dapat dipelajari atau dibagikan.
- Meningkatkan konversi ke konsultasi sambil menjaga relevansi, keterhubungan kontak, dan kesiapan lead untuk ditindaklanjuti.
- Membuat pengalaman yang konsisten, responsif, aksesibel, dan mudah dikembangkan ke banyak produk.

**How might we** — Bagaimana membantu calon pelanggan B2B menemukan solusi yang cocok bagi masalah bisnisnya dan merasa cukup yakin untuk menghubungi Telkomsel, dengan usaha pencarian dan pengisian data seminimal mungkin?

## 2. Assessment awal website (as-is)

### 2.1 Apa yang sudah tersedia dan patut dipertahankan

| Yang sudah baik | Nilai bagi pengguna dan bisnis |
| --- | --- |
| Katalog solusi yang luas | Memungkinkan eksplorasi portofolio produk. Pada snapshot homepage yang diperiksa terdapat 63 hasil produk, jumlah dapat berubah. |
| Navigasi berdasarkan kategori solusi, sektor, dan tantangan bisnis | Memberikan beberapa cara untuk menemukan produk sesuai cara berpikir pengguna. |
| Filter industri, skala perusahaan, dan kebutuhan bisnis, serta fitur pencarian | Sudah merupakan fondasi untuk discovery dan rekomendasi. |
| Sugesti kebutuhan berbasis TED dan riwayat pencarian | Audit live menunjukkan TED menawarkan reformulasi kebutuhan dan halaman Cari menyimpan riwayat keyword yang bisa dihapus. Ini menjadi fondasi bantuan discovery dan continuity. |
| Segmentasi SME dan Enterprise | Memudahkan penyampaian solusi sesuai skala pelanggan. |
| Studi kasus pelanggan nyata | Kisah Gojek, Pegadaian, PAMA, dan pelanggan lain membantu membangun kredibilitas dengan dampak bisnis yang konkret. |
| Halaman produk dengan use case, manfaat, fitur, FAQ, dan produk terkait | Memungkinkan visitor melakukan evaluasi mandiri sebelum konsultasi. |
| CTA konsultasi umum dan formulir spesifik produk | Visitor dengan kebutuhan tertentu maupun kebutuhan yang belum jelas memiliki jalur untuk menghubungi Telkomsel. |
| Informasi dan insight bisnis | Mendukung awareness, edukasi, dan pertimbangan pada siklus pembelian B2B. |

Sumber observasi — [Homepage Enterprise](https://www.telkomsel.com/enterprise), [segmen Enterprise](https://www.telkomsel.com/enterprise/enterprise-landing-page), [halaman IoT INTANK](https://www.telkomsel.com/enterprise/product-list-iot/iot-intank), dan [formulir konsultasi umum](https://www.telkomsel.com/enterprise/form/konsultasi-sekarang).

### 2.2 Mengapa website berpotensi terasa seperti arsip atau katalog

Struktur publik saat ini memberikan banyak titik masuk dan opsi klasifikasi. Visitor yang sudah mengenal nama produk dapat terbantu oleh pencarian dan katalog. Bagi visitor yang baru mengenali masalah bisnis, banyaknya kategori, nama solusi teknis, dan filter yang tersedia dapat menambah pekerjaan untuk menentukan dari mana harus mulai.

Contoh skenario. Seorang Operations Manager ingin mengetahui mengapa persediaan bahan bakar di lapangan sulit diawasi. Ia mungkin belum mengenal istilah IoT, INTANK, atau kategori yang sesuai. Website perlu membantu menerjemahkan masalah tersebut menjadi pilihan solusi yang dapat dievaluasi.

| Prioritas | Observasi awal dan hipotesis masalah | Dampak potensial | Improvement yang diusulkan |
| --- | --- | --- | --- |
| P0 | Banyak klasifikasi dan pilihan produk. Visitor yang belum memahami solusi harus menavigasi pilihan untuk memahami relevansi. | Decision friction, pencarian berulang, keluar sebelum menemukan produk. | Jalur discovery dari kebutuhan bisnis, rekomendasi dengan alasan, akses pencarian produk yang jelas. |
| P0 | Manfaat produk dan bukti keberhasilan sudah ada, tersebar dalam katalog, halaman produk, dan studi kasus. | Visitor harus menggabungkan informasi sendiri untuk menilai kesesuaian. | Susun hierarchy berdasarkan outcome → use case → cara kerja → bukti → konsultasi. |
| P0 | Form umum dan form produk meminta sejumlah informasi kontak, perusahaan, dan kebutuhan sekaligus. | Effort terasa besar, terutama di mobile atau bagi visitor pada tahap eksplorasi. | Gunakan konteks produk otomatis, pilihan kebutuhan, formulir ringkas, dan pengayaan data bertahap. |
| P0 | Banyak CTA dan beberapa jalur konsultasi tersedia. | Konteks produk atau asal CTA berpotensi hilang saat berpindah halaman. | Satu pola CTA konsultasi yang konsisten dengan produk atau kebutuhan terpilih tetap terbawa. |
| P1 | Filter dan materi industri memberi fondasi untuk relevansi. Kemampuan mengingat preferensi antar-kunjungan belum terverifikasi. | Returning visitor mungkin harus mengulang proses discovery. | Uji personalisasi ringan berdasarkan preferensi dan riwayat yang diizinkan. |
| P1 | Siklus pembelian B2B melibatkan banyak stakeholder dengan kebutuhan informasi berbeda. | Bukti yang dibutuhkan saat evaluasi teknis atau persetujuan bisnis sulit ditemukan jika terlalu dalam. | Bedakan ringkasan bisnis yang mudah dipindai dan detail teknis yang bisa diperluas, serta tautkan studi kasus relevan. |
| P1 | Kebutuhan konsistensi visual dan interaksi di banyak kategori produk perlu pemeriksaan desain. | Potensi beban maintenance, inkonsistensi, dan pengalaman mobile yang berbeda. | Audit komponen dan susun pola halaman reusable berdasarkan design guideline Telkomsel. |

Riset lanjutan perlu membuktikan tingkat dan penyebab masalah tersebut. Hipotesis ini dapat diganti apabila hasil pengujian menunjukkan kendala yang berbeda. P0 berarti prioritas pekerjaan untuk prototype seleksi; P1 berarti perbaikan lanjutan atau elemen pendukung.

### 2.3 Checklist audit visual, UX, dan teknis

- [x] Inventaris awal struktur navigasi, katalog, filter, studi kasus, dan formulir melalui halaman publik.
- [x] Dokumentasikan screenshot homepage desktop dan mobile (1440 × 900 dan 390 × 844), navigasi solusi, pencarian, filter, halaman INTANK, dan form konsultasi.
- [x] Periksa first impression, kejelasan value proposition dan primary CTA, hierarki visual, kepadatan konten, keterbacaan, serta keterlihatan social proof.
- [x] Walkthrough dari homepage berdasarkan kebutuhan dan pencarian nama INTANK. Catat langkah dan titik putus konteks dalam laporan audit.
- [x] Periksa halaman produk dari finder, akses CTA, informasi fitur, studi kasus, dan FAQ.
- [ ] Uji direct entry dari search engine/campaign pada sesi yang berbeda dalam validasi berikutnya.
- [x] Audit form publik berdasarkan penanda wajib, scroll, validasi email dummy, fokus, status tombol, persetujuan, dan CAPTCHA.
- [x] Audit aksesibilitas terarah pada desktop dan mobile, termasuk keyboard navigation, semantik, rasio kontras anchor menu, nama kontrol, dan alt text.
- [ ] Validasi menyeluruh ukuran touch target, screen reader, seluruh status form di lingkungan uji, serta baseline waktu task dengan peserta.
- [ ] Ambil baseline Lighthouse desktop/mobile, PageSpeed Insights, dan data Core Web Vitals lapangan jika tersedia.
- [x] Susun screenshot evidence dalam laporan audit menggunakan format **observasi → bukti → hipotesis dampak → solusi → prioritas**.
- [ ] Pindahkan evidence prioritas ke FigJam untuk clustering dan ideation.
- [ ] Jika mendapat akses, cek analytics funnel, search terms, no-result search, form drop-off, sumber traffic, dan kualitas lead menurut sales.

## 3. Target pengguna dan kebutuhan B2B

Hipotesis segmen untuk studi ini, sebelum interview pengguna.

| Segmen | Kebutuhan utama | Informasi yang membantu keputusan |
| --- | --- | --- |
| Business owner / decision maker | Memahami nilai bisnis, penghematan dan risiko. | Business outcome, studi kasus, kredibilitas Telkomsel, langkah konsultasi. |
| Operations Manager | Mencari solusi untuk kendala operasional tertentu. | Use case di industri sendiri, cara kerja, kemudahan adopsi, estimasi lingkup implementasi. |
| IT / Engineering Manager | Memeriksa feasibility dan integrasi. | Arsitektur/sensor/konektivitas, persyaratan teknis, FAQ, dokumentasi resmi yang tersedia. |
| Procurement / evaluator | Mengumpulkan bahan justifikasi dan evaluasi vendor. | Ringkasan yang mudah dibagikan, studi kasus, informasi engagement dan kontak sales. |

Prioritaskan Operations Manager sebagai **primary persona** untuk IoT INTANK, dengan decision maker dan tim IT sebagai secondary persona. Buat journey berdasarkan intent dan tahap pembelian, karena satu visitor dapat menjalankan berbagai peran dan kembali beberapa kali.

- [ ] Tulis dua Jobs to Be Done yang spesifik (menemukan solusi masalah dan mengevaluasi solusi sebelum kontak sales).
- [ ] Petakan journey awareness → discovery → evaluation → consultation → sales follow-up.
- [ ] Siapkan pertanyaan untuk product marketing, sales, dan calon pengguna mengenai hambatan dan kebutuhan informasi.
- [ ] Jika akses responden terbatas, lakukan usability walkthrough dengan rekan sebagai feedback arah awal dan sebutkan keterbatasannya dalam presentasi.

## 4. Scope produk percontohan — IoT INTANK

**Alasan pemilihan.** INTANK memiliki masalah bisnis yang mudah dijelaskan (visibilitas stok aset cair di berbagai lokasi), produk dengan manfaat teknis dan operasional, serta bukti penerapan pada industri nyata. Karakter ini memungkinkan revamp menunjukkan kemampuan discovery, product storytelling, konsistensi desain lintas halaman dan lead generation dalam satu journey.

Produk ini menawarkan pemantauan aset cair melalui sensor dan visibilitas status persediaan secara remote. Studi kasus PAMA menjelaskan pemantauan bahan bakar serta distribusi di lingkungan pertambangan. Homepage Telkomsel menampilkan klaim penghematan operasional 35% dan peningkatan akurasi stok 20% pada konteks kisah PAMA. Gunakan angka dengan atribusi ke case tersebut; validasi basis perhitungan dan konteks dengan product owner sebelum penggunaan produksi. [IoT INTANK](https://www.telkomsel.com/enterprise/product-list-iot/iot-intank) · [Studi kasus PAMA](https://www.telkomsel.com/enterprise/testimoni-view-list/pama) · [Homepage Enterprise](https://www.telkomsel.com/enterprise)

**Scope prototype (must-have)**

- [ ] Homepage Enterprise dengan jalur discovery, akses pencarian/katalog, social proof, dan CTA konsultasi.
- [ ] Interaksi pencarian atau discovery berdasarkan kebutuhan (misalnya efisiensi aset → pertambangan → rekomendasi INTANK). Tawarkan pilihan untuk melewati pertanyaan dan melihat katalog.
- [ ] Halaman detail INTANK, termasuk use case, manfaat, alur kerja, bukti pelanggan, FAQ, dan CTA.
- [ ] Form konsultasi kontekstual beserta validasi, gagal, loading, dan sukses yang disimulasikan.
- [ ] Skenario personalisasi first visit, returning visitor yang mengizinkan preferensi, serta pengalaman jika personalisasi dinonaktifkan.
- [ ] Responsive desktop dan mobile, dengan komponen halaman produk yang dapat digunakan kembali.

Halaman/fitur tambahan jika waktu tersedia mencakup listing yang lebih lengkap, detail studi kasus PAMA, serta visualisasi cara kerja INTANK yang interaktif. Produk lainnya cukup diwakilkan beberapa kartu yang faktanya bersumber dari Telkomsel dan ditautkan ke halaman resmi. Keseluruhan portofolio dan CMS menjadi scope rollout berikutnya.

## 5. Alur lead saat ini dan alur yang diusulkan

### 5.1 Existing lead journey (as-is)

```mermaid
flowchart TD
    A[Homepage Enterprise] --> B[Menu solusi / pencarian / filter]
    B --> C[Hasil atau kategori produk]
    C --> D[Detail produk]
    F[Search engine / link campaign] -. kemungkinan direct entry .-> D
    A --> E[CTA konsultasi umum]
    D --> G[CTA konsultasi produk]
    C --> E
    E --> H[Form konsultasi umum]
    G --> I[Form spesifik produk]
    H --> J[Pesan konfirmasi]
    I --> J
    J --> K[Follow-up oleh tim Telkomsel]
```

Jalur konsultasi umum, konsultasi produk, dan pesan konfirmasi tersedia pada halaman publik. Routing ke tim sales, integrasi CRM, SLA aktual, serta outcome lead perlu dikonfirmasi oleh stakeholder. Form umum menyebut balasan dalam tiga hari kerja, sedangkan halaman produk menyebut follow-up dari Solution Expert. Jangan menetapkan SLA baru dalam mockup tanpa konfirmasi. [Form umum](https://www.telkomsel.com/enterprise/form/konsultasi-sekarang) · [IoT INTANK](https://www.telkomsel.com/enterprise/product-list-iot/iot-intank)

### 5.2 Proposed lead journey (to-be)

```mermaid
flowchart TD
    A[Homepage / direct product entry] --> B{Intent visitor}
    B -->|Sudah tahu produk| C[Pencarian / katalog / detail]
    B -->|Punya masalah bisnis| D[Pilih kebutuhan, opsional industri]
    B -->|Ingin diskusi langsung| H[Form konsultasi umum]
    D --> E[Beberapa rekomendasi dan alasan]
    E --> C
    C --> F[Detail produk: manfaat, bukti, fitur, FAQ]
    F --> G[Form kontekstual]
    H --> I[Submit konsultasi]
    G --> I
    I --> J[Konfirmasi dan langkah berikutnya]
    J --> K[Opsional: tambah detail kebutuhan]
    J --> L[Sales qualification dan follow-up]
    K --> L
```

Prinsip interaksi:

- Visitor tanpa produk pilihan dapat langsung meminta arahan dari tim konsultasi.
- Visitor dari iklan atau Google yang sudah berada di halaman produk tetap dapat melihat value proposition dan berkonsultasi tanpa memulai ulang discovery.
- Rekomendasi menjelaskan hubungan antara kebutuhan visitor dan manfaat produk, dengan opsi mengubah pilihan.
- Konteks produk, kebutuhan dan sumber CTA dibawa ke formulir. Informasi yang dipilih visitor terlihat dan dapat diedit bila perlu.
- Setelah submit, tampilkan status dan ekspektasi langkah berikutnya. Visitor boleh menambahkan detail untuk membantu persiapan tim sales.

## 6. Usulan lead form yang ringan dan berkualitas

### 6.1 Existing vs proposal

| Data | Form umum saat ini | Form INTANK saat ini | Proposal form INTANK |
| --- | --- | --- | --- |
| Nama lengkap | Ada | Ada | Wajib |
| Email | Ada | Ada | Email kerja diutamakan, atau pilih HP sebagai kanal kontak |
| Nomor HP | Ada | Ada | Alternatif kanal kontak, atau opsional sebagai kontak kedua |
| Perusahaan | Ada | Ada | Wajib |
| Industri | Ada | Ada | Opsional; dapat terisi dari pilihan discovery dengan konfirmasi |
| Skala perusahaan | Ada | Ada | Opsional untuk pengayaan lead |
| Produk yang diminati | Pilihan produk | Terkonteks pada halaman | Otomatis INTANK, tampilkan sebagai ringkasan yang bisa diubah |
| Kebutuhan/pertanyaan | Area teks | Area teks | Pilihan kebutuhan yang ringkas, detail bebas opsional |
| Persetujuan / kebijakan | Ada | Ada | Informasi pemrosesan data dan pilihan yang jelas sesuai kebijakan Telkomsel |

Audit UI interaktif mengonfirmasi delapan field bertanda wajib pada form umum, serta enam field bertanda wajib dan satu textarea tanpa tanda wajib pada form INTANK. Keduanya memiliki dua checkbox (salah satunya berlabel opsional), reCAPTCHA, dan tombol Kirim yang awalnya disabled. Pengujian end-to-end submission memerlukan lingkungan uji dan konfirmasi sales. [Evidence audit form](telkomsel-enterprise-audit/01-audit-desktop-mobile.md#u16--beban-pengisian-form-konsultasi-tinggi) · [Form umum](https://www.telkomsel.com/enterprise/form/konsultasi-sekarang) · [Form INTANK](https://www.telkomsel.com/enterprise/product-list-iot/iot-intank)

### 6.2 Rekomendasi pengalaman

**Langkah 1 — Ajukan konsultasi.** Empat informasi utama yang perlu diisi:

1. Nama.
2. Nama perusahaan.
3. Pilih satu kanal kontak, email kerja atau nomor HP, lalu isi sesuai pilihan. Validasi email atau nomor tanpa mewajibkan kedua kontak. Pertimbangkan pengecualian email pribadi untuk bisnis yang belum memiliki domain perusahaan.
4. Kebutuhan saat ini, misalnya *Pantau stok bahan bakar*, *Pantau beberapa lokasi*, *Diskusikan implementasi*, atau *Masih eksplorasi*. Isian bebas tersedia jika memilih kebutuhan lain.

Tampilkan ringkasan produk yang dipilih dengan link edit. Untuk konsultasi umum, beri pilihan produk atau status belum tahu. Opsi persetujuan serta penjelasan penggunaan data diletakkan dekat CTA submit. Contoh CTA yang konsisten adalah **Ajukan konsultasi**.

**Langkah 2 (opsional setelah berhasil)** — Tawarkan pengisian industri, skala perusahaan, jumlah lokasi/tangki, target implementasi, kontak kedua, atau catatan tambahan. Labeli sebagai opsional, jelaskan manfaat bagi persiapan konsultasi dan beri pilihan selesai. Pastikan pengayaan terhubung dengan lead pertama pada implementasi produksi.

### 6.3 Cara menjaga kualitas lead

- Nama dan perusahaan membantu identifikasi calon pelanggan, kontak yang valid memungkinkan tindak lanjut, pilihan kebutuhan dan produk membantu routing.
- Sinyal fit meliputi relevansi kebutuhan, tipe perusahaan/industri, dan use case. Sinyal intent meliputi permintaan konsultasi dan rencana implementasi yang mungkin dapat ditambahkan.
- Lead awal dianggap dapat ditindaklanjuti jika informasi perusahaan, kontak, dan kebutuhan tersedia. Status qualified ditetapkan sales setelah validasi kriteria bisnis. Kriteria final disepakati dengan marketing dan sales; lead eksplorasi tetap dapat masuk jalur nurturing bila disetujui.
- Metadata produk, halaman asal, sumber campaign, dan pilihan kebutuhan cukup dikirim secara terstruktur. Jangan ikutkan isi form atau kontak mentah dalam web analytics.
- Buat validasi per field yang mudah dipahami (label, inline error, fokus otomatis ke error pertama), tombol dengan loading state, retry saat gagal, dan pencegahan submit ganda. Jaga data saat error pada sesi yang sama.
- Tampilkan link kebijakan privasi dan tujuan penggunaan data sesuai proses persetujuan Telkomsel. Persetujuan komunikasi pemasaran tambahan dapat disajikan terpisah dan opsional jika diperlukan.

- [ ] Review field dengan sales untuk menentukan input minimum yang cukup untuk routing dan follow-up.
- [ ] Desain default, focus, error, loading, success, dan optional enrichment state di Figma.
- [ ] Implementasikan form simulasi pada prototype, gunakan data contoh dan tampilkan bahwa konsultasi hanya merupakan demo seleksi.
- [ ] Uji kecepatan pengisian, pemahaman field, validasi mobile, pilihan intent dan konfirmasi sukses.

## 7. Personalisasi dengan cookies

Personalisasi dapat mengurangi repetisi dan meningkatkan relevansi discovery. Audit menemukan riwayat pencarian yang dapat dihapus dan sugesti kebutuhan melalui TED. Jadikan keduanya fondasi, kemudian perluas dengan rekomendasi berbasis aturan sederhana dari preferensi yang dipilih pengguna. Mekanisme ini lebih mudah dievaluasi dan dipelihara di banyak produk. [Evidence fitur existing](telkomsel-enterprise-audit/evidence/M34-mobile-recent-search.jpg)

| Kondisi | Pengalaman yang diusulkan |
| --- | --- |
| First-time visitor | Homepage default dengan pilihan kebutuhan, industri, katalog, pencarian, dan konsultasi umum. |
| Visitor memilih kebutuhan/industri dalam sesi | Rekomendasikan solusi yang sesuai dan jelaskan alasannya, contohnya INTANK karena pilihan efisiensi aset. |
| Returning visitor yang mengizinkan personalisasi | Tampilkan bagian *Lanjutkan eksplorasi*, produk terakhir, dan studi kasus relevan. Beri opsi mengubah preferensi. |
| Visitor menolak atau menghapus preferensi | Tampilkan homepage default dan jalur discovery yang berfungsi penuh. |

Contoh aturan demo adalah `industry = pertambangan` dan `need = efisiensi-aset` → tampilkan kartu INTANK dengan penjelasan yang relevan. Simpan hanya ID kategori/produk dan preferensi yang diperlukan di first-party cookie jika pengguna mengizinkan; contoh masa simpan 30 hari untuk diuji dan dikonfirmasi. Jangan menyimpan nama, email, atau nomor telepon dalam cookie personalisasi. Preferensi tidak boleh dianggap sebagai fakta perusahaan sebelum pengguna mengonfirmasi.

Telkomsel memiliki kebijakan privasi dan cookie serta banner publik. Rancangan consent, retensi, penghapusan preferensi, dan penggunaan data untuk analitik maupun personalisasi perlu diselaraskan dengan tim privacy/compliance sebelum production. [Kebijakan Privasi Telkomsel](https://www.telkomsel.com/kebijakan-privasi)

- [ ] Desain kontrol personalisasi, penolakan yang mudah, dan fitur reset preferensi yang dapat diakses kembali.
- [ ] Demonstrasikan dua hasil distinct, homepage default dan returning visitor setelah memilih efisiensi aset.
- [ ] Test reload, perubahan minat, reset preferensi dan fallback jika penyimpanan cookies diblokir.
- [ ] Identifikasi data yang diizinkan dan pemilik aturan rekomendasi di fase implementasi.

## 8. Struktur informasi yang dipakai oleh ketiga konsep visual

Selesaikan IA, content hierarchy, draft copy, CTA, dan user flow bersama terlebih dahulu. Ketiga konsep menggunakan **konten, urutan section, fungsi, interaksi, produk, dan CTA yang sama**. Perbedaan hanya pada ekspresi visual, misalnya tipografi, grid visual, warna brand yang diterapkan, imagery, surface dan treatment motion. Ini membuat penilaian per konsep lebih adil.

### 8.1 Homepage Enterprise

| Urutan | Section | Tujuan |
| --- | --- | --- |
| 1 | Header & navigation | Menunjukkan posisi Enterprise, akses solusi/industri, pencarian, bahasa dan konsultasi. |
| 2 | Hero value proposition | Memahami dengan cepat apa yang dapat dibantu Telkomsel. CTA utama untuk menemukan solusi dan CTA konsultasi. |
| 3 | Guided discovery | Pilih tujuan/kebutuhan bisnis dengan pilihan industri opsional. |
| 4 | Rekomendasi solusi | Menampilkan beberapa produk terkait, alasan rekomendasi, dan link ke katalog lengkap. |
| 5 | Customer stories & proof | Membantu visitor mengevaluasi kredibilitas; sajikan hasil bisnis dengan konteks pelanggan. |
| 6 | Portofolio solusi dan sektor industri | Mengakomodasi eksplorasi terstruktur dan visitor yang sudah punya target. |
| 7 | Insight bisnis | Menopang edukasi dan awareness. |
| 8 | Consultation CTA & footer | Memberikan langkah lanjut yang jelas dan akses informasi perusahaan serta kebijakan privasi. |

### 8.2 Halaman IoT INTANK

| Urutan | Section | Isi / tujuan |
| --- | --- | --- |
| 1 | Breadcrumb dan hero | Nama INTANK, outcome monitoring aset cair, visual konteks industri, CTA konsisten. |
| 2 | Business challenges & benefits | Hubungkan masalah pemantauan persediaan dengan visibilitas dan manfaat operasional. |
| 3 | Use cases | Contoh penggunaan yang tercantum pada sumber resmi, termasuk pemantauan tangki dan distribusi. |
| 4 | How it works & features | Visualisasi sensor → konektivitas → pemantauan dashboard; detail produk yang telah diverifikasi. |
| 5 | Customer story | Kisah PAMA, konteks masalah, solusi, dan hasil yang dipublikasikan Telkomsel. |
| 6 | FAQ | Bantu evaluasi teknis seperti kompatibilitas tangki dan jenis cairan. |
| 7 | Consultation | Form ringkas dengan konteks INTANK serta ekspektasi tindak lanjut. |
| 8 | Related products dan footer | Memungkinkan visitor melanjutkan eksplorasi solusi terkait. |

Contoh arah copy hero untuk eksplorasi desain (draft copy, perlu review brand/product marketing).

- Homepage — “Temukan solusi digital untuk setiap tantangan bisnis Anda.”
- INTANK — “Pantau persediaan aset cair di berbagai lokasi dengan IoT INTANK.”
- CTA discovery — “Temukan solusi bisnis”.
- CTA konsultasi — “Konsultasi sekarang”.

- [ ] Buat sitemap dan flow final di FigJam.
- [ ] Buat wireframe low-fidelity homepage, halaman hasil, product detail, serta form.
- [ ] Siapkan satu content inventory yang memuat source, headline, deskripsi, CTA, gambar, dan ownership setiap klaim produk.
- [ ] Bekukan urutan section dan copy sebelum membuat tiga konsep visual.

## 9. Tiga alternatif konsep visual

**Iterasi visual 02 berdasarkan feedback pengguna.** Arah eksplorasi terbaru terdiri dari Connected Industry, Engineering Precision, dan Operational Story, dengan Terminal Industries sebagai referensi utama homepage serta SSTR, Clarify, Clinia, AI for Devs, Trois Pas de Côté, Autopilot, dan SafeWorld untuk penjelasan visual produk dan motion. Buka [preview interaktif](telkomsel-visual-exploration-v2/index.html) dan [reasoning, matriks pemilihan serta checklist iterasi](telkomsel-visual-exploration-v2/reasoning.md). Rekomendasi sementara adalah Connected Industry, dengan treatment engineering pada product detail. Bagian di bawah merekam rencana eksplorasi awal.

### A. Enterprise Clarity

**Arah visual** — bersih, meyakinkan, mudah dipindai. White/neutral surface dominan, aksen merah Telkomsel pada CTA dan brand moment, grid modular, headline kuat, foto industri dan customer proof dengan hierarki yang jelas. Gunakan style guide resmi apabila sudah tersedia.

**Reasoning.** Enterprise menjual solusi yang kompleks. Treatment yang tenang dan penggunaan aksen terkendali memberi ruang untuk menjelaskan manfaat, membedakan peran CTA dan meningkatkan scanability bagi decision maker dengan waktu terbatas. Komponen modular mendukung banyak kategori produk.

**Trade-off.** Berpotensi terlihat generik jika visual brand, imagery dan tipografi kurang khas. Perlu detail art direction yang kuat sekaligus konsisten dengan Telkomsel.

### B. Human Impact / Editorial

**Arah visual** — lebih hangat dan berbasis fotografi kontekstual. Gambar pelanggan, pekerja, dan lingkungan industri dengan crop editorial, typography yang ekspresif, layout lebih dinamis di dalam section yang sama, dan treatment dramatis untuk studi kasus.

**Reasoning.** Memperkuat hubungan antara teknologi, manusia, dan dampak nyata pada bisnis. Cocok untuk perusahaan yang ingin menonjolkan keberhasilan penggunaan solusi dalam situasi riil.

**Trade-off.** Kualitasnya bergantung pada aset gambar dan studi kasus yang memadai, serta perhatian ekstra terhadap kontras, responsivitas, dan ukuran media.

### C. Connected Technology

**Arah visual** — modern dan berorientasi teknologi. Surface gelap sebagai aksen atau section tertentu yang selaras guideline, visual data/network, ilustrasi sensor dan monitoring, serta motion ringan untuk menggambarkan konektivitas sistem. Konten tetap sama termasuk use cases, bukti pelanggan, FAQ dan form.

**Reasoning.** Menegaskan kompetensi Telkomsel dalam teknologi dan membantu evaluasi produk seperti IoT. Membuat cara kerja solusi lebih mudah divisualisasikan bagi technical buyer.

**Trade-off.** Perlu kontrol terhadap efek visual agar aksesibel, dapat di-load cepat, dan tetap mudah dipahami business decision maker. Maintenance treatment visual bisa lebih tinggi saat diperluas ke banyak produk.

### 9.1 Cara membuat dan memilih alternatif

- [ ] Buat tiga moodboard berisi referensi typography, visual/grid, imagery, CTA, dan surface. Gunakan [Awwwards](https://www.awwwards.com/) untuk mengumpulkan contoh style yang sesuai.
- [ ] Pelajari [Vodafone Business Digital Solutions](https://www.vodafone.com/business/products/digital-solutions) untuk bagaimana produk diterjemahkan ke manfaat dan use case, serta [AT&T Enterprise](https://www.business.att.com/enterprise) untuk customer proof dan jalur sales. Catat pola yang bisa diadaptasi ke konteks Telkomsel.
- [ ] Buat 2–3 sketsa visual internal per konsep melalui VS Code/Codex, lalu pilih satu representasi paling kuat dari tiap konsep.
- [ ] Sajikan perbandingan tiga konsep pada homepage dan product detail dengan section dan copy identik, serta preview form dan tampilan mobile yang setara.
- [ ] Periksa setiap konsep terhadap prinsip design guideline, CTA, keterbacaan, aksesibilitas, kompleksitas build dan maintenance.
- [ ] Nilai dengan matriks keputusan dan ambil feedback dari reviewer/pengguna yang tersedia. Perlihatkan alasan pemilihan dalam presentasi.

### 9.2 Matriks pemilihan konsep (contoh penilaian awal)

Skala 1–5, semakin tinggi semakin sesuai. Bobot dan skor di bawah merupakan penilaian awal berdasarkan karakter arah visual. Validasi dan revisi setelah melihat desain aktual serta mendapatkan hasil review usability.

| Kriteria | Bobot | A | B | C |
| --- | ---: | ---: | ---: | ---: |
| Kejelasan informasi dan discovery | 30% | 5 | 4 | 4 |
| Kepercayaan dan dukungan terhadap konsultasi | 25% | 4 | 5 | 4 |
| Kesesuaian brand Telkomsel | 20% | 5 | 4 | 4 |
| Skalabilitas komponen dan maintenance | 15% | 5 | 4 | 3 |
| Responsivitas, aksesibilitas dan performance | 10% | 4 | 4 | 3 |
| **Total berbobot (maks. 5)** | **100%** | **4,65** | **4,25** | **3,75** |

### 9.3 Rekomendasi konsep untuk dilanjutkan — Enterprise Clarity (A)

Konsep A menjadi kandidat awal karena mengutamakan kejelasan saat visitor harus memahami banyak produk, penggunaan aksen brand yang terarah, dan komponen reusable. Ini sejalan dengan tujuan utama revamp yang berfokus pada discovery serta kualitas konsultasi. Konsep B dan C dapat lebih unggul pada engagement emosional atau ekspresi teknologi, sehingga hasil review visual dan feedback pengguna tetap menjadi pertimbangan pemilihan final.

Penjabaran konsep A:

- **Layout.** Gunakan grid responsif, lebar paragraf yang nyaman, whitespace terukur dan hierarki section yang konsisten. Pada mobile, informasi dan CTA utama muncul sebelum konten mendalam.
- **Identitas brand.** Terapkan logo, warna, tipografi, grid, bentuk, dan iconography yang disetujui Telkomsel. Jika file guideline resmi belum diperoleh, inventarisasi style publik dan tandai nilai sebagai asumsi sementara.
- **Imagery.** Gunakan fotografi problem industri dan aset/sensor produk yang relevan, dengan atribusi atau izin penggunaan aset sesuai konteks. Ilustrasi produk konseptual diberikan label ilustrasi.
- **Discovery.** Gunakan kartu kebutuhan bisnis dengan pilihan dan feedback yang jelas, alasan rekomendasi singkat, dan akses menuju katalog lengkap.
- **Product storytelling.** Buat komponen benefit, use-case cards, cara kerja, customer proof dengan sumber, dan FAQ yang mudah dipindai.
- **CTA system.** Bedakan tindakan utama (mencari solusi atau berkonsultasi sesuai konteks halaman) dan tindakan pendukung (mempelajari produk atau bukti pelanggan) dengan hierarchy visual yang konsisten.
- **Motion.** Jika digunakan, limit pada transisi antarkondisi, feedback interaksi, dan penjelasan cara kerja. Dukung reduced motion.
- **Form.** Form ringkas menggunakan label yang jelas, kebutuhan kontekstual, dan status submit/error/success yang konsisten.

## 10. Figma, design guideline dan engineering handoff

Tujuan Figma adalah menunjukkan kemampuan memelihara desain bersama tim; prototype kode menjadi bukti interaksi pada perangkat nyata.

- [ ] Minta brand guideline, design library, aset/logo, ikon, font dan panduan tone of voice Telkomsel Enterprise apabila dapat dibagikan untuk challenge.
- [ ] Buat halaman Figma `01 Audit`, `02 Foundations`, `03 Components`, `04 Explorations`, `05 Final Design`, dan `06 Handoff` sesuai kebutuhan.
- [ ] Buat variables/styles untuk warna semantic (text, surface, border, action, feedback), typography, spacing, radius, dan elevation yang mengacu ke sumber brand.
- [ ] Gunakan component properties, variants, dan Auto Layout untuk header/nav, button, input/select, card solusi, chip/filter, proof card, FAQ, dan form state.
- [ ] Jika komponen library resmi tersedia, gunakan instance dan dokumentasikan komponen existing yang dipakai serta extension yang dibutuhkan. Jika belum tersedia, demonstrasikan library turunan dengan penanda asumsi dan source.
- [ ] Siapkan homepage dan INTANK desktop/mobile final, termasuk discovery, rekomendasi, personalisasi, dan seluruh status form.
- [ ] Demonstrasikan reusability dengan mengubah token atau variant pada satu komponen serta penggunaan instance yang mengikuti perubahan, misalnya CTA atau kartu produk.
- [ ] Dokumentasikan mapping token/component Figma ke implementasi CSS/React, serta kebutuhan interaksi dan responsivitas untuk developer.

## 11. Tools dan prototype deliverables

| Tool | Penggunaan | Output |
| --- | --- | --- |
| Browser / screenshot / DevTools | Audit halaman dan alur publik, responsive check, inspect style. | Evidence dan baseline audit. |
| FigJam | Ideation, problem mapping, journey, benchmark, IA, prioritas dan evaluasi konsep. | Board yang menunjukkan proses dan keputusan. |
| Awwwards | Eksplorasi style dan art direction untuk tiga konsep. | Moodboard dengan sumber dan catatan pola visual. |
| VS Code / Codex | Rapid exploration dan coding beberapa alternatif awal, iterasi serta implementasi interaksi final. | Preview alternatif, prototype source code yang dapat dijalankan. |
| Figma | Desain final dan demonstrasi maintainability design system. | Desain high-fidelity, variables, components dan handoff notes. |
| Figma Slides atau PowerPoint | Menyusun case study seleksi dengan narasi, evidence audit, perbandingan konsep dan live demo. | Slide deck 16:9 yang dapat diedit, PDF sebagai versi shareable. |
| Vercel | Deploy prototype web interaktif agar reviewer dapat mencoba langsung. | URL publik prototype final. |
| Lighthouse / PageSpeed Insights / axe / DevTools | Audit performance, mobile, accessibility dan interaction quality. | Hasil QA dan issue log. |

**Implementasi prototype.** Untuk minimasi setup, gunakan satu codebase berbasis Next.js/React atau Vite/React dengan data konten bersama, komponen reusable, dan variasi theme/CSS untuk tiga konsep. Buat route atau halaman review untuk perbandingan jika bermanfaat; terapkan konsep terpilih pada journey lengkap. Prototype challenge dapat berjalan dengan simulasi form, personalisasi dan hasil pencarian berbasis data terkontrol.

- [ ] Setup project source dengan routing, shared data, design tokens, dan komponen utama.
- [ ] Implementasikan tiga preview visual dengan konten dan struktur yang sama (bila waktu terbatas, fokus pada hero + beberapa section identik dan product detail representative).
- [ ] Implementasikan konsep terpilih sepanjang journey utama, termasuk state interaksi, error, empty search, dan rekomendasi.
- [ ] Gunakan data contoh saat submit; beri penanda kecil bahwa ini prototype seleksi dengan pengiriman simulasi. Batasi demonstrasi form pada data dummy.
- [ ] Uji di viewport mobile, tablet, dan desktop; pastikan navigation, keyboard, filter, CTA, dan form berfungsi.
- [ ] Deploy ke Vercel, verifikasi URL publik pada incognito dan perangkat lain, serta pastikan seluruh link demo dapat dipakai reviewer.
- [ ] Sertakan link Figma, FigJam, dan Vercel di halaman/slide penyerahan.

## 12. Expected results dan pengukuran

Tetapkan baseline sebelum membandingkan peningkatan. Target kuantitatif di bawah adalah **target aspiratif/hipotesis evaluasi** yang perlu direvisi setelah mengetahui performa saat ini, volume traffic, serta definisi kualitas lead dari Telkomsel.

| Objective | Metrik / cara hitung | Expected result awal |
| --- | --- | --- |
| Discovery lebih mudah | Task success (peserta yang menemukan produk sesuai skenario / peserta); waktu menemukan produk. | ≥80% task success dan penurunan median waktu dibanding pengalaman saat ini dalam usability test. |
| Konsultasi lebih mudah | Form completion rate = successful submissions / unique form starts; median waktu pengisian. | Peningkatan completion rate, waktu lebih singkat, target form ringkas sekitar 1 menit (uji dengan pengguna). |
| Konversi yang berkualitas | **Primary business KPI — qualified leads / eligible sessions**. Qualified sesuai kriteria sales yang disepakati. | Arah peningkatan rasio qualified leads; ukur setelah sales menyelesaikan validasi. |
| Kualitas kontak dan kebutuhan | Contactable leads / valid leads; qualified leads / valid leads; spam/duplicate rate. | Kualitas kontak dan proporsi qualified lead tetap baik; spam terkendali. |
| Relevansi returning experience | Klik rekomendasi / eligible returning sessions; task success untuk kembali ke produk. | Visitor lebih cepat melanjutkan eksplorasi; ukur untuk segmen yang mengizinkan personalisasi. |
| Design system | Persentase komponen final yang memakai instance library/tokens yang telah ditentukan. | Prioritaskan 100% komponen inti menggunakan token dan reusable component. |
| Aksesibilitas | Pemeriksaan kriteria relevan WCAG 2.2 AA (kontras, label, navigasi keyboard, focus, target size dan feedback). | Tidak ada blocker pada alur utama; dokumentasikan temuan dan perbaikan. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) |
| Performance | LCP, INP, dan CLS pada data lapangan; Lighthouse sebagai diagnostic ketika prototype. | Target p75 LCP ≤2,5 detik, INP ≤200 ms, CLS ≤0,1 pada implementasi produksi, per mobile/desktop. [Core Web Vitals](https://web.dev/articles/vitals) |

### Rencana event tracking

Rancang event untuk menghubungkan discovery hingga follow-up. Implementasi production membutuhkan analytics dan integrasi CRM yang disepakati.

| Event | Properti atau manfaat |
| --- | --- |
| `discovery_start`, `discovery_complete` | Entry point, category/industry ID, identifikasi langkah yang ditinggalkan. |
| `search_performed`, `search_no_results` | Kategori pencarian yang telah dinormalisasi dan bebas PII, jumlah hasil. |
| `recommendation_click`, `product_view` | ID produk, source section, recommendation reason ID. |
| `consultation_cta_click`, `form_start` | Produk, page type dan CTA location. |
| `form_validation_error` | Field ID dan tipe kesalahan tanpa value input. |
| `lead_submit_success`, `lead_submit_error` | Outcome submit, tipe error, dan ID pseudonim yang disetujui untuk analisis agregat. |
| `lead_qualified`, `lead_disqualified` | Hasil validasi sales dan alasan yang terstruktur, terhubung ke funnel secara aman. |

- [ ] Buat funnel dashboard blueprint dengan segmentasi device, traffic source, new/returning, serta entry homepage/product page.
- [ ] Tentukan definisi unique lead, eligible session, spam, duplicate, qualified lead, dan periode atribusi bersama marketing/sales.
- [ ] Peroleh data baseline dan hasil qualified lead sebelum mengklaim dampak bisnis.

## 13. Plan eksekusi dan estimasi waktu

Contoh timebox **5 hari kerja fokus (sekitar 36–40 jam)**, termasuk pengerjaan slide deck. Sesuaikan dengan deadline seleksi. Jika waktu lebih singkat, pertahankan satu end-to-end journey yang dapat diuji, dengan tiga konsep pada set section yang sama dan konsep final secara lengkap.

| Tahapan | Waktu | Pekerjaan | Output / keputusan |
| --- | --- | --- | --- |
| 1. Discover & audit | Hari 1 (7–8 jam) | Audit homepage, journey dan form; benchmark; evidence; persona/JTBD; prioritas; mulai outline deck. | Laporan audit dengan screenshot, FigJam audit, baseline yang tersedia, scope INTANK, storyboard deck. |
| 2. Define & ideation | Hari 2 (6–7 jam) | As-is/to-be, IA, copy, wireframe, skenario personalisasi dan form, KPI. | Alur yang disetujui sebagai dasar tiga konsep. |
| 3. Visual exploration | Hari 3 (7–8 jam) | Moodboard, eksplorasi cepat via Codex/VS Code, tiga konsep sebanding, review matriks. | Tiga alternatif visual, keputusan konsep final dan reasoning. |
| 4. Final design & build | Hari 4 (8 jam) | Figma tokens/components, responsive layout, implementasi final di web. | Desain final, komponen inti, prototype interaktif. |
| 5. Validation & handoff | Hari 5 (8–9 jam) | Walkthrough atau usability test singkat, perbaikan prioritas, QA, deploy Vercel, finalisasi slide deck dan dry run presentasi. | URL live yang diuji, Figma/FigJam, deck editable dan PDF, catatan presentasi, roadmap berikutnya. |

### Checklist quality gate

- [x] Audit menyertakan evidence aktual beserta perbedaan observasi dan hipotesis dampak. [Laporan audit](telkomsel-enterprise-audit/01-audit-desktop-mobile.md)
- [ ] Keputusan struktur menjawab discovery, trust dan lead form, dengan traceability ke masalah.
- [ ] Tiga konsep visual menggunakan konten, structure, fungsi dan CTA yang sama.
- [ ] Konsep final terpilih berdasarkan kriteria dan feedback, termasuk trade-off.
- [ ] Figma memperlihatkan penggunaan design guideline dan komponen yang maintainable.
- [ ] Prototype mempunyai journey yang berfungsi dan dapat diakses reviewer via Vercel.
- [ ] Periksa setiap CTA, halaman direct entry, rekomendasi, form invalid/valid, serta cookie accept/reject/reset.
- [ ] Validasi responsive, keyboard, kontras dan performance baseline menggunakan tools yang tersedia.
- [ ] Expected results, metrik, asumsi dan rencana pengujian lanjutan didokumentasikan.
- [ ] Slide deck menampilkan evidence BEFORE, solusi AFTER, ketiga konsep, reasoning, design system, dan demo yang berfungsi.
- [ ] Export PDF, test tautan, dan lakukan rehearsal sesuai durasi presentasi seleksi.

## 14. Validasi cepat selama challenge

Apabila calon pengguna B2B tersedia, lakukan moderated usability test singkat dengan sekitar 3–5 peserta pada website saat ini dan prototype, gunakan skenario setara. Bila hanya ada rekan designer/non-target, gunakan feedback tersebut untuk menemukan masalah usability dan catat batas representativitasnya.

| Skenario | Task peserta | Catatan observasi |
| --- | --- | --- |
| Discovery | Anda mengelola aset bahan bakar di beberapa lokasi dan ingin memantau stok dari kantor. Temukan solusi yang mungkin sesuai. | Task success, waktu, langkah, istilah yang membingungkan, alasan memilih produk. |
| Evaluasi | Anda ingin mengirim rekomendasi ke atasan. Temukan manfaat produk serta bukti penerapannya. | Pemahaman manfaat, kredibilitas, akses informasi teknis dan studi kasus. |
| Lead | Ajukan konsultasi memakai identitas dummy dan jelaskan kapan serta apa yang akan terjadi selanjutnya. | Waktu, completion, error, field yang dirasa berat, ekspektasi follow-up. |
| Returning visit | Kembali ke situs sesudah memilih industri dan kebutuhan. Cari kembali rekomendasi. | Relevansi, kemudahan mengubah pilihan atau menggunakan pengalaman default. |

- [ ] Siapkan script dan task tanpa memberi petunjuk solusi di awal.
- [ ] Gunakan data dummy pada prototype. Pada website publik, berhenti sebelum submit.
- [ ] Counterbalance urutan pengalaman saat membandingkan agar efek belajar berkurang.
- [ ] Catat temuan berdasarkan severity, pola dan prioritas; lakukan iterasi sebelum finalisasi.

## 15. Out of scope untuk seleksi dan roadmap setelah challenge

### Fase lanjutan 1 — Research dan kesiapan produksi

- [ ] Workshop dengan enterprise marketing, sales, product owner, brand, privacy, dan engineering.
- [ ] Interview target pengguna nyata dan Account Manager untuk memahami decision process, kriteria lead, dan hambatan follow-up.
- [ ] Audit analytics, SEO, dan CRM baseline serta persyaratan data.
- [ ] Konfirmasi eligibility produk, claim hasil pelanggan, implementasi teknis, dan ketersediaan aset resmi.
- [ ] Tentukan struktur data produk, taxonomy, editor CMS, dan pemilik konten untuk seluruh katalog; rencanakan redirect SEO serta URL yang harus dipertahankan.

### Fase lanjutan 2 — Build pilot produksi

- [ ] Implementasi homepage serta satu produk pilot, integrasi CMS, consent management, rules personalisasi, analytics, dan CRM routing.
- [ ] Buat spesifikasi deduplication, anti-spam, mekanisme error/retry, komunikasi konfirmasi, akses data, dan SLA sales bersama pemilik proses.
- [ ] Tambahkan monitoring performance lapangan, accessibility audit, testing lintas perangkat dan release QA.
- [ ] Terapkan feature flag, rollback plan dan monitoring sebelum membuka traffic percobaan.

### Fase lanjutan 3 — Rencana A/B testing

**Tujuan.** Mengukur dampak perubahan yang sudah layak produksi terhadap hasil bisnis, dengan perubahan yang dapat ditelusuri penyebabnya. Tiga konsep visual dievaluasi pada tahap desain; setelah memilih visual, eksperimen dapat dijalankan secara terpisah atau bertahap untuk komponen UX.

| Eksperimen | Control (A) | Variant (B) | Primary / diagnostic | Guardrail |
| --- | --- | --- | --- | --- |
| 1 — Discovery | Struktur discovery saat ini | Guided discovery kebutuhan bisnis dengan rekomendasi kontekstual; pertahankan form yang sama | Qualified leads per eligible session; task success, product views dan CTA clicks sebagai diagnostic | Engagement produk, zero-result search, performance, kualitas lead |
| 2 — Lead form | Form dengan field existing pada halaman yang sama | Form ringkas + optional enrichment setelah submit | Qualified leads per eligible session; form completion rate dan error sebagai diagnostic | Contactable rate, qualified-lead share, spam/duplicate rate dan beban sales |
| 3 — Personalisasi | Returning experience default | Modul preferensi dan continue exploring untuk visitor yang mengizinkan | Qualified leads per eligible returning session; click-through rekomendasi | Opt-out, reset preference, performance dan relevansi |

Metode:

1. Tentukan hipotesis, eligibility, primary metric, guardrail, baseline, dan minimum detectable effect sebelum mulai. Gunakan definisi qualified dan outcome window yang sama untuk semua variant.
2. Identifikasi volume traffic dan conversion rate, lalu hitung ukuran sampel dan estimasi durasi dengan pendekatan statistik yang disepakati (contoh power 80%, tingkat signifikansi 5%). Pada conversion yang rendah, eksperimen bisa memerlukan waktu cukup panjang.
3. Lakukan randomisasi 50/50 pada visitor/ID yang diizinkan secara konsisten, uji tracking dan ketimpangan allocation, serta jalankan satu perubahan besar pada satu waktu dengan elemen lain dikendalikan. Untuk personalisasi, eligibility terbatas pada returning visitor yang memberikan izin relevan.
4. Jalankan sampai mencapai sample dan durasi minimum yang telah ditentukan (mencakup variasi hari kerja/pekan yang relevan). Tunggu periode follow-up sales agar status qualified cukup matang.
5. Periksa data quality dan guardrail berkala tanpa memilih pemenang hanya dari fluktuasi awal. Hentikan lebih awal jika guardrail keamanan, operasional, atau aksesibilitas terlanggar sesuai aturan yang telah disepakati.
6. Evaluasi uplift, confidence interval atau analisis yang disepakati, perbedaan device dan sumber traffic, serta effort sales. Rollout jika hasil primary metric dan guardrail memenuhi kriteria; jika inconclusive, iterasi atau pertahankan control sembari mengumpulkan evidence yang diperlukan.

Jika volume qualified lead tidak mencukupi, gunakan usability test, interview, dan pilot terukur untuk melengkapi evidence; metrik awal seperti form completion membantu diagnosis bersama hasil bisnis ketika tersedia.

### Fase lanjutan 4 — Rollout dan optimasi

- [ ] Terapkan template produk ke kategori lain secara bertahap berdasarkan dampak bisnis, volume traffic, dan kompleksitas isi.
- [ ] Migrasi konten, dokumentasikan komponen dan aturan editorial, dan lakukan release QA dengan stakeholder.
- [ ] Review dashboard berkala bersama marketing/sales untuk menilai discovery, conversion, validasi lead, dan kapasitas tindak lanjut.

## 16. Plan slide deck presentation — UI/UX case study

**Purpose.** Showcase proses berpikir sebagai UI/UX Designer kepada reviewer Telkomsel Enterprise, mulai dari evidence, strategi UX, visual exploration, implementasi desain yang maintainable sampai outcome bisnis. Gunakan format 16:9, sekitar 14 slide inti dan appendix; target durasi 10–12 menit plus Q&A, disesuaikan dengan brief seleksi.

| Slide | Isi dan pesan utama | Visual/evidence yang perlu disiapkan |
| --- | --- | --- |
| 01. Cover | Telkomsel Enterprise Website Revamp — UX Design Case Study | Nama kandidat, representasi visual konsep final, dan produk pilot INTANK. |
| 02. Context & objective | Ruang lingkup, target pengguna B2B, tujuan bisnis dan keterbatasan riset. | Ringkasan challenge dan tujuan discovery → qualified consultation. |
| 03. Current experience | Fondasi yang sudah baik serta kondisi desktop/mobile. | Homepage existing, filter yang berhasil, dan contoh customer proof. |
| 04. Key findings — discovery | Evidence kenapa visitor masih sulit menemukan solusi. | Screenshot jalur bahan bakar, INTANK di kelompok industrial, perbandingan hasil finder dan pencarian. |
| 05. Key findings — conversion | Evidence friksi CTA dan lead form. | Form existing desktop/mobile, konteks produk yang hilang, chat overlay dan field count. |
| 06. User & problem definition | Persona/JTBD, kebutuhan pengguna, problem statement, prioritas evidence. | Journey as-is dan pain points. |
| 07. Proposed UX strategy | Guided discovery, IA, search dan relevansi personalisasi. | To-be flow, rekomendasi kontekstual dan wireframe. |
| 08. Lead generation | Form kontekstual yang lebih ringan dengan kualitas lead tetap terukur. | Before/after field map, flow submit dan optional enrichment. |
| 09. Three visual concepts | Tiga alternatif dengan konten dan struktur identik. | Side-by-side homepage dan halaman produk; reasoning singkat serta trade-off. |
| 10. Decision | Konsep terpilih dan alasan berdasarkan kriteria. | Matriks keputusan, feedback dan detail visual yang diterapkan. |
| 11. Final design | Showing how each important change addresses an audit finding. | Before/after desktop dan mobile, discovery dan INTANK. Gunakan ID temuan dari laporan audit. |
| 12. Design system | Menunjukkan penerapan guideline dan maintainability. | Figma variables, components, variants, instance update dan mapping ke kode. |
| 13. Live prototype | Memperlihatkan alur utama dan interaksi nyata. | Tautan Vercel/QR; urutan demo homepage → INTANK → form → success simulasi → returning visitor. Siapkan screenshot fallback jika koneksi bermasalah. |
| 14. Expected impact & roadmap | Metrik, hipotesis, validasi, A/B testing dan next steps. | Funnel KPI, guardrails, tahapan rollout, tautan artefak dan penutup. |

Appendix dapat memuat seluruh audit detail, screenshot evidence dengan ID, sumber klaim, detail matriks konsep, scope/constraint, hasil usability test bila tersedia, dan spesifikasi A/B testing. Kaitkan setiap keputusan utama dengan temuan yang relevan dan tandai angka target atau hasil sebagai hipotesis jika belum terukur.

### Checklist slide deck

- [ ] Pilih media penyusunan deck (Figma Slides atau PowerPoint) dan setup master layout 16:9 sesuai arah brand yang tersedia.
- [ ] Buat storyboard awal pada Hari 1, gunakan audit ID sebagai referensi dan kumpulkan evidence dengan caption singkat.
- [ ] Siapkan asset before/after dengan viewport yang sebanding, tiga konsep dengan content set identik, matriks dan flow visual.
- [ ] Susun slide dengan satu pesan utama per halaman, anotasi screenshot yang dapat dibaca, dan sumber klaim di caption/appendix.
- [ ] Tambahkan presenter notes dan estimasi durasi setiap bagian; sisakan waktu live demo dan Q&A.
- [ ] Periksa deck final, link FigJam/Figma/Vercel, dan keterbacaan saat dipresentasikan. Export versi PDF dan simpan deck editable.
- [ ] Lakukan dry run, periksa fallback screenshot/demo, dan revisi slide berdasarkan feedback sebelum submission.

## 17. Pertanyaan penting untuk diklarifikasi bila mendapat kesempatan

- Siapa target bisnis prioritas Telkomsel Enterprise dan produk/kategori dengan conversion opportunity utama?
- Berapa traffic, distribusi device, channel acquisition, dan conversion funnel saat ini?
- Apa definisi lead berkualitas menurut sales, field apa yang diperlukan untuk routing, serta seberapa cepat lead dapat ditindaklanjuti?
- Apakah website memiliki design system, design guideline, content management workflow, analytics, dan platform CRM yang sudah ada?
- Apakah target challenge mencakup homepage dan product detail, atau halaman lainnya? Apa deadline dan format presentasinya?
- Batas personalisasi apa yang disetujui serta data apa yang boleh digunakan untuk prototype dan produksi?

Dengan evidence yang diperoleh, prioritaskan keputusan yang menunjukkan kemampuan memahami produk dan pengguna B2B, memanfaatkan fondasi website existing, memilih arah visual secara rasional, memelihara design system, serta menghubungkan setiap perubahan dengan outcome bisnis yang akan diuji.
