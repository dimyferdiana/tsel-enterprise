# Define & Ideation — Telkomsel Enterprise dan IoT INTANK

Dokumen kerja berdasarkan audit desktop dan mobile 21 Desember 2026. Referensi U01–U19 merujuk ke `telkomsel-enterprise-audit/01-audit-desktop-mobile.md`. Dampak terhadap perilaku dan konversi merupakan hipotesis sampai diuji bersama pengguna dan data bisnis.

## Tujuan dan pengguna

Membantu calon pelanggan B2B menemukan solusi sesuai masalah, mengevaluasi kecocokannya, lalu memulai konsultasi dengan konteks yang cukup untuk ditindaklanjuti sales.

Primary persona hipotetis adalah Operations Manager perusahaan pertambangan yang bertanggung jawab atas persediaan bahan bakar di beberapa lokasi. Ia membutuhkan visibilitas stok dan informasi yang dapat dibawa ke atasan. Stakeholder lain mencakup decision maker, tim IT dan procurement. Persona perlu divalidasi melalui interview.

**Job to be done** — Ketika persediaan bahan bakar tersebar di berbagai lokasi, saya ingin menemukan dan mengevaluasi solusi pemantauan agar dapat meningkatkan visibilitas operasional dan menjelaskan pilihan kepada pengambil keputusan.

## Problem statement

Operations Manager yang mengetahui masalah pemantauan bahan bakar tetapi belum mengenal nama produk membutuhkan cara untuk menemukan dan membandingkan solusi yang sesuai. Audit menunjukkan jalur kategori bahan bakar dan hasil filter menampilkan kumpulan produk yang berbeda (U04–U05), sementara pencarian frasa kebutuhan pada mobile menghasilkan nol hasil (U06). Akibat potensialnya adalah usaha pencarian dan evaluasi meningkat, sehingga visitor mungkin menunda konsultasi.

Visitor yang sudah tertarik pada INTANK membutuhkan jalur konsultasi yang mempertahankan konteks kebutuhannya. CTA produk membuka formulir spesifik, sementara CTA global membuka formulir umum dengan kategori kosong (U18). Form juga meminta sejumlah informasi dan memiliki overlay yang mengganggu (U09, U16). Dampak pada penyelesaian form dan kualitas lead perlu dibuktikan.

**How might we**

1. Bagaimana membantu visitor berangkat dari masalah bisnis dan menemukan produk relevan melalui menu, pencarian, serta filter yang konsisten?
2. Bagaimana menjelaskan kecocokan dan bukti hasil INTANK kepada stakeholder bisnis serta teknis?
3. Bagaimana membawa konteks produk dan kebutuhan menuju konsultasi dengan pengisian yang wajar serta informasi yang dapat ditindaklanjuti sales?
4. Bagaimana memungkinkan visitor melanjutkan eksplorasi sesuai preferensi dan pilihan privasinya?

## Journey saat ini dan peluang

| Tahap | Aksi dan kebutuhan pengguna | Temuan audit | Peluang desain |
| --- | --- | --- | --- |
| Awareness | Memahami solusi untuk pemantauan bahan bakar. | Hero didominasi campaign (U01). | Value proposition Enterprise dan contoh outcome yang mudah dipahami. |
| Discovery | Cari kebutuhan atau pilih industri dan kebutuhan. | Frasa kebutuhan zero result mobile, taksonomi berbeda antarjalur (U04, U06). Filter pertambangan + efisiensi aset menemukan dua solusi. | Sinonim kebutuhan dan taxonomy bersama, alasan rekomendasi, opsi katalog dan TED. |
| Evaluation | Membandingkan Fuel Management System dan INTANK, memahami cara kerja dan bukti. | Ringkasan hasil terbatas, informasi cara kerja tersebar dan diagram mobile kecil (U05, U11, U12). | Perbandingan use case, cara kerja sederhana, FAQ dan bukti beratribusi. |
| Consultation | Menghubungi expert sambil menyampaikan konteks. | CTA global kehilangan produk, form meminta enam field bertanda wajib di INTANK dan delapan di form umum (U16, U18). | Form kontekstual, informasi minimum yang disepakati sales, pengayaan opsional. |
| Follow-up | Mengetahui langkah berikutnya dan mendapat respons. | Proses CRM dan outcome belum dapat diakses pada audit. | Pesan konfirmasi dan SLA setelah validasi stakeholder, kriteria lead dan routing. |
| Return | Melanjutkan eksplorasi. | Filter kembali default pada sesi yang diamati, riwayat pencarian sudah ada (U08). | Continue exploring dengan kontrol dan preferensi yang diizinkan. |

## Prioritas masalah

| Prioritas | Masalah dan alasan | Temuan | Indikasi hasil |
| --- | --- | --- | --- |
| P0 | Produk relevan sulit ditemukan secara konsisten dan dibandingkan. Menentukan apakah visitor sampai ke solusi. | U04–U06 | Task success menemukan solusi dan waktu pencarian. |
| P0 | Konteks produk hilang dan form cukup panjang. Mempengaruhi langkah menuju sales. | U16, U18 | Qualified leads per eligible session, form completion dan contactability. |
| P0 | Widget menutupi kontrol dan navigasi keyboard melewatkan menu utama. Mengganggu akses ke alur. | U09, U19 | Penyelesaian tugas keyboard dan jumlah elemen utama yang tertutup. |
| P0 | Bukti hasil tidak selalu memiliki atribusi yang jelas dalam konteks tampilannya. | U15 | Pemahaman dan kepercayaan atas bukti pada usability test. |
| P1 | Keterbacaan, label, navigasi mobile dan penjelasan produk. | U01–U03, U07, U10–U14, U17 | Pemahaman produk, aksesibilitas dan task success mobile. |
| P2 | Melanjutkan eksplorasi berdasarkan preferensi. | U08 | Returning task success dan penggunaan fitur oleh visitor yang mengizinkan. |

Prioritas adalah penilaian awal berbasis dampak potensial dan cakupan audit. Konfirmasi dengan data, sales dan pengguna sebelum menetapkan roadmap produksi.

## Ide solusi untuk eksplorasi

| Ide | Masalah | Bentuk konsep | Asumsi dan validasi |
| --- | --- | --- | --- |
| Guided discovery berbasis kebutuhan | U04–U06 | Pilih masalah dan industri opsional, tampilkan produk dengan alasan kecocokan dan tautan ke katalog. | Taksonomi produk dapat dipetakan ke kebutuhan. Uji skenario stok bahan bakar. |
| Search yang memahami kebutuhan | U06–U07 | Sinonim dan metadata use case, hasil produk, fallback ke TED atau konsultasi. | Query relevan dapat dipetakan tanpa menciptakan klaim baru. Uji beberapa variasi kata. |
| Card untuk membandingkan solusi | U05 | Ringkasan cocok untuk, manfaat dan use case pada INTANK dan Fuel Management System. | Product owner memvalidasi perbedaan dan batas penggunaan. |
| Product storytelling INTANK | U11–U15 | Hero outcome, alur sensor–konektivitas–dashboard, use case berlabel dan bukti pelanggan dengan sumber. | Informasi teknis serta angka disetujui product owner. Uji pemahaman dengan stakeholder bisnis dan teknis. |
| Konsultasi kontekstual | U09, U10, U16, U18 | CTA konsisten membawa produk dan kebutuhan, form meminta nama, perusahaan, satu kanal kontak dan kebutuhan; enrichment opsional. | Sales menyetujui data minimum dan routing. Uji completion dan kualitas lead. |
| Akses dan kontrol overlay | U09, U13, U14, U17, U19 | Semantic controls, fokus keyboard jelas, label tab mobile, diagram HTML dan widget yang menghormati modal. | Uji keyboard, screen reader, kontras dan ukuran sentuh. |
| Lanjutkan eksplorasi | U08 | Menampilkan produk terakhir dan preferensi yang dapat diubah atau dihapus setelah izin relevan. | Consent dan retensi disetujui tim privacy. Bandingkan dengan fallback default. |

## Journey yang diusulkan

```mermaid
flowchart LR
 A[Homepage atau direct entry] --> B{Kebutuhan visitor}
 B -->|Belum tahu solusi| C[Pilih kebutuhan atau cari]
 B -->|Sudah tahu produk| D[Halaman INTANK]
 B -->|Ingin bicara| G[Konsultasi umum]
 C --> E[Rekomendasi dan alasan]
 E --> D
 D --> F[Manfaat, cara kerja, bukti, FAQ]
 F --> H[Form dengan konteks produk]
 G --> I[Konfirmasi konsultasi]
 H --> I
 I --> J[Pengayaan opsional]
 I --> K[Sales follow-up]
```

## Konsep prioritas untuk wireframe

1. Homepage dengan value proposition dan discovery berbasis kebutuhan, akses ke search, katalog serta TED.
2. Hasil dua produk dengan alasan relevansi, use case dan akses konsultasi tanpa produk pilihan.
3. Halaman INTANK yang menghubungkan masalah, cara kerja, manfaat, bukti pelanggan dan FAQ.
4. Form kontekstual dengan state error, loading, sukses dan pengayaan opsional; data serta SLA final membutuhkan validasi.
5. Pengalaman mobile dengan overlay aman, label yang jelas dan navigasi keyboard yang berfungsi.

## Eksperimen dan keputusan yang dibutuhkan

- [ ] Uji 3–5 calon pengguna yang sesuai dengan skenario mencari pemantauan stok, membandingkan solusi dan meminta konsultasi dengan data dummy. Sampel awal untuk menemukan masalah usability.
- [ ] Validasi hubungan INTANK dan Fuel Management System, klaim hasil PAMA dan batas spesifikasi dengan product owner.
- [ ] Sepakati dengan sales field minimum, definisi qualified lead, kriteria routing, SLA dan sumber data.
- [ ] Uji desain desktop dan mobile serta screen reader, keyboard, kontras dan widget pada dialog.
- [ ] Tentukan baseline dan event funnel sebelum menentukan target peningkatan.
- [ ] Rancang personalisasi sesuai preferensi dan kebijakan Telkomsel yang berlaku.
- [ ] Pilih satu struktur dan konten bersama untuk tiga konsep visual, lalu nilai menggunakan kriteria clarity, trust, brand, maintainability dan accessibility.
