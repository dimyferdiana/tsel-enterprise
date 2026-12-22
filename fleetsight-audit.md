# Audit UX FleetSight — 22 Desember 2026

## Cakupan dan metode (audit awal + walkthrough lanjutan)
Review heuristik satu evaluator pada halaman FleetSight melalui Chrome: desktop viewport yang tersedia (screenshot 1440 × 883) dan emulasi mobile 390 × 844. Desktop: buka halaman, dismiss cookie dengan “Nanti saja”, klik CTA hero, periksa modal tanpa mengisi atau mengirim. Mobile: buka ulang halaman dan periksa tampilan awal serta struktur aksesibel. Ini bukan usability test pengguna; dampak dan prioritas adalah hipotesis. Pada audit awal belum menguji discovery/search, CTA global, seluruh state form, FAQ, keyboard, screen reader, performance, dan perangkat fisik. Walkthrough lanjutan pada tanggal yang sama menguji discovery menggunakan filter homepage desktop, studi kasus, manfaat, fitur, FAQ, CTA bawah, modal dan entry mobile. [14 screenshot dengan langkah dan task](fleetsight-assessment-walkthrough.md). Tidak ada data dikirim.

Sumber: https://www.telkomsel.com/enterprise/product-list-iot/fleetsight

## Temuan dan rekomendasi

### F01 — CTA hero mempertahankan konteks FleetSight
**Observasi:** CTA hero membuka modal berjudul “Konsultasi dengan tim FleetSight kami”. Ini fondasi yang baik; konteks terlihat oleh visitor. Belum terverifikasi apakah data produk diteruskan ke CRM.
![Form desktop](fleetsight-evidence/F02-desktop-form.jpg)
**Peluang:** pertahankan konteks pada semua jalur konsultasi dan verifikasi penyimpanan/routing data.

### F02 — Form menampilkan enam field bertanda wajib
**Observasi:** Nama lengkap, email, nomor handphone, nama perusahaan, bidang bisnis dan skala bisnis bertanda wajib. Jumlah armada dan pertanyaan tidak memiliki tanda wajib; opsi demo, consent dan reCAPTCHA juga muncul. Tombol Kirim disabled pada kondisi awal.
**Dampak potensial:** effort pengisian dapat mempengaruhi completion; belum diukur.
**Rekomendasi:** uji field minimum bersama sales, tampilkan alasan data yang dibutuhkan, evaluasi progressive enrichment dan kualitas lead. Jangan menghapus consent atau anti-spam tanpa validasi.
**Evidence:** [modal desktop](fleetsight-evidence/F02-desktop-form.jpg).

### F03 — Pilihan jumlah armada dimulai dari 20
**Observasi:** pilihan dropdown yang tersedia adalah 20–50, 51–100, 101–250 dan >250; tidak tampak opsi kurang dari 20 pada modal yang diuji. Field tidak bertanda wajib.
**Dampak potensial:** calon pelanggan dengan armada di bawah 20 tidak dapat menyatakan jumlah sebenarnya melalui dropdown. Ini bukan bukti bahwa pelanggan tersebut tidak memenuhi syarat.
**Rekomendasi:** validasi batas eligibility bersama product owner. Bila relevan, sediakan opsi kurang dari 20 atau jelaskan kriteria dan alternatif.

### F04 — Tab studi kasus mobile menggunakan ikon tanpa label pilihan yang jelas
**Observasi:** pada 390 × 844 tiga kontrol tab ditampilkan sebagai ikon; snapshot aksesibilitas menamai tab “case1”, “case2”, “case3”, sedangkan konten aktif menampilkan “Efisiensi Biaya”. Kontrol lain tidak menunjukkan nama manfaat yang bermakna.
**Dampak potensial:** pengunjung mungkin sulit memprediksi isi tab; nama generik dapat menyulitkan pengguna teknologi bantu.
**Rekomendasi:** tampilkan label singkat, berikan accessible name yang deskriptif dan uji pengoperasian keyboard/screen reader.
**Evidence:** [tampilan mobile](fleetsight-evidence/F03-mobile-hero.jpg).

### F05 — Navigasi section mobile hanya memperlihatkan sebagian label pada viewport awal
**Observasi:** pada screenshot awal 390 px hanya “Studi Kasus” dan “Manfaat” terlihat; DOM memuat juga Fitur, FAQ dan Hubungi Kami. Belum diuji apakah dan bagaimana navigasi digeser.
**Dampak potensial:** bagian lain dapat kurang mudah ditemukan; perlu tes pengguna dan interaksi scroll.
**Rekomendasi:** beri affordance overflow yang terlihat atau pola navigasi lain yang mudah dijangkau.
**Evidence:** [tampilan mobile](fleetsight-evidence/F03-mobile-hero.jpg).

### F06 — Cookie banner dan widget bersamaan pada first visit desktop
**Observasi:** pada screenshot first visit, halaman diredupkan, banner cookie muncul di bawah dan widget mengambang berada di area kanan banner. Area widget tampak bertumpuk dengan sisi kanan tombol “Lanjutkan”; apakah benar menghalangi klik belum diuji.
**Dampak potensial:** persaingan visual atau gangguan interaksi. Validasi hit target dan perangkat lain diperlukan.
**Rekomendasi:** atur layer dan posisi widget agar menghormati banner, dialog dan safe area.
**Evidence:** [first visit desktop](fleetsight-evidence/F01-desktop-first-visit.jpg).

### F07 — Klaim angka membutuhkan konteks
**Observasi:** panel awal menampilkan 7,5–15% efisiensi bahan bakar dan 20% pemanfaatan armada. Pada snapshot panel yang diperiksa tidak terlihat atribusi, periode atau metodologi di dekat angka; ini tidak membuktikan sumber tidak tersedia di bagian lain.
**Dampak potensial:** pengunjung belum dapat menilai applicability dan sumber klaim.
**Rekomendasi:** verifikasi dengan product owner, tampilkan sumber, konteks dan periode sebelum memakai angka dalam desain ulang.

## Hal yang sudah baik
Hero menjelaskan pengelolaan armada dengan data real-time dan menyediakan CTA produk serta video. Ada anchor section, manfaat, FAQ dan produk terkait. Form kontekstual sudah tersedia. Hal-hal ini merupakan fondasi yang dapat dipertahankan.

## Temuan walkthrough homepage → FleetSight (22 Desember 2026)

### H01 — Finder berhasil, namun affordance filter dapat diperjelas
**Observasi:** Transportasi dan Logistik, semua skala, Efisiensi & Produktivitas Aset menghasilkan empat produk; FleetSight pertama. Label kebutuhan terlihat terpotong saat dipilih; dropdown tetap terbuka hingga ditutup dan tombol panah digunakan.
**Dampak potensial:** visitor perlu memahami istilah dan memastikan pilihan; rute yang diuji berhasil dan bukan kegagalan discovery.
**Rekomendasi:** prioritaskan guided intent, label terbaca, state terpilih dan aksi yang jelas.
**Evidence:** [02](fleetsight-evidence/walkthrough/02-industry-picker.jpg), [03](fleetsight-evidence/walkthrough/03-needs-picker.jpg), [04](fleetsight-evidence/walkthrough/04-needs-selected.jpg), [05](fleetsight-evidence/walkthrough/05-filter-results.jpg).

### H02 — Empat solusi ditemukan; konteks rekomendasi dapat dibuat lebih eksplisit
**Observasi:** pada kombinasi yang diuji, FleetSight, IoT Asset Performance Management, IoT Smart Manufacturing dan NB-IoT muncul. Kartu menampilkan ringkasan singkat; FleetSight dapat dibuka. Tidak menyimpulkan bahwa FleetSense tidak pernah muncul di kombinasi lain.
**Dampak potensial:** visitor belum mengenal produk mungkin perlu membandingkan deskripsi sendiri.
**Rekomendasi:** jelaskan alasan rekomendasi dari kebutuhan yang dipilih dan opsi membandingkan/mengubah pilihan.
**Evidence:** [05 hasil](fleetsight-evidence/walkthrough/05-filter-results.jpg), [06 hero](fleetsight-evidence/walkthrough/06-fleetsight-hero.jpg).

### H03 — Widget bersamaan dengan konten, CTA dan dialog
**Observasi:** widget TED terlihat di area kanan bawah saat hasil filter, evaluasi fitur/FAQ, modal desktop dan modal mobile. Dalam beberapa screenshot area widget bertumpuk secara visual dengan CTA/diagram/field. Belum menguji apakah klik atau input benar-benar terblokir.
**Dampak potensial:** perhatian berkompetisi dan area aksi dapat kurang nyaman.
**Rekomendasi:** uji layering, safe area, collapse/hide ketika modal aktif; jangan meniadakan akses bantuan tanpa alternatif.
**Evidence:** [05 hasil](fleetsight-evidence/walkthrough/05-filter-results.jpg), [11 form](fleetsight-evidence/walkthrough/11-consultation-modal.jpg), [12 akhir form](fleetsight-evidence/walkthrough/12-consent-and-submit.jpg), [14 mobile form](fleetsight-evidence/walkthrough/14-mobile-consultation.jpg).

### H04 — Periksa sinkronisasi indikator anchor section
**Observasi:** ketika FAQ remote area terbuka dan CTA bawah sebagian terlihat, indikator navigasi menandai Hubungi Kami. Ini mungkin perilaku scroll-spy ketika dua section berada di viewport; bukan bukti link rusak.
**Dampak potensial:** visitor kurang yakin section aktif.
**Rekomendasi:** uji scroll, klik anchor, threshold active state dan keyboard pada berbagai viewport.
**Evidence:** [10 FAQ](fleetsight-evidence/walkthrough/10-faq.jpg).

### Bukti konfirmasi lanjutan
- CTA bawah juga membuka modal spesifik FleetSight ([11](fleetsight-evidence/walkthrough/11-consultation-modal.jpg)); CTA hero mobile sama ([14](fleetsight-evidence/walkthrough/14-mobile-consultation.jpg)). CRM belum diverifikasi.
- Manfaat, diagram dan FAQ dapat diakses melalui anchor ([07](fleetsight-evidence/walkthrough/07-case-study.jpg), [08](fleetsight-evidence/walkthrough/08-benefits.jpg), [09](fleetsight-evidence/walkthrough/09-features.jpg), [10](fleetsight-evidence/walkthrough/10-faq.jpg)).
- Form empty state dan area consent diperiksa ([12](fleetsight-evidence/walkthrough/12-consent-and-submit.jpg)); tidak ada submit atau input data pribadi.

## Prioritas prototype (hipotesis)

| Prioritas | Finding | Fokus |
| --- | --- | --- |
| P0 | H01, H02 | Discovery, rekomendasi |
| P0 | F07 | Kredibilitas dan evaluasi |
| P0 | F01, F02, F03 | Konteks, minimum field dan eligibility |
| P1 | F04, F05, F06, H03, H04 | Navigasi, aksesibilitas, layering |

## Pekerjaan lanjutan
- [x] Audit jalur finder homepage desktop menuju FleetSight dan screenshot bernomor.
- [x] Dokumentasikan manfaat, fitur, FAQ dan modal CTA bawah.
- [x] Periksa hero dan modal mobile tanpa submit.
- [x] Uji satu query kebutuhan, satu saran nama produk, dan jalur filter mobile (H05/H07).
- [ ] Uji lebih banyak query, pembanding FleetSense dan jalur katalog.
- [x] Bandingkan CTA header/global dan CTA produk serta field form umum (H06); routing backend belum diverifikasi.
- [ ] Uji validation/error, fokus, keyboard, screen reader, touch target, widget dan performance.
- [ ] Verifikasi sumber angka, eligibility <20 kendaraan dan field minimum dengan stakeholder.
- [ ] Uji dengan calon pengguna, ukur baseline, lead quality dan dampak sebelum menyimpulkan hasil.

## Audit lanjutan discovery dan konsultasi — 22 Desember 2026

**Metode:** walkthrough heuristik satu evaluator pada Chrome; desktop dan emulasi mobile 390 × 844. Tidak ada data pribadi yang diisi, CAPTCHA atau form dikirim. Observasi dicatat dari struktur halaman dan interaksi; screenshot khusus untuk audit lanjutan ini belum diambil.

### H05 — Pencarian kebutuhan vs nama produk

**Screenshot tambahan, 22 Desember 2026:** [hasil “pantau armada”](fleetsight-evidence/H05-search-pantau-armada.png) dan [hasil “fleetSight”](fleetsight-evidence/H05-search-fleetsight.png). Pengujian ulang desktop menunjukkan 0 produk untuk query pertama dan 1 produk untuk query kedua. Screenshot menangkap hasil pada sesi tersebut.

Pada homepage desktop, tab Cari menampilkan FleetSight sebagai rekomendasi/populer dalam sesi yang diamati. Pencarian **“pantau armada”** menampilkan 0 produk dan 1 berita; pada hasil kosong situs menyarankan keyword fleetSight. Mengklik saran **“fleetSight”** menghasilkan 1 produk, FleetSight. Ini berlaku untuk dua query yang diuji pada sesi tersebut, bukan seluruh sinonim. **Hipotesis:** visitor yang belum tahu nama produk mungkin tidak menemukan solusi melalui kata-katanya sendiri. **Usulan:** uji synonym mapping, guided discovery dan fallback yang menyarankan solusi terkait.

### H06 — CTA global dan konteks produk

**Screenshot tambahan, 22 Desember 2026:** [modal FleetSight](fleetsight-evidence/H06-form-fleetsight.png), [identitas pada form umum](fleetsight-evidence/H06-form-umum-identitas.png), dan [pilihan produk pada form umum](fleetsight-evidence/H06-form-umum-produk.png). Tidak ada data yang diisi atau dikirim.

Dari halaman FleetSight desktop, klik CTA global/header “Konsultasi Sekarang” menuju form umum /enterprise/form/konsultasi-sekarang. Field pilihan produk masih pada placeholder dan menampilkan kategori seperti Internet of Things; konteks FleetSight tidak terlihat dipilih. Form memiliki delapan field bertanda wajib, termasuk kategori produk dan pertanyaan. CTA produk yang diperiksa sebelumnya membuka modal FleetSight. **Batas:** routing backend belum diverifikasi. **Usulan:** bawa konteks yang dapat diedit ke setiap jalur dan konfirmasi kebutuhan data dengan sales.

### H07 — Filter mobile berhasil menemukan FleetSight

**Screenshot tambahan, 22 Desember 2026:** [hasil filter mobile 390 × 844](fleetsight-evidence/H07-mobile-filter-hasil.png) menampilkan pilihan industri, semua skala, kebutuhan, jumlah hasil dan kartu FleetSight pertama.

Pada 390 × 844, buka “Temukan solusi tepat bisnis Anda”, pilih Transportasi dan Logistik dan Efisiensi & Produktivitas Aset, biarkan skala default lalu tekan Pilih. Hasil menunjukkan empat produk dengan FleetSight pertama; klik FleetSight membuka halaman produk. Skenario ini berhasil, meski kemudahan pengguna belum diukur. **Usulan:** pertahankan akses langsung dan uji apakah kategori/hasil mudah dipahami.

**Masih terbuka:** pengujian error form, keyboard/screen reader, perangkat fisik, performance, lebih banyak query dan konfirmasi eligibility/klaim dengan stakeholder.
