# UI/UX Design Challenge — Telkomsel Enterprise Website Revamp

**Rencana seleksi UI/UX Designer • FleetSight sebagai pilot aktif • 22 Desember 2026**

Website: [Telkomsel Enterprise](https://www.telkomsel.com/enterprise) · Produk: [FleetSight](https://www.telkomsel.com/enterprise/product-list-iot/fleetsight). Struktur ini memulihkan cakupan rencana challenge awal, dengan evidence aktual FleetSight, bukan INTANK. Dokumen historis INTANK tetap di archive/intank/.

**Deliverable:** audit dan evidence, flow/journey, eksplorasi konsep, prototype interaktif responsif di Framer melalui MCP, komponen dan spesifikasi handoff, serta deck case study. Figma/FigJam digunakan bila diperlukan; GitHub menyimpan dokumentasi dan keputusan. Status: audit heuristik awal + walkthrough selesai; prototype dan pengujian pengguna masih direncanakan.

**Penyesuaian scope terbaru:** prioritaskan satu komponen homepage, yaitu mega menu Solusi Bisnis. Gunakan struktur navigasi kategori, sektor dan tantangan yang sudah ada sebagai titik awal, lalu perbaiki keterbacaan pilihan produk dan akses lintas perangkat. Skenario terbatas mencakup Transportasi dan Logistik → FleetSight. Perbaikan halaman FleetSight, form konsultasi dan section homepage lain menjadi pekerjaan lanjutan. Temuan, evidence dan batas pengamatan ada pada [audit H11](fleetsight-audit.md#h11--mega-menu-membantu-eksplorasi-tetapi-teks-produk-terpotong).

## 1. Tujuan dan arah revamp

Bantu calon pelanggan B2B menemukan solusi armada yang relevan, memahami manfaat dan kelayakannya, lalu mengajukan konsultasi berkualitas dengan effort yang wajar. Pertahankan discovery untuk visitor yang sudah tahu produk maupun yang hanya mengenali masalah; jelaskan alasan rekomendasi, tampilkan informasi yang dapat dipercaya dan dukung keputusan multi-stakeholder. Jangan mengklaim uplift sebelum diukur.

## 2. Assessment website (as-is)

**Sumber utama:** [walkthrough dengan nomor langkah 01–14](fleetsight-assessment-walkthrough.md) dan [audit temuan](fleetsight-audit.md). Rute aktual: homepage → industri Transportasi dan Logistik + Efisiensi & Produktivitas Aset (semua skala) → empat solusi → FleetSight → evaluasi konten → CTA bawah → modal spesifik.

| Kekuatan existing | Peluang |
| --- | --- |
| Finder/filter dapat menemukan FleetSight | Guided discovery, pilihan terbaca, alasan rekomendasi (H01/H02) |
| Hero ringkas, manfaat dan fitur, FAQ | Cerita outcome dan cara kerja; verifikasi konteks angka (F07) |
| CTA form membawa konteks FleetSight | Pertahankan konteks, evaluasi enam field wajib dan rentang armada (F01–F03) |
| Navigasi section dan widget asisten | Perbaiki affordance dan stacking, uji active state (F04–F06/H03/H04) |

### Checklist audit

- [x] Walkthrough desktop homepage → FleetSight berdasarkan kebutuhan, dengan screenshot aktual per langkah.
- [x] Review hero, studi kasus, manfaat, fitur, FAQ, CTA produk, form awal dan consent.
- [x] Periksa tampilan awal dan form mobile (390 × 844).
- [x] Catat observasi, evidence, hipotesis dampak dan prioritas; pisahkan dari evidence INTANK.
- [ ] Uji discovery mobile end-to-end, search nama dan kebutuhan, no-result, katalog/direct entry dari campaign.
- [ ] Bandingkan CTA global, CTA produk dan konteks form; evaluasi FleetSense vs FleetSight bersama product owner.
- [ ] Uji keyboard, fokus modal, screen reader, touch target, contrast, validation/error dan widget. Production submit hanya dengan izin/lingkungan uji.
- [ ] Baseline performance dan Core Web Vitals; kumpulkan analytics dan data kualitas lead bila tersedia.
- [ ] Tempatkan evidence dan temuan di FigJam, clustering dengan stakeholder.

## 3. Target pengguna dan kebutuhan B2B

| Segmen hipotesis | Kebutuhan | Informasi keputusan |
| --- | --- | --- |
| Fleet/Operations Manager (primary) | Visibilitas armada, efisiensi, keamanan | Use case operasional, monitoring, laporan dan kesesuaian kendaraan |
| Business owner / decision maker | Nilai dan risiko investasi | Outcome, bukti terverifikasi, langkah konsultasi |
| IT / Engineering | Feasibility dan integrasi | Sensor, konektivitas, data, FAQ teknis |
| Procurement | Evaluasi vendor dan justifikasi | Informasi jelas, ringkasan yang bisa dibagikan, konsultasi |

JTBD, HMW, journey, pain points dan traceability lengkap di [Define & Ideation](fleetsight-define-ideation.md). Validasi lewat interview, bukan asumsi sebagai fakta pengguna.

## 4. Scope produk percontohan — FleetSight

FleetSight memperlihatkan use case pengelolaan armada, monitoring berbasis data real-time, analitik, status kendaraan, sensor dan dashboard menurut halaman publik. Cocok untuk mendemonstrasikan discovery → digital sales brochure → consultation. Verifikasi spesifikasi, eligibility kendaraan, klaim angka dan studi kasus sebelum production. Jangan memakai materi INTANK sebagai evidence FleetSight.

**Must-have:** homepage, guided discovery/rekomendasi, detail FleetSight responsif, CTA kontekstual, form simulasi default/error/loading/success, preferensi returning visitor (dengan persetujuan yang relevan), dan aksesibilitas. **Jika waktu tersedia:** perbandingan pilihan, detail bukti pelanggan terverifikasi, visualisasi cara kerja interaktif. Rollout seluruh katalog di luar pilot.

## 5. Alur lead saat ini dan diusulkan

### 5.1 As-is (observed)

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
 K["Search / katalog / CTA umum"] -. perlu audit .-> L["Jalur alternatif"]
```

### 5.2 To-be (proposal)

```mermaid
flowchart TD
 A["Homepage atau direct entry"] --> B{"Intent visitor"}
 B -->|Sudah tahu produk| C["Cari / katalog / FleetSight"]
 B -->|Punya masalah bisnis| D["Pilih kebutuhan, industri opsional"]
 B -->|Ingin diskusi| H["Konsultasi umum"]
 D --> E["Rekomendasi dan alasan relevansi"]
 E --> C
 C --> F["Product story: outcome, bukti, cara kerja, FAQ"]
 F --> G["Konsultasi kontekstual"]
 C --> G
 G --> I{"Validasi dan consent"}
 H --> I
 I -->|Perlu koreksi| G
 I -->|Valid| J["Submit: simulasi prototype"]
 J --> K{"Berhasil?"}
 K -->|Gagal| L["Retry, pertahankan input"]
 L --> J
 K -->|Ya| M["Konfirmasi dan enrichment opsional"]
 M -. produksi, perlu integrasi .-> N["Sales qualification dan follow-up"]
```

Detail [journey dan flow konsultasi](fleetsight-define-ideation.md). Search, CTA global, backend dan outcome belum diaudit untuk FleetSight; garis putus-putus menunjukkan jalur belum terverifikasi atau implementasi produksi.

## 6. Usulan lead form ringan dan berkualitas

| Data | Existing FleetSight (observed) | Proposal (perlu persetujuan sales) |
| --- | --- | --- |
| Nama | Wajib | Wajib |
| Email dan HP | Keduanya wajib | Satu kanal kontak valid; kontak kedua opsional |
| Perusahaan | Wajib | Wajib |
| Bidang dan skala bisnis | Keduanya wajib | Enrichment opsional atau dari discovery dengan konfirmasi |
| Jumlah armada | Opsional, mulai 20 | Opsional, validasi rentang dan eligibility |
| Pertanyaan | Opsional | Pilihan kebutuhan/intent + detail opsional |
| Produk | Judul modal FleetSight | Konteks FleetSight otomatis, terlihat dan bisa diubah |
| Demo, consent, CAPTCHA | Tersedia | Pertahankan kontrol sesuai kebijakan dan kebutuhan anti-spam |

Langkah 1: nama, perusahaan, satu kanal kontak, kebutuhan (monitoring lokasi, pengelolaan operasional, keamanan, diskusi implementasi atau masih eksplorasi), consent sesuai kebijakan. Langkah 2: enrichment opsional setelah sukses (jumlah armada, jenis bisnis, skala, target implementasi, kontak kedua). Validasi inline, fokus ke error, loading, retry dan pencegahan submit ganda. Jangan mengirim data dari prototype.

**Lead quality:** sales mendefinisikan qualified lead, fit, contactability dan routing; utamakan pengumpulan data minimum yang benar-benar dibutuhkan. Metadata produk, kebutuhan, sumber CTA dan campaign dapat ditetapkan secara terstruktur; tidak ada PII di analytics. Review consent, retention dan anti-spam bersama pemilik sistem.

## 7. Personalisasi dengan cookies

| Kondisi | Proposal |
| --- | --- |
| First visit | Homepage default, finder dan akses katalog |
| Pilih kebutuhan/industri dalam sesi | FleetSight jika relevan, tampilkan alasan dan alternatif |
| Returning visitor dengan izin | Lanjutkan eksplorasi FleetSight dan konten terkait; ubah/reset |
| Menolak atau menghapus | Homepage default berfungsi penuh |

Contoh aturan demo: industri transportasi/logistik + efisiensi aset → FleetSight sebagai salah satu rekomendasi, bukan satu-satunya solusi. Simpan preferensi non-PII minimum, first party, retensi dan consent sesuai kebijakan yang disepakati. Jangan menyimpan kontak, jangan mengunci akses jika menolak. Uji reload, perubahan minat, reset serta fallback tanpa cookies.

## 8. Information architecture bersama (tiga konsep)

| Homepage | FleetSight product page |
| --- | --- |
| Header, menu solusi, search/katalog | Breadcrumb, hero/value proposition, CTA produk |
| Value proposition + CTA konsultasi | Problem naratif: visibilitas, keamanan, efisiensi |
| Guided discovery, hasil/alternatif, alasan | Outcome dan bukti terverifikasi |
| Portofolio, industri, social proof terverifikasi | Cara kerja: perangkat → data → dashboard (konsep, verifikasi detail) |
| Insight dan CTA umum | Manfaat, fitur, FAQ, CTA kontekstual, related solutions, footer |

Storytelling seperti sales brochure yang dibawa sales: ringkasan mudah dipindai, scroll sinematik bertahap bila bermanfaat, navigasi langsung dan reduced motion; informasi inti tidak bergantung pada animasi.

## 9. Tiga alternatif konsep visual

Mengikuti eksplorasi v2 yang aktif; semua menggunakan IA dan copy sebanding untuk memisahkan pengaruh visual dari konten.

| Arah | Karakter | Risiko untuk diperiksa |
| --- | --- | --- |
| A. Connected Industry | Visual armada, jaringan dan ekosistem IoT; value proposition tegas | Visual dekoratif mengalahkan isi |
| B. Engineering Precision | Struktur modular, diagram dan data yang mudah dipindai | Terasa terlalu teknis bagi decision maker |
| C. Operational Story | Narasi problem–outcome, foto armada dan scroll editorial | Beban media, navigasi atau motion terlalu dominan |

### Matriks evaluasi konsep (diisi setelah review)

| Kriteria | Bobot usulan | A | B | C |
| --- | ---: | --- | --- | --- |
| Value clarity & discovery | 25% | TBD | TBD | TBD |
| Story, trust & product fit | 25% | TBD | TBD | TBD |
| CTA/form clarity | 20% | TBD | TBD | TBD |
| Brand, accessibility & responsive | 20% | TBD | TBD | TBD |
| Feasibility & reusable system | 10% | TBD | TBD | TBD |

Skor 1–5, beri alasan dan evidence. Belum ada pemenang tervalidasi. Operational Story adalah arah storytelling yang layak dieksplorasi berdasarkan ide user, bukan keputusan final. [Visual exploration v2](telkomsel-visual-exploration-v2/index.html).

## 10. Framer, design system dan engineering handoff

- FigJam atau Mermaid di GitHub: evidence, clustering, HMW, user journey dan flow.
- Framer melalui MCP: bangun prototype awal pada fidelity secukupnya, lalu sempurnakan layout, responsive, komponen dan interaksi setelah feedback. Edit manual di Framer bila interaksi tertentu belum dapat dibuat melalui MCP.
- Figma digunakan sebagai pendukung bila diperlukan untuk visual exploration atau dokumentasi design system.
- Definisikan typography, semantic color, spacing, grid, iconography, motion dan reduced-motion; buat component map untuk navigation, discovery, card, CTA, accordion, form dan modal.
- Dokumentasikan breakpoints, states, perilaku interaksi, accessibility, content model dan asset notes untuk engineering handoff. Konfirmasi guideline resmi bila tersedia.

## 11. Tools, Framer Free dan deliverables

Framer + MCP adalah platform utama untuk desain dan prototype; GitHub menyimpan evidence, flow, keputusan dan dokumentasi. ChatGPT membantu synthesis dan ideation; FigJam/Figma bersifat pendukung. Gunakan Framer preview untuk review dan uji; publikasi demo hanya jika disetujui. Prototype memakai data contoh dan tidak terhubung ke CRM atau mengirim lead.

**Paket Free:** [halaman harga Framer](https://www.framer.com/pricing) mencantumkan MCP server dan domain Framer gratis pada paket Free. Workspace gratis tanpa subscription memiliki 500 kredit untuk mencoba fitur Agents menurut [dokumentasi kredit Framer](https://www.framer.com/help/articles/how-ai-credits-and-agents-pricing-work/). Kredit Agents tidak otomatis berarti seluruh interaksi MCP melalui ChatGPT memiliki biaya atau kuota yang sama; periksa usage akun dan syarat saat digunakan. Custom domain memerlukan paket berbayar menurut halaman harga; batas, pricing, publishing dan akses project dapat berubah. Uji akses dan interaksi yang diperlukan pada project aktual sebelum menyimpulkan semua scope dapat dilakukan gratis.

Buat catatan URL/versi prototype, skenario demo, state dan batas integrasi. Kemampuan MCP untuk motion lanjutan perlu diuji; sediakan fallback statis dan review manual jika diperlukan. Vercel dan React hanya alternatif bila ada kebutuhan yang tidak terpenuhi, bukan deliverable utama.

## 12. Expected results dan pengukuran

| KPI | Definisi | Catatan |
| --- | --- | --- |
| Discovery success | Peserta yang menemukan produk relevan / peserta task | Ukur waktu dan error juga |
| Product comprehension | Peserta menjelaskan manfaat, cara kerja dan batas solusi secara benar | Rubrik task |
| Form completion | Submit sukses / form start | Data hanya di test atau production terotorisasi |
| Qualified leads | Lead memenuhi kriteria sales / eligible sessions | Definisi dan baseline dengan sales |
| Guardrails | Contactability, spam, accessibility, performance | Tidak mengorbankan kualitas |

Event usulan: `discovery_start`, `filter_apply`, `recommendation_view`, `product_view`, `section_view`, `consultation_open`, `form_start`, `form_error` (kode tanpa nilai input), `form_submit_success`, `lead_qualified` (server-side/CRM jika disetujui). Event dedup, consent dan tanpa PII. Belum menetapkan target uplift tanpa baseline.

## 13. Plan eksekusi dan estimasi waktu

| Hari | Aktivitas | Deliverable / quality gate |
| --- | --- | --- |
| 1 | Discover: walkthrough, audit, evidence, research gap | Evidence ID jelas; observed vs hypothesis |
| 2 | Define & ideate: JTBD, flow, IA, content draft | Traceability problem → solusi; prototype scope disepakati |
| 3 | Rapid prototyping alur utama di Framer melalui MCP | Discovery, product story dan form simulasi dapat diuji |
| 4 | Early usability validation dan iterasi | Temuan, keputusan, state dan responsivitas |
| 5 | Visual, motion, sistem komponen dan deck | Prototype Framer dipoles; reduced motion, hasil dan batasan |

Estimasi lima hari kerja usulan; menyesuaikan akses, review, dan waktu desain. Quality gate: tidak ada INTANK evidence aktif, setiap finding memiliki screenshot/observasi dan batas, no real submit, cek tautan/keyboard/mobile, label konsep, klaim dan data terverifikasi atau dihilangkan.

## 14. Validasi cepat selama challenge

Rekrut 3–5 calon pengguna relevan jika memungkinkan: (a) menemukan solusi dari kebutuhan tanpa menyebut FleetSight, (b) memahami manfaat dan batas, (c) simulasikan konsultasi, (d) returning visitor dan kontrol preferensi. Catat success, waktu, kesalahan, titik bingung dan komentar. Bandingkan existing dan prototype secara wajar; jumlah kecil bersifat formatif, bukan bukti uplift. Jika hanya rekan desainer yang tersedia, sebutkan keterbatasan. Review dengan sales, product dan engineering.

## 15. Out of scope & roadmap

- Fase 1: interview, analytics baseline, eligibility, klaim, privacy, CRM dan brand.
- Fase 2: build pilot, QA, instrumentation, accessibility, reliability dan routing sales.
- Fase 3: A/B test controlled untuk discovery / lead form; pre-register metric utama, ukuran sampel, periode, randomisasi dan guardrails sebelum eksperimen.
- Fase 4: rollout pola produk reusable dan optimasi berbasis data.
- Di luar challenge: CMS/CRM production, AI chatbot backend, seluruh katalog, personalisasi produksi dan klaim hasil yang belum terverifikasi.

## 16. Plan slide deck UI/UX case study

[Draft 14 slide](fleetsight-case-study-draft.md): cover → existing homepage → findings discovery → evaluation → consultation → mobile/accessibility → opportunity → persona/JTBD → flow as-is/to-be → discovery solution → FleetSight story → lead flow → visual system → validation/impact. Sisipkan screenshot aktual dengan nomor langkah; bedakan proposed mockup vs actual. Siapkan demo dengan alur yang sama.

## 17. Pertanyaan untuk stakeholder

- Segmen FleetSight utama, tipe kendaraan, minimum armada dan kriteria kebutuhan?
- Sumber, periode, methodology, dan permission penggunaan klaim serta bukti pelanggan?
- Definisi qualified lead, data minimum, rules routing, SLA dan CRM integration?
- Analytics funnel, search/no-results, mobile/desktop breakdown serta baseline conversion?
- Brand guideline, accessibility standard, consent/retention, content ownership dan constraints engineering?
- Apakah sesi interview, usability testing dan sandbox form tersedia?

