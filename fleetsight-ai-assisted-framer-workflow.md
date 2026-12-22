# Assessment pendekatan — AI-Assisted Design & Framer untuk FleetSight

**Status:** pendekatan utama yang dipilih untuk case study · 22 Desember 2026  
**Scope:** prototype homepage Telkomsel Enterprise → discovery → FleetSight → konsultasi.

## Tujuan dan posisi

Memperpendek siklus antara identifikasi masalah, ideation, pembuatan prototype dan feedback pengguna, dengan Framer sebagai platform utama prototyping. AI membantu meninjau evidence, menyusun hipotesis dan mengeksplorasi konsep; designer tetap menentukan prioritas, menilai kualitas evidence, memvalidasi hasil dan membuat keputusan.

Audit yang sudah dilakukan adalah review heuristik satu evaluator, bukan riset pengguna. [Walkthrough dengan screenshot](fleetsight-assessment-walkthrough.md) dan [audit findings](fleetsight-audit.md) adalah baseline untuk memilih masalah. Asumsi, ide, hasil pengujian dan dampak harus dibedakan dengan jelas.

## Pendekatan proses

| Tahap | Pendekatan kerja | Output |
| --- | --- | --- |
| Discovery | AI-assisted walkthrough dan analisis manual atas screenshot | Evidence, observasi dan gap |
| Define | Synthesis, prioritization dan keputusan designer | Problem statement, journey, hipotesis |
| Ideation | Eksplorasi cepat beberapa alternatif | Flow, wireframe dan alasan pilihan |
| Prototyping | Bangun interaksi prioritas melalui Framer dan MCP | Prototype browser desktop/mobile |
| Validation | Task-based usability test dengan peserta relevan | Temuan, keberhasilan task dan pertanyaan terbuka |
| Iteration | Perbaiki alur dan lanjutkan visual serta motion | Versi prototype dan decision log |

```mermaid
flowchart TD
 A["Assessment dan evidence"] --> B["Prioritas dan hipotesis"]
 B --> C["Ideation dan flow"]
 C --> D["Prototype interaktif Framer"]
 D --> E["Usability testing"]
 E --> F{"Hipotesis didukung?"}
 F -->|Belum| C
 F -->|Cukup untuk lanjut| G["Refinement visual dan motion"]
 G --> H["Validasi akhir dan presentasi"]
```

Gunakan fidelity secukupnya pada pengujian pertama. Jika feedback belum mendukung asumsi, iterasi; hasil uji formatif bukan jaminan dampak bisnis.

## Peran tools

| Tool | Peran dalam studi |
| --- | --- |
| ChatGPT | Membantu research, analisis, synthesis, ideation dan penulisan; setiap temuan diperiksa kembali |
| GitHub | Source of truth untuk konteks, evidence, rencana, keputusan dan versioning dokumentasi |
| FigJam | Problem mapping, journey dan flowchart; gunakan Mermaid di repo bila lebih praktis |
| Figma | Eksplorasi visual, spesifikasi dan design system jika diperlukan |
| Framer MCP | Membantu membuat dan mengiterasi halaman pada project Framer |
| Framer | Review dan penyempurnaan visual, responsive, motion, interaksi dan demo |

Menurut [dokumentasi Framer MCP](https://www.framer.com/help/articles/what-you-can-do-with-framer-mcp/), agent dapat mengedit halaman, layout, konten, CMS dan breakpoint dengan hasil yang dapat diedit di Framer. Kemampuan MCP untuk setiap interaksi dan motion lanjutan perlu diuji langsung pada project; penyempurnaan manual atau solusi lain mungkin diperlukan. Dokumentasi proyek tetap di GitHub, sedangkan project Framer menjadi sumber untuk prototype visual/interaktif; catat URL dan versi pada decision log saat tersedia.

## Paket Free dan batas yang perlu diuji

[Framer Pricing](https://www.framer.com/pricing) mencantumkan MCP server pada paket Free, beserta domain Framer gratis. [Dokumentasi kredit](https://www.framer.com/help/articles/how-ai-credits-and-agents-pricing-work/) menyebut workspace gratis tanpa subscription mendapat 500 kredit untuk mencoba Agents. Jangan menyamakan kredit Agents dengan pemakaian MCP melalui ChatGPT tanpa verifikasi akun; syarat dan harga dapat berubah. Custom domain memerlukan paket berbayar menurut halaman harga. Akses project, kuota yang berlaku dan kemampuan motion tertentu belum diuji pada project ini.

## Hipotesis prioritas untuk divalidasi

| Hipotesis | Prototype minimum | Task peserta | Sinyal yang dicatat |
| --- | --- | --- | --- |
| Guided discovery lebih mudah dipahami | Finder berbasis kebutuhan dengan hasil dan alasan relevansi | Temukan solusi pemantauan armada tanpa menyebut nama FleetSight | Task success, waktu, kesalahan, alasan pilihan |
| Conversational inquiry membantu discovery | Alur pertanyaan singkat, pilihan skip dan katalog | Jelaskan kebutuhan dan pilih rekomendasi | Relevansi, langkah, kebingungan, persepsi effort |
| Digital sales brochure meningkatkan pemahaman | Halaman FleetSight interaktif dengan manfaat, cara kerja dan FAQ | Jelaskan produk dan apakah cocok untuk kebutuhan peserta | Pemahaman, recall, informasi yang kurang |
| Contextual consultation mengurangi friction | Form simulasi dengan konteks produk dan state utama | Simulasikan permintaan konsultasi | Task completion, kesulitan dan kualitas informasi |

Prioritaskan guided discovery dan konteks konsultasi berdasarkan [findings H01/H02 dan F01–F03](fleetsight-audit.md). Bandingkan conversational inquiry dengan finder untuk task yang setara; keduanya masih hipotesis. Ukur completion pada prototype sebagai hasil task, bukan conversion rate produksi. Qualified lead, lead quality dan dampak bisnis perlu definisi bersama sales serta data aktual.

## Konsep motion dan interaksi

| Section | Eksplorasi interaksi | Tujuan |
| --- | --- | --- |
| Hero | Cinematic reveal kendaraan | Menyampaikan konteks pengelolaan armada |
| Problem statement | Scroll-triggered story | Menjelaskan tantangan operasional |
| Fleet monitoring | Peta animasi dan simulasi pergerakan | Menjelaskan monitoring secara visual |
| Technology | Hotspot sensor interaktif | Memudahkan eksplorasi fitur teknis |
| Business benefits | Visualisasi data animasi | Membantu memahami manfaat |
| Capabilities | Feature explorer | Menghubungkan fitur dan kebutuhan |
| Consultation | Progressive form dengan konteks | Membantu visitor menyelesaikan inquiry |

Semua interaksi adalah proposal, belum dibangun atau divalidasi. Gunakan data simulasi yang dilabeli; verifikasi klaim dan spesifikasi FleetSight sebelum dipakai. Konten dan navigasi penting tetap dapat diakses tanpa animasi, melalui keyboard, dan pada layar mobile. Uji reduced motion serta performa. [Framer reduced motion](https://www.framer.com/help/articles/reduced-motion-settings/).

## Rencana eksekusi pilot

| Hari | Fokus | Deliverable dan keputusan |
| --- | --- | --- |
| 1 | Discovery dan assessment | Evidence, temuan, batas audit |
| 2 | Define dan ideation | Prioritas, hipotesis, flowchart, journey |
| 3 | Rapid prototyping di Framer | Alur interaktif minimum untuk diuji |
| 4 | Early validation dan iterasi | Catatan peserta, isu prioritas, keputusan |
| 5 | Visual dan motion refinement | Prototype responsif, demo dan catatan keterbatasan |

Estimasi lima hari adalah target indikatif untuk pilot, bergantung pada ketersediaan peserta, akses Framer, review dan kompleksitas interaksi. Jika peserta belum tersedia, lakukan internal walkthrough dan tandai hasil sebagai feedback internal, bukan validasi pengguna.

## Rencana validasi dan quality gate

1. Tentukan pertanyaan, task, skenario dan kriteria sebelum sesi. Jika tersedia, rekrut 3–5 peserta relevan untuk riset formatif.
2. Uji alur existing dan prototype secara konsisten; catat task success, waktu, kebingungan serta ringkasan feedback tanpa mengasumsikan sebab.
3. Catat peserta, tanggal, versi prototype, finding, severity dan keputusan; jangan mengklaim signifikansi statistik atau uplift dari sampel kecil.
4. Review keyboard, mobile, reduced motion, performa, konten, link dan form states; pastikan demo memakai data contoh dan tidak mengirim lead nyata.
5. Lanjut ke refinement jika temuan kritis sudah ditangani atau dipahami sebagai risiko, dan informasi utama dapat dipahami peserta. Catat asumsi yang masih perlu diuji.

## Decision log

| Keputusan / asumsi | Status | Evidence / tindak lanjut |
| --- | --- | --- |
| Framer sebagai platform prototyping utama | Dipilih | Buat prototype minimum dan uji kemampuan MCP |
| GitHub untuk dokumentasi | Dipakai | Simpan versi, audit dan catatan keputusan |
| Figma sebagai pendukung bila diperlukan | Arah diusulkan | Sesuaikan kebutuhan design system dan handoff |
| Conversational discovery | Hipotesis | Bandingkan dengan finder |
| Efektivitas motion | Hipotesis | Uji pemahaman, navigasi, aksesibilitas dan performa |
| Dampak conversion dan lead | Belum diketahui | Butuh baseline, data produksi dan definisi sales |

## Narasi untuk case study

**AI-Assisted Product Design: From Problem Discovery to Interactive Validation**

Menggunakan AI dan tools berbasis MCP untuk mempercepat siklus dari assessment, ideation, prototyping hingga pengujian, dengan keputusan desain tetap ditentukan manusia. Tunjukkan evidence awal, hipotesis, versi prototype, metode dan temuan aktual, keputusan iterasi dan keterbatasan. Hindari mengklaim validasi atau peningkatan bisnis sebelum ada data.

## Dokumen terkait

- [Assessment walkthrough](fleetsight-assessment-walkthrough.md)
- [Audit dan findings](fleetsight-audit.md)
- [Define, ideation dan flow](fleetsight-define-ideation.md)
- [Rencana revamp](fleetsight-revamp-plan.md) — rencana utama Framer dan validasi.
- [Draft deck case study](fleetsight-case-study-draft.md)
