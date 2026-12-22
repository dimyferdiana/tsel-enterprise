# Audit awal UX FleetSight — 22 Desember 2026

## Cakupan dan metode
Review heuristik satu evaluator pada halaman FleetSight melalui Chrome: desktop viewport yang tersedia (screenshot 1440 × 883) dan emulasi mobile 390 × 844. Desktop: buka halaman, dismiss cookie dengan “Nanti saja”, klik CTA hero, periksa modal tanpa mengisi atau mengirim. Mobile: buka ulang halaman dan periksa tampilan awal serta struktur aksesibel. Ini bukan usability test pengguna; dampak dan prioritas adalah hipotesis. Belum menguji discovery/search, CTA global, seluruh state form, FAQ, keyboard, screen reader, performance, dan perangkat fisik. Tidak ada data dikirim.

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

## Pekerjaan lanjutan
- [ ] Audit discovery dari homepage, kata kunci dan perbandingan FleetSight/FleetSense.
- [ ] Bandingkan CTA header dengan CTA produk dan cek konteks pada form umum.
- [ ] Uji modal di mobile, validation/error, fokus, keyboard, screen reader dan widget tanpa submit.
- [ ] Dokumentasikan manfaat, fitur, FAQ dan bukti pelanggan dengan screenshot tambahan.
- [ ] Verifikasi sumber angka, eligibility <20 kendaraan dan field minimum dengan stakeholder.
- [ ] Uji dengan calon pengguna, ukur baseline dan dampak bisnis sebelum menyimpulkan hasil.
