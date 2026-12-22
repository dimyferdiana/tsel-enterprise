# FigJam — Define & Ideation FleetSight

Snapshot isi enam section FigJam pada 22 Desember 2026 untuk handoff. Susunan visual dan edit berikutnya tetap berada di [FigJam](https://www.figma.com/board/m901fcFe5BaUWEpIdsivd9/Telkomsel-Enterprise?node-id=2-2); Markdown ini adalah salinan teks, bukan sinkronisasi otomatis.

Observasi berasal dari audit heuristik satu evaluator. Persona, dampak dan solusi merupakan hipotesis; lihat [audit FleetSight](fleetsight-audit.md) dan [walkthrough](fleetsight-assessment-walkthrough.md).

## Arah dan persona

Tujuan & konteks

Tujuan Bantu calon pelanggan menemukan solusi armada, memahami manfaat dan kesesuaiannya, lalu berkonsultasi dengan konteks yang membantu tindak lanjut sales.

Persona utama · hipotesis Fleet / Operations Manager di transportasi atau logistik yang ingin memantau lokasi, aktivitas dan performa kendaraan. Kebutuhan ini belum divalidasi melalui interview.

Stakeholder lain Business owner menilai nilai bisnis; IT memeriksa kelayakan; procurement mengevaluasi vendor. Sales membutuhkan konteks dan kontak untuk tindak lanjut.

Jobs to be done Saat ingin meningkatkan visibilitas armada tanpa tahu nama produk, saya ingin menemukan dan mengevaluasi solusi yang relevan agar dapat mendiskusikannya dengan stakeholder.

Batas evidence Audit heuristik satu evaluator, desktop dan emulasi mobile. Persona, dampak dan prioritas masih hipotesis; belum ada usability test atau data konversi.

## Problem statement

Masalah yang ingin diselesaikan

Discovery · H01, H02, H05 Filter logistik + efisiensi aset menampilkan FleetSight. Query “pantau armada” menghasilkan 0 produk; saran “fleetSight” menghasilkan 1 produk pada sesi yang diuji.

Evaluasi · F07 Halaman FleetSight memiliki manfaat, fitur dan FAQ. Angka pada panel yang diperiksa belum menampilkan sumber atau metodologi di dekat klaim; validasi konteks diperlukan.

Konsultasi · F01–F03, H06 CTA produk membuka modal FleetSight dengan enam field wajib. CTA global membuka form umum tanpa FleetSight terlihat terpilih; routing CRM belum diuji.

How might we? Bagaimana membantu pengelola armada menemukan solusi yang relevan, menilai bukti, dan memulai konsultasi dengan konteks serta effort yang wajar?

Pertanyaan lanjutan Bagaimana memperjelas rekomendasi, akses mobile dan form tanpa menurunkan kualitas lead? Validasi field minimum, consent dan kebutuhan sales bersama stakeholder.

## Journey saat ini

User journey · as-is

Awareness Visitor hipotetis ingin memahami dan memantau armada. Homepage menyediakan campaign, navigasi, finder dan pencarian; kebutuhan pengguna masih perlu divalidasi.

Discovery · H01, H05, H07 Filter logistik + efisiensi aset menghasilkan 4 produk dengan FleetSight pertama pada desktop dan mobile. “Pantau armada” menghasilkan 0 produk pada satu query desktop.

Evaluation · F07 Visitor dapat memeriksa hero, manfaat, fitur dan FAQ. Sumber serta penerapan angka pada panel yang diamati perlu dikonfirmasi dengan product owner.

Consultation · F01–F03, H06 CTA produk membuka modal FleetSight; CTA global menuju form umum. Enam field produk wajib; opsi jumlah armada dimulai dari 20. Tidak ada submit.

Follow-up & return Konfirmasi, routing CRM, SLA dan tindak lanjut belum diuji. Jangan mengasumsikan hasil lead atau pengalaman kembali tanpa evidence.

## Prioritas

Prioritas berdasarkan audit

P0 · Discovery · H01/H02/H05 Perjelas pilihan filter, istilah kebutuhan dan alasan rekomendasi. Uji sinonim serta fallback untuk pencarian tanpa nama produk.

P0 · Consultation · F01–F03/H06 Pertahankan konteks FleetSight pada jalur konsultasi; uji field minimum dan opsi jumlah armada bersama sales dan product owner.

P0 · Trust · F07 Verifikasi sumber, periode dan konteks angka FleetSight sebelum menampilkannya sebagai bukti. Prioritas adalah penilaian awal.

P1 · Mobile & access · F04–F06/H03/H04 Uji label tab, keterlihatan navigasi, indikator aktif dan layer widget. Overlap visual belum membuktikan klik terhalang.

P2 · Continuity Eksplorasi ‘lanjutkan eksplorasi’ dengan kontrol preferensi dan consent yang sesuai. Efektivitas dan kelayakannya belum diuji.

Cara membaca prioritas P0–P2 adalah judgement awal berdasarkan potensi dampak; validasi dengan pengguna, analytics dan stakeholder sebelum keputusan produksi.

## Ide solusi

Ide untuk dieksplorasi

Guided discovery · H01/H02 Mulai dari kebutuhan armada, tawarkan industri opsional, alasan rekomendasi dan akses katalog. Uji apakah visitor dapat menemukan FleetSight.

Search & conversational inquiry · H05 Uji sinonim seperti “pantau armada” dan alternatif pertanyaan singkat; sediakan jalur pencarian serta konsultasi langsung.

Digital sales brochure Susun cerita FleetSight: masalah armada → cara kerja → manfaat → bukti → FAQ → CTA. Verifikasi spesifikasi dan berikan navigasi langsung.

Bukti yang dapat dipercaya · F07 Hubungkan klaim dengan sumber, periode dan konteks yang disetujui. Hindari menggunakan bukti INTANK sebagai hasil FleetSight.

Form kontekstual · F01–F03/H06 Bawa produk dan kebutuhan sebagai ringkasan yang dapat diedit. Uji field minimum serta enrichment opsional; pertahankan consent dan anti-spam sesuai kebijakan.

Akses, motion & personalisasi Uji keyboard, label, mobile dan reduced motion. Eksplorasi preferensi yang dapat diubah dengan consent; semua masih usulan.

## Journey dan validasi

Journey usulan & eksperimen

1 · Masuk Homepage atau direct entry FleetSight. Pengunjung dapat memilih kebutuhan, mencari produk atau langsung berkonsultasi.

2 · Temukan Guided discovery menawarkan rekomendasi dan alasan relevansi. Visitor dapat mengubah pilihan atau membuka katalog.

3 · Evaluasi Brochure FleetSight menyajikan manfaat, cara kerja, bukti yang telah diverifikasi dan FAQ; akses detail teknis tetap tersedia.

4 · Konsultasi Konteks produk dan kebutuhan terlihat serta dapat diubah. Form, error dan konfirmasi disimulasikan; data tidak dikirim dari prototype.

5 · Validasi formatif Jika tersedia, uji 3–5 peserta relevan: discovery, pemahaman dan konsultasi. Catat task success, waktu, hambatan dan versi prototype.

6 · Iterasi & stakeholder Gunakan prototype Framer untuk iterasi awal; validasi klaim dengan product owner, field dan qualified lead dengan sales. Belum ada uplift terukur.

