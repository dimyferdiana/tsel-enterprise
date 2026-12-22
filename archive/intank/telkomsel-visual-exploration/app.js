const content = {
  home: {
    eyebrow: 'TELKOMSEL ENTERPRISE',
    title: 'Setiap tantangan bisnis punya jalan ke depan.',
    intro: 'Temukan solusi digital yang membantu bisnis Anda terhubung, bergerak lebih efisien, dan terus berkembang.',
    primary: 'Temukan solusi bisnis', secondary: 'Konsultasi sekarang',
    featureLabel: 'MULAI DARI KEBUTUHAN', featureTitle: 'Apa yang ingin Anda capai?', featureIntro: 'Pilih tantangan yang paling dekat dengan kebutuhan bisnis Anda.',
    features: [['Operasional lebih efisien','Pantau aset dan optimalkan aktivitas di berbagai lokasi.'],['Koneksi yang andal','Hubungkan orang, perangkat, dan operasional bisnis.'],['Lebih dekat dengan pelanggan','Bangun komunikasi dan pengalaman yang relevan.']],
    solutionLabel: 'SOLUSI UNTUK BISNIS', solutionTitle: 'Teknologi yang bekerja untuk misi Anda.', solutionText: 'Mulai dari tantangan Anda, lalu jelajahi solusi yang dapat membantu.',
    cards: [['Internet of Things','IoT INTANK','Pantau aset cair dari berbagai lokasi dalam satu dashboard.'],['Internet of Things','Fuel Management System','Pantau penyimpanan dan distribusi bahan bakar.'],['Connectivity','Solusi konektivitas','Jaga bisnis dan tim tetap terhubung.']],
    proofLabel: 'KISAH PELANGGAN', proofTitle: 'Visibilitas yang membuka peluang lebih besar.', proofText: 'Pamapersada Nusantara menggunakan IoT INTANK untuk memantau persediaan bahan bakar pada storage tank.',
    detailLabel: 'WAWASAN BISNIS', detailTitle: 'Temukan perspektif untuk langkah berikutnya.', detailText: 'Jelajahi insight dan kisah transformasi digital di berbagai industri.',
    faqs: [['Bagaimana cara menemukan solusi yang sesuai?','Mulai dari kebutuhan bisnis Anda atau diskusikan tantangan Anda bersama tim Telkomsel Enterprise.'],['Bisakah saya berkonsultasi sebelum memilih produk?','Ya. Tim kami dapat membantu Anda mengeksplorasi solusi sesuai kebutuhan.']],
    ctaTitle: 'Mari bicarakan langkah berikutnya.', ctaText: 'Ceritakan kebutuhan bisnis Anda kepada tim Telkomsel Enterprise.'
  },
  intank: {
    eyebrow: 'INTERNET OF THINGS / IOT INTANK',
    title: 'Kenali kondisi aset cair Anda, kapan saja.',
    intro: 'Pantau persediaan aset cair di berbagai lokasi dengan IoT INTANK, dalam satu dashboard.',
    primary: 'Konsultasi sekarang', secondary: 'Pelajari cara kerja',
    featureLabel: 'MANFAAT UNTUK BISNIS', featureTitle: 'Visibilitas yang membantu Anda bergerak lebih pasti.', featureIntro: 'Ubah data operasional menjadi informasi yang lebih mudah ditindaklanjuti.',
    features: [['Pantau stok dari jauh','Lihat status persediaan di berbagai lokasi.'],['Pahami penggunaan aset','Gunakan data aktual untuk mendukung keputusan operasional.'],['Kelola pemeliharaan','Manfaatkan pemberitahuan untuk mendukung pemeliharaan.']],
    solutionLabel: 'CARA KERJA', solutionTitle: 'Dari tangki ke informasi yang bisa Anda gunakan.', solutionText: 'Sensor memantau aset cair dan informasi ditampilkan pada dashboard untuk membantu pemantauan dari jarak jauh.',
    cards: [['01 / SENSOR','Pantau aset','Sensor memantau kondisi aset pada tangki.'],['02 / KONEKTIVITAS','Kirim data','Data dikirim untuk mendukung pemantauan.'],['03 / DASHBOARD','Lihat dan kelola','Pantau informasi persediaan pada satu dashboard.']],
    proofLabel: 'KISAH PELANGGAN', proofTitle: 'Membantu PAMA memantau bahan bakar.', proofText: 'Pamapersada Nusantara menggunakan IoT INTANK untuk memantau persediaan bahan bakar pada storage tank.',
    detailLabel: 'PENERAPAN', detailTitle: 'Dibuat untuk kebutuhan operasional yang beragam.', detailText: 'Jelajahi penggunaan pemantauan aset cair dan diskusikan kesesuaian implementasi dengan tim kami.',
    faqs: [['Apa itu IoT INTANK?','Solusi pemantauan aset cair menggunakan sensor dan dashboard untuk visibilitas jarak jauh.'],['Apakah tangki saya dapat menggunakan solusi ini?','Kesesuaian bergantung pada kondisi tangki dan kebutuhan implementasi. Tim kami dapat membantu meninjaunya.']],
    ctaTitle: 'Dapatkan visibilitas yang Anda butuhkan.', ctaText: 'Diskusikan kebutuhan pemantauan aset cair Anda bersama tim IoT INTANK.'
  }
};

const app = document.querySelector('#app');
const theme = document.querySelector('#theme');
const page = document.querySelector('#page');
const arrow = '<span aria-hidden="true">↗</span>';

function render() {
  const d = content[page.value];
  document.body.dataset.theme = theme.value;
  document.body.dataset.page = page.value;
  app.innerHTML = `
    <header class="site-header wrap"><a href="#top" class="brand" aria-label="Telkomsel Enterprise"><strong>telkomsel</strong><small>enterprise</small></a><nav aria-label="Navigasi utama"><a href="#discover">Solusi bisnis</a><a href="#stories">Kisah pelanggan</a><a href="#insight">Insight</a></nav><a class="header-cta" href="#contact">Konsultasi <span>↗</span></a></header>
    <main id="top">
      <section class="hero"><div class="hero-photo" role="img" aria-label="Ilustrasi suasana operasional industri"></div><div class="hero-inner wrap"><div class="hero-copy"><p class="eyebrow">${d.eyebrow}</p><h1>${d.title}</h1><p class="hero-desc">${d.intro}</p><div class="hero-actions"><a class="button primary" href="${page.value === 'home' ? '#discover' : '#contact'}">${d.primary} ${arrow}</a><a class="button secondary" href="${page.value === 'home' ? '#contact' : '#solutions'}">${d.secondary} <span>→</span></a></div></div><div class="hero-note"><span>UNTUK MISI BISNIS ANDA</span><strong>Teknologi yang<br>membuka peluang.</strong></div></div></section>
      <section class="intro-section wrap" id="discover"><div class="section-head"><div><p class="eyebrow">${d.featureLabel}</p><h2>${d.featureTitle}</h2></div><p>${d.featureIntro}</p></div><div class="feature-grid">${d.features.map((x,i)=>`<article class="feature"><div class="feature-icon">${['↗','◉','✳'][i]}</div><h3>${x[0]}</h3><p>${x[1]}</p><a href="#solutions" aria-label="Pelajari ${x[0]}">Lihat solusi →</a></article>`).join('')}</div></section>
      <section class="solution-section" id="solutions"><div class="wrap"><div class="section-head"><div><p class="eyebrow">${d.solutionLabel}</p><h2>${d.solutionTitle}</h2></div><p>${d.solutionText}</p></div><div class="solution-grid">${d.cards.map((x,i)=>`<article class="solution-card"><div class="card-top"><span>${x[0]}</span><span>↗</span></div><div class="card-art art-${i+1}"><span>${['◌','◈','◎'][i]}</span></div><div class="card-copy"><h3>${x[1]}</h3><p>${x[2]}</p>${page.value==='home' && i===0?'<button class="text-link" data-open-intank>Pelajari IoT INTANK →</button>':'<a href="#contact">Pelajari lebih lanjut →</a>'}</div></article>`).join('')}</div></div></section>
      <section class="story-section wrap" id="stories"><div class="story-image"><div class="story-image-inner"></div><span class="image-caption">Ilustrasi visual</span></div><div class="story-copy"><p class="eyebrow">${d.proofLabel}</p><h2>${d.proofTitle}</h2><p>${d.proofText}</p><a class="text-link" href="https://www.telkomsel.com/enterprise/testimoni-view-list/pama" target="_blank" rel="noreferrer">Lihat kisah PAMA ↗</a><div class="story-source">PAMAPERSADA NUSANTARA <span>·</span> IoT INTANK</div></div></section>
      <section class="detail-section" id="insight"><div class="wrap detail-inner"><p class="eyebrow">${d.detailLabel}</p><h2>${d.detailTitle}</h2><p>${d.detailText}</p><a class="text-link" href="https://www.telkomsel.com/enterprise" target="_blank" rel="noreferrer">Jelajahi selengkapnya ↗</a></div></section>
      <section class="faq wrap"><div class="section-head"><div><p class="eyebrow">PERTANYAAN UMUM</p><h2>Kenali lebih lanjut.</h2></div><p>Temukan jawaban untuk membantu langkah Anda berikutnya.</p></div><div class="faq-list">${d.faqs.map(x=>`<details><summary>${x[0]} <span>+</span></summary><p>${x[1]}</p></details>`).join('')}</div></section>
      <section class="contact" id="contact"><div class="wrap contact-inner"><div><p class="eyebrow">MARI TERHUBUNG</p><h2>${d.ctaTitle}</h2><p>${d.ctaText}</p></div><a href="https://www.telkomsel.com/enterprise/form/konsultasi-sekarang" target="_blank" rel="noreferrer" class="button primary">Konsultasi sekarang ${arrow}</a></div></section>
    </main><footer class="wrap footer"><div class="brand"><strong>telkomsel</strong><small>enterprise</small></div><span>Solusi digital untuk misi bisnis Anda.</span><span>© Telkomsel Enterprise · Eksplorasi desain</span></footer>`;
  app.querySelectorAll('[data-open-intank]').forEach(button => button.addEventListener('click', () => { page.value = 'intank'; render(); window.scrollTo({top:0}); }));
}
theme.addEventListener('change', render);
page.addEventListener('change', () => {render(); window.scrollTo({top:0});});
render();
