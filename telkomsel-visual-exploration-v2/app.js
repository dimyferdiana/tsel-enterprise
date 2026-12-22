const data = {
  home: {
    label: 'TELKOMSEL ENTERPRISE',
    title: ['Bisnis bergerak.', 'Kami menghubungkannya.'],
    description: 'Solusi digital untuk menghubungkan aset, orang, dan peluang bisnis Anda.',
    primary: ['Temukan solusi', '#discover'], secondary: ['Bicara dengan kami', '#contact'],
    visualLabel: 'Operasional · Konektivitas · Pelanggan',
    discoverLabel: 'Kebutuhan bisnis', discoverTitle: 'Mulai dari tantangan Anda.',
    discoverText: 'Apa yang ingin Anda capai? Pilih kebutuhan untuk melihat solusi yang relevan.',
    needs: [
      ['Operasional lebih efisien', 'Pantau aset dan aktivitas di berbagai lokasi.'],
      ['Koneksi yang andal', 'Hubungkan tim, perangkat, dan operasional.'],
      ['Lebih dekat dengan pelanggan', 'Bangun komunikasi dan pengalaman yang relevan.'],
    ],
    solutionsLabel: 'Solusi pilihan', solutionsTitle: 'Teknologi yang bekerja di dunia nyata.',
    solutionsText: 'Temukan cara teknologi menjawab kebutuhan bisnis yang berbeda.',
    steps: [
      ['Internet of Things', 'FleetSight', 'Pantau lokasi dan aktivitas armada untuk mendukung keputusan operasional.', 'Jelajahi FleetSight'],
      ['Connectivity', 'Solusi konektivitas', 'Jaga orang, perangkat, dan operasional bisnis tetap terhubung.', 'Diskusikan konektivitas'],
      ['Business Communication', 'Komunikasi bisnis', 'Hubungkan bisnis dengan pelanggan melalui komunikasi digital yang relevan.', 'Diskusikan kebutuhan'],
    ],
    proofTitle: 'Visibilitas membuka peluang lebih besar.',
    detailLabel: 'Wawasan bisnis', detailTitle: 'Perspektif untuk langkah berikutnya.',
    detailText: 'Jelajahi insight dan kisah transformasi digital di berbagai industri.',
    detailLink: 'Jelajahi Telkomsel Enterprise',
    faq: [
      ['Bagaimana cara menemukan solusi yang sesuai?', 'Mulai dari kebutuhan bisnis Anda atau diskusikan tantangan Anda bersama tim Telkomsel Enterprise.'],
      ['Bisakah saya berkonsultasi sebelum memilih produk?', 'Ya. Tim kami dapat membantu Anda mengeksplorasi solusi sesuai kebutuhan.'],
    ],
    contactTitle: 'Mari bicarakan langkah berikutnya.', contactText: 'Ceritakan kebutuhan bisnis Anda. Tim kami akan membantu menemukan titik awal yang tepat.',
  },
  fleetsight: {
    label: 'INTERNET OF THINGS / FLEETSIGHT',
    title: ['Setiap armada.', 'Lebih terlihat.'],
    description: 'Pantau lokasi dan aktivitas armada Anda untuk mendukung keputusan operasional.',
    primary: ['Konsultasi FleetSight', '#contact'], secondary: ['Lihat cara kerja', '#solutions'],
    visualLabel: 'Ilustrasi operasional armada',
    discoverLabel: 'Manfaat', discoverTitle: 'Operasional yang lebih terukur.',
    discoverText: 'Gunakan informasi armada untuk mendukung keamanan dan keputusan operasional.',
    needs: [
      ['Pantau lokasi', 'Lihat lokasi kendaraan secara real-time.'],
      ['Pahami operasional', 'Gunakan laporan dan insight untuk mendukung produktivitas.'],
      ['Tingkatkan keamanan', 'Pantau status kendaraan dan aktivitas pengemudi.'],
    ],
    solutionsLabel: 'Cara kerja', solutionsTitle: 'Dari kendaraan ke keputusan.',
    solutionsText: 'Ilustrasi konseptual perjalanan data kendaraan menuju dashboard.',
    steps: [
      ['Perangkat', 'Pantau kendaraan', 'Perangkat kendaraan mengumpulkan informasi pemantauan.', ''],
      ['Konektivitas', 'Kirim data', 'Data diteruskan untuk mendukung pemantauan.', ''],
      ['Dashboard', 'Lihat dan kelola', 'Tim melihat informasi armada pada satu platform.', ''],
    ],
    proofTitle: 'Informasi yang mendukung keputusan.',
    detailLabel: 'Penerapan', detailTitle: 'Sesuaikan dengan kebutuhan armada.',
    detailText: 'Diskusikan jenis kendaraan, jumlah armada, wilayah operasi dan kebutuhan implementasi bersama tim Telkomsel.',
    detailLink: 'Pelajari FleetSight',
    faq: [
      ['Kendaraan apa yang dapat menggunakan FleetSight?', 'Halaman resmi menyebutkan kendaraan roda dua, mobil, truk, bus, kereta, kapal, dan aset bergerak lainnya. Konfirmasi kesesuaian bersama tim Telkomsel.'],
      ['Bagaimana ketika kendaraan melewati area tanpa koneksi?', 'Menurut halaman produk, perangkat menyimpan data secara lokal dan mengunggahnya saat jaringan kembali tersedia.'],
    ],
    contactTitle: 'Mulai dengan kebutuhan armada Anda.', contactText: 'Diskusikan kebutuhan pengelolaan armada bersama tim FleetSight.',
  },
};

const app = document.querySelector('#app');
const theme = document.querySelector('#theme');
const page = document.querySelector('#page');
const sources = { home: 'https://www.telkomsel.com/enterprise', fleetsight: 'https://www.telkomsel.com/enterprise/product-list-iot/fleetsight' };
let scene = 0;
let activeNeed = -1;
let ticking = false;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const desktop = window.matchMedia('(min-width: 900px)');
const arrow = '<span aria-hidden="true">↗</span>';

function brand() {
  return '<span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span class="brand-text"><strong>telkomsel</strong><small>enterprise</small></span>';
}

function hero(d, home) {
  return `<section class="hero" id="top">
    <div class="hero-image" role="img" aria-label="${home ? 'Ilustrasi kawasan industri dan logistik' : 'Ilustrasi kawasan operasional dan logistik'}"></div>
    <div class="hero-grid" aria-hidden="true"></div>
    <div class="hero-copy">
      <p class="eyebrow hero-label"><span></span>${d.label}</p>
      <h1>${d.title[0]}<br><em>${d.title[1]}</em></h1>
      <p class="hero-description">${d.description}</p>
      <div class="hero-actions"><a href="${d.primary[1]}" class="button primary">${d.primary[0]} ${arrow}</a><a href="${d.secondary[1]}" class="button secondary">${d.secondary[0]} <span aria-hidden="true">↓</span></a></div>
    </div>
    <div class="hero-index"><span class="status-dot"></span>${d.visualLabel}<span class="index-line"></span><span>Ilustrasi</span></div>
    <a class="scroll-link" href="#discover" aria-label="Gulir ke bagian berikutnya"><span>↓</span> Jelajahi</a>
  </section>`;
}

function discovery(d, home) {
  return `<section class="discovery section-pad" id="discover">
    <div class="section-head"><p class="eyebrow"><span></span>${d.discoverLabel}</p><div><h2>${d.discoverTitle}</h2><p>${d.discoverText}</p></div></div>
    <div class="need-list">${d.needs.map((item, index) => home ? `<button class="need" data-need="${index}" aria-pressed="false"><span class="need-symbol" aria-hidden="true">${['◉','⌁','↗'][index]}</span><span><strong>${item[0]}</strong><small>${item[1]}</small></span><span class="need-arrow" aria-hidden="true">↗</span></button>` : `<article class="need"><span class="need-symbol" aria-hidden="true">${['◉','⌁','↗'][index]}</span><div><h3>${item[0]}</h3><p>${item[1]}</p></div></article>`).join('')}</div>
  </section>`;
}

function visualPanel(home) {
  return `<div class="scene-panel" data-scene="0" aria-label="${home ? 'Ilustrasi solusi' : 'Simulasi visual cara kerja FleetSight'}">
    <div class="scene-picture"></div>
    <div class="scene-network" aria-hidden="true"><div class="network-point"><i></i><span>${home ? 'Aset' : 'Sensor'}</span></div><div class="network-point"><i></i><span>Jaringan</span></div><div class="network-point"><i></i><span>${home ? 'Operasional' : 'Dashboard'}</span></div><b></b></div>
    <div class="scene-label"><span class="status-dot"></span><span id="scene-label">${home ? 'FleetSight' : 'Sensor'}</span></div>
    <div class="sensor-callout" aria-hidden="true"><i></i><span>${home ? 'Pemantauan aset' : 'Pemantauan kendaraan'}</span></div>
    <div class="dashboard" aria-hidden="true"><div class="dashboard-top"><span>RINGKASAN ASET</span><span>CONTOH DATA</span></div><div class="dashboard-body"><div class="gauge"><strong>68<small> unit</small></strong><span>Armada terpantau</span></div><div class="chart"><span>Aktivitas armada</span><div class="bars">${[52,58,64,57,65,71,68,61,67,72,66,68].map(h=>`<i style="--bar:${h}%"></i>`).join('')}</div><div class="chart-time"><span>06:00</span><span>12:00</span><span>18:00</span></div></div></div><div class="dashboard-footer"><span class="status-dot"></span>Contoh tampilan pemantauan</div></div>
    <p class="scene-caption">Ilustrasi konsep · ${home ? 'Visualisasi solusi' : 'Bukan antarmuka produk resmi'}</p>
  </div>`;
}

function solutions(d, home) {
  return `<section class="solutions section-pad" id="solutions">
    <div class="section-head"><p class="eyebrow"><span></span>${d.solutionsLabel}</p><div><h2>${d.solutionsTitle}</h2><p>${d.solutionsText}</p></div></div>
    <div class="scene-controls" aria-label="${home ? 'Pilih solusi' : 'Pilih tahapan cara kerja'}">${d.steps.map((item, index)=>`<button data-scene-control="${index}" aria-pressed="${index===0}"><span>0${index+1}</span>${item[0]}</button>`).join('')}</div>
    <div class="scene-layout">
      <div class="scene-sticky">${visualPanel(home)}<div class="scene-progress"><span id="progress-label">01 / 03</span><div><i></i></div><span>${home ? 'Solusi' : 'Alur proses'}</span></div></div>
      <div class="scene-steps">${d.steps.map((item,index)=>`<article id="scene-${index}" class="scene-step ${index===0?'is-active':''}" data-step="${index}"><p class="step-number">0${index+1} / ${item[0]}</p><h3>${item[1]}.</h3><p>${item[2]}</p>${home ? (index===0?`<button class="text-link" data-page-open="fleetsight">${item[3]} ${arrow}</button>`:`<a class="text-link" href="#contact">${item[3]} ${arrow}</a>`) : ''}</article>`).join('')}</div>
    </div>
  </section>`;
}

function proof(d, home) {
  return `<section class="proof" id="stories"><div class="proof-visual" role="img" aria-label="Ilustrasi petugas di fasilitas industri"><span>ILUSTRASI OPERASIONAL</span></div><div class="proof-copy"><p class="eyebrow"><span></span>Solusi armada</p><h2>${d.proofTitle}</h2><p>Jelajahi solusi FleetSight untuk visibilitas dan pengelolaan armada. Informasi dan penerapan perlu disesuaikan dengan kebutuhan bisnis.</p><a class="text-link" href="https://www.telkomsel.com/enterprise/product-list-iot/fleetsight" target="_blank" rel="noreferrer">Pelajari FleetSight ${arrow}</a><div class="proof-foot">FleetSight <span>×</span> Telkomsel Enterprise</div></div></section>
  <section class="insight section-pad" id="insight"><p class="eyebrow"><span></span>${d.detailLabel}</p><div><h2>${d.detailTitle}</h2><p>${d.detailText}</p><a class="text-link" href="${sources[home?'home':'fleetsight']}" target="_blank" rel="noreferrer">${d.detailLink} ${arrow}</a></div></section>`;
}

function contact(d, home) {
  return `<section class="contact section-pad" id="contact"><div><p class="eyebrow"><span></span>Konsultasi</p><h2>${d.contactTitle}</h2><p>${d.contactText}</p><p class="contact-context">Topik konsultasi <strong id="lead-context">${home ? 'Solusi enterprise' : 'FleetSight'}</strong></p></div><form id="lead-form"><div class="form-heading"><h3>Hubungi kami</h3><p>Simulasi formulir untuk eksplorasi desain.</p></div><label>Nama lengkap <input required name="name" placeholder="Nama Anda" autocomplete="name"></label><label>Email bisnis <input required type="email" name="email" placeholder="nama@perusahaan.co.id" autocomplete="email"></label><label>Perusahaan <input required name="company" placeholder="Nama perusahaan" autocomplete="organization"></label><label>Kebutuhan bisnis (opsional) <textarea name="message" rows="2" placeholder="Ceritakan singkat kebutuhan Anda"></textarea></label><button class="button primary" type="submit">Pratinjau konsultasi ${arrow}</button><p class="form-result" role="status">Data simulasi tetap di halaman ini.</p><a class="official-form" href="https://www.telkomsel.com/enterprise/form/konsultasi-sekarang" target="_blank" rel="noreferrer">Buka formulir resmi Telkomsel ${arrow}</a></form></section>`;
}

function render() {
  const home = page.value === 'home';
  const d = data[page.value];
  scene = 0;
  activeNeed = -1;
  document.body.dataset.page = page.value;
  app.innerHTML = `<header class="site-header"><button class="brand" data-page-open="home" aria-label="Homepage Telkomsel Enterprise">${brand()}</button><button class="nav-toggle" aria-expanded="false" aria-controls="navigation" aria-label="Menu navigasi">Menu <span>☰</span></button><nav id="navigation" aria-label="Navigasi utama"><a href="#discover">${home?'Kebutuhan bisnis':'Manfaat'}</a><a href="#solutions">${home?'Solusi':'Cara kerja'}</a><a href="#stories">Kisah pelanggan</a><a href="#insight">${home?'Insight':'Penerapan'}</a></nav><a class="header-cta" href="#contact">Konsultasi ${arrow}</a></header>
    <main>${hero(d,home)}${discovery(d,home)}${solutions(d,home)}${proof(d,home)}<section class="faq section-pad"><div class="section-head"><p class="eyebrow"><span></span>Pertanyaan umum</p><div><h2>Kenali lebih lanjut.</h2></div></div><div class="faq-list">${d.faq.map(item=>`<details><summary>${item[0]}<span aria-hidden="true">+</span></summary><p>${item[1]}</p></details>`).join('')}</div></section>${contact(d,home)}</main>
    <footer class="site-footer"><button class="brand" data-page-open="home" aria-label="Kembali ke homepage">${brand()}</button><p>Eksplorasi visual · Telkomsel Enterprise</p><a href="#top">Kembali ke atas ↑</a></footer>`;

  app.querySelectorAll('[data-page-open]').forEach(button => button.addEventListener('click', () => switchPage(button.dataset.pageOpen)));
  app.querySelectorAll('[data-need]').forEach(button => button.addEventListener('click', () => {
    activeNeed = Number(button.dataset.need);
    app.querySelectorAll('[data-need]').forEach(item => item.setAttribute('aria-pressed', String(Number(item.dataset.need) === activeNeed)));
    app.querySelector('#lead-context').textContent = d.needs[activeNeed][0];
    selectScene(activeNeed, true);
  }));
  app.querySelectorAll('[data-scene-control]').forEach(button => button.addEventListener('click', () => selectScene(Number(button.dataset.sceneControl), true)));
  const navToggle = app.querySelector('.nav-toggle');
  navToggle.addEventListener('click', () => navToggle.setAttribute('aria-expanded', String(navToggle.getAttribute('aria-expanded') !== 'true')));
  app.querySelectorAll('nav a').forEach(link => link.addEventListener('click', () => navToggle.setAttribute('aria-expanded','false')));
  app.querySelector('#lead-form').addEventListener('submit', event => {
    event.preventDefault();
    app.querySelector('.form-result').textContent = 'Pratinjau berhasil. Dalam prototype ini, data tidak dikirim.';
  });
  updateScroll();
}

function selectScene(index, move = false) {
  scene = index;
  const d = data[page.value];
  const panel = app.querySelector('.scene-panel');
  panel.dataset.scene = String(index);
  app.querySelector('#scene-label').textContent = page.value === 'home' ? d.steps[index][1] : d.steps[index][0];
  app.querySelector('#progress-label').textContent = `0${index+1} / 03`;
  app.querySelector('.scene-progress i').style.width = `${(index+1)*100/3}%`;
  app.querySelectorAll('[data-scene-control]').forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.sceneControl) === index)));
  app.querySelectorAll('[data-step]').forEach(step => step.classList.toggle('is-active', Number(step.dataset.step) === index));
  if (move) {
    const target = desktop.matches ? app.querySelector(`#scene-${index}`) : app.querySelector('.scene-controls');
    target.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'start' });
  }
}

function updateScroll() {
  ticking = false;
  const hero = app.querySelector('.hero');
  if (!hero) return;
  if (!reducedMotion.matches) {
    const progress = Math.min(1, Math.max(0, window.scrollY / hero.offsetHeight));
    hero.style.setProperty('--scroll', progress.toFixed(3));
  }
  if (!desktop.matches) return;
  const steps = [...app.querySelectorAll('[data-step]')];
  const marker = window.innerHeight * 0.46;
  const active = steps.reduce((current, step, index) => step.getBoundingClientRect().top < marker ? index : current, 0);
  const bounds = app.querySelector('.scene-layout').getBoundingClientRect();
  if (bounds.top < marker && bounds.bottom > marker && active !== scene) selectScene(active);
}

function switchPage(value) {
  page.value = value;
  if (location.hash) history.replaceState(null, '', location.href.split('#')[0]);
  render();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

window.addEventListener('scroll', () => {
  if (!ticking) { ticking = true; requestAnimationFrame(updateScroll); }
}, { passive: true });
window.addEventListener('resize', updateScroll);
theme.addEventListener('change', () => { document.body.dataset.theme = theme.value; });
page.addEventListener('change', () => switchPage(page.value));
render();
