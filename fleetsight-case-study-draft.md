# Draft Case Study — Telkomsel Enterprise × FleetSight

Status: draft, 22 Desember 2026. Pilot produk diganti menjadi FleetSight. Audit 21 Desember menggunakan INTANK; screenshot, alur dan hasilnya adalah bukti historis untuk INTANK, bukan bukti FleetSight. Audit khusus FleetSight diperlukan sebelum mengklaim temuan pada produk ini.

Sumber produk: https://www.telkomsel.com/enterprise/product-list-iot/fleetsight

## Arah dan ruang lingkup
Membantu calon pelanggan yang mengelola armada menemukan solusi, memahami kegunaan FleetSight, lalu berkonsultasi dengan konteks kebutuhan. Persona awal: fleet/operations manager pada perusahaan logistik, beserta decision maker, IT dan procurement. Ini hipotesis, bukan hasil interview.

Halaman resmi menjelaskan pemantauan lokasi dan status kendaraan, analisis operasional, perilaku pengemudi, dashboard, notifikasi, serta pertanyaan seputar kendaraan dan area tanpa sinyal. Contoh visual produk dan data dashboard adalah konsep; verifikasi fungsi, spesifikasi, klaim dan studi kasus dengan product owner. Angka yang ditampilkan pada situs tidak digunakan sebagai janji universal.

## Draft slide deck (14 slide)
01. Cover — Telkomsel Enterprise Website Revamp: From Business Needs to Consultation; FleetSight sebagai pilot. Visual: desain hero final; nama, peran, konteks challenge.
02. Existing experience — screenshot homepage D29 dan mobile M05; soroti katalog, navigasi dan finder yang sudah ada, serta kebutuhan memahami entry point. Audit: 21 Des 2026.
03. Finding: kebutuhan belum tentu cocok dengan bahasa pencarian — M33 (pencarian “pantau stok bahan bakar” tidak menghasilkan produk) dan M32 (nama INTANK ditemukan). Ini skenario historis INTANK; jangan menyebutnya hasil pencarian FleetSight. Hipotesis: visitor yang belum mengenal istilah produk mungkin kesulitan.
04. Finding: jalur discovery menghasilkan konteks berbeda — D34, D35, D43 atau M16. Perbedaan klasifikasi fuel/industrial terjadi pada INTANK dan Fuel Management System; bukan temuan FleetSight. Hipotesis: perlu usaha tambahan untuk menemukan dan membandingkan solusi.
05. Finding: konsultasi dan konteks — D10 + D19, D15 atau M25: CTA global dari INTANK membawa ke form umum, sedangkan CTA produk membuka form spesifik. Jangan menyimpulkan bahwa FleetSight menunjukkan perilaku yang sama sebelum diuji. Hipotesis dampak pada completion dan lead memerlukan data.
06. Finding: aksesibilitas dan mobile — D36, M07, M19 sesuai laporan audit. D36 adalah temuan navigasi homepage; M19 berasal dari INTANK. Jelaskan masing-masing dan hindari generalisasi yang belum diuji.
07. Scope dan opportunity — kekuatan existing: kategori, finder, search, TED dan studi kasus; rumuskan opportunity discovery, evaluation dan consultation. Labeli dampak sebagai hipotesis, bukan hasil bisnis.
08. Pengguna dan problem statement — persona hipotetis fleet operations manager; masalah: menemukan solusi pemantauan armada dan mengevaluasi kecocokan sebelum menghubungi sales. Validasi discovery FleetSight melalui walkthrough dan interview.
09. Proposed journey — kebutuhan armada → rekomendasi FleetSight → manfaat/cara kerja/bukti → konsultasi dengan konteks → konfirmasi. Sediakan jalur bagi visitor yang belum tahu produk dan direct entry dari campaign.
10. Homepage concept — hero, guided discovery, alasan rekomendasi dan CTA. Anotasi before/after; gunakan evidence homepage, dan tandai visual after sebagai proposal.
11. FleetSight product story — pendekatan seperti sales brochure: masalah operasional → pemantauan kendaraan → data pada dashboard → manfaat → FAQ → CTA. Visual sinematik dan scroll sebagai pendukung, dengan alternatif navigasi langsung dan reduced motion. Jangan menggunakan foto tangki sebagai representasi perangkat armada.
12. Consultation flow — topik FleetSight terbawa, input minimum yang disepakati sales, enrichment opsional, validasi, success dan fallback. Form adalah simulasi jika belum terintegrasi. Definisi lead dan SLA belum tervalidasi.
13. Design direction dan system — bandingkan tiga konsep memakai konten dan struktur yang sama; tampilkan pilihan, alasan dan trade-off, token serta komponen responsif. Catat skor sebagai penilaian desainer jika belum diuji.
14. Validation dan impact — task success, waktu menemukan produk, pemahaman, form completion dan qualified leads per eligible session; guardrail kualitas lead, aksesibilitas, performa. Tanpa baseline, tidak mengklaim uplift. Tampilkan rencana riset dan prototype.

## Screenshot evidence yang dapat digunakan
- Homepage desktop: archive/intank/telkomsel-enterprise-audit/evidence/D29-home-desktop-stable.jpg
- Homepage mobile: archive/intank/telkomsel-enterprise-audit/evidence/M05-home-hero-mobile.jpg
- Perbandingan pencarian historis INTANK: M32-mobile-exact-search-recent.jpg dan M33-mobile-need-search-results.jpg.
- Discovery historis: D34-challenge-fuel-group.jpg, D35-challenge-industrial-group.jpg, D43-desktop-two-results-stable.jpg.
- Konsultasi historis INTANK: D10-intank-hero.jpg, D15-intank-form-fields.jpg, D19-general-consultation-form.jpg.
- Accessibility homepage: D36-home-keyboard-focus.jpg; mobile navigation M07-mobile-menu.jpg.
Semua file bernama pendek di atas berada di archive/intank/telkomsel-enterprise-audit/evidence/. Tambahkan screenshot FleetSight baru setelah audit, lengkap dengan viewport, tanggal, langkah, temuan dan batasnya.

## Audit lanjutan FleetSight
- [ ] Desktop dan mobile: direct entry dan jalur discovery menggunakan kebutuhan operasional armada; uji query aktual dan catat hasil.
- [ ] Screenshot hero, manfaat, fitur, cara kerja, FAQ, bukti dan CTA.
- [ ] Periksa CTA header dan produk, konteks yang terbawa, field wajib, validasi, overlay, keyboard dan screen reader; jangan submit data nyata.
- [ ] Validasi status, fitur dan attribution klaim hasil serta studi kasus bersama product owner.
- [ ] Uji dengan calon pengguna dan sales; tentukan baseline, definisi qualified lead, dan ketersediaan data.
