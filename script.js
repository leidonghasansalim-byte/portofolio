const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

/* Tahun Otomatis */
$('#yr').textContent = new Date().getFullYear();

/* =========================================================
   1. KAMUS DWI-BAHASA (INDONESIA & ENGLISH) + LOCALSTORAGE
   ========================================================= */
const i18n = {
  id: {
    // Tambahkan di dalam i18n.id:
    docTitle: 'Hasanuddin Salim – Portfolio Web Developer & UI/UX',
    navCta: 'Hubungi saya',
    navHome: 'Home',
    navAbout: 'About',
    navServices: 'Services',
    navGallery: 'Gallery',
    navContact: 'Contact',
    heroHi: 'Halo, saya',
    heroCampus: 'Mahasiswa AMIK ITMI Medan',
    heroStatus: 'Tersedia untuk proyek & magang',
    heroLead: 'Saya merancang dan membangun website responsif dengan antarmuka bersih serta cepat diakses di ponsel maupun desktop. Fokus utama saya adalah mengubah ide menjadi produk web yang fungsional dan mudah digunakan.',
    ctaWork: 'Lihat Studi Kasus',
    ctaCv: 'Pratinjau CV',
    ctaCopy: 'Salin Email',
    aboutTitle: 'Tentang saya',
    aboutLead: 'Mahasiswa Semester III yang sedang membangun dasar kuat di pemrograman web dan desain antarmuka.',
    bioTitle: 'Biodata & Pendidikan',
    lblName: 'Nama',
    lblOrigin: 'Asal',
    valOrigin: 'Tanjung Leidong, Sumatera Utara',
    lblCampus: 'Kampus',
    lblStatus: 'Status',
    valStatus: 'Mahasiswa Semester III',
    bioDesc: 'Di kampus saya mempelajari dasar pemrograman, desain web, dan pengelolaan data, lalu mempraktikkannya langsung melalui proyek website fungsional.',
    skillsTitle: 'Keahlian & Teknologi',
    skillsNote: 'Teknologi dan alat yang sedang saya pelajari dan gunakan di proyek:',
    chipHtml: 'HTML5 Semantik',
    tlTitle: 'Linimasa',
    tl1: 'Menempuh pendidikan di bidang komputer dan teknologi informasi.',
    tl2Head: 'Semester III',
    tl2: 'Merancang dan membangun proyek website FreshMart, LookNovel, dan Trois.Co.',
    srvTitle: 'Layanan yang saya tawarkan',
    srvLead: 'Kemampuan yang saya latih lewat kuliah dan proyek website.',
    s1Title: 'Website responsif',
    s1Desc: 'Website yang tampil rapi di ponsel, tablet, dan komputer, dengan kode bersih dan cepat dimuat.',
    s2Title: 'Desain antarmuka (UI/UX)',
    s2Desc: 'Tata letak, warna, dan alur halaman yang membuat pengunjung langsung paham harus klik apa.',
    s3Title: 'Frontend interaktif',
    s3Desc: 'Fitur JavaScript seperti filter, pratinjau gambar, dan validasi formulir agar website terasa hidup.',
    s4Title: 'Website profil',
    s4Desc: 'Portofolio atau profil organisasi yang memperkenalkan siapa Anda dengan jelas dan profesional.',
    askSrv: 'Tanya layanan ini →',
    galTitle: 'Portofolio & Studi Kasus Proyek',
    galLead: 'Saring karya berdasarkan kategori, lalu ketuk kartu untuk membaca studi kasus lengkap.',
    fAll: 'Semua (4)',
    fDoc: 'Dokumentasi (1)',
    cardCtaCase: 'Baca Studi Kasus →',
    cardCtaPhoto: 'Lihat Foto →',
    lbPrev: '‹ Sebelumnya',
    lbNext: 'Berikutnya ›',
    lbSwipe: 'Geser gambar',
    csProblem: 'Masalah',
    csSolution: 'Solusi yang saya buat',
    tabBio: 'Biodata',
    tabSkills: 'Keahlian',
    tabTimeline: 'Linimasa',
    certCountOne: 'sertifikat',
    certCountMany: 'sertifikat',
    csRole: 'Peran',
    csTech: 'Teknologi',
    csResult: 'Hasil',
    lbVisit: 'Kunjungi Website Proyek →',
    cntTitle: 'Hubungi saya',
    cntLead: 'Ada proyek atau pertanyaan? Isi formulir ini atau gunakan tombol kontak cepat untuk terhubung langsung.',
    infoTitle: 'Informasi kontak',
    fName: 'Nama',
    phName: 'Nama lengkap Anda',
    phEmail: 'nama@email.com',
    fSubj: 'Subjek',
    phSubj: 'Contoh: Pembuatan Website Profil',
    fMsg: 'Pesan',
    phMsg: 'Tuliskan detail kebutuhan atau pertanyaan Anda...',
    fSubmit: 'Kirim lewat WhatsApp',
    fOk: 'Pesan siap dikirim. WhatsApp akan terbuka, silakan tekan tombol kirim.',
    cvSub: 'Pratinjau dokumen PDF (Ukuran ±78 KB)',
    cvFull: 'Buka Layar Penuh',
    cvDown: 'Unduh PDF',
    footerRole: 'Mahasiswa AMIK ITMI Medan. Semua hak dilindungi.',
    toastCopied: 'Email disalin: ',
    toastFail: 'Gagal menyalin email',
    copiedBtn: 'Tersalin!',
    errName: 'Nama wajib diisi.',
    errEmailReq: 'Email wajib diisi.',
    errEmailFmt: 'Format email belum benar, contoh: nama@email.com.',
    errSubj: 'Subjek wajib diisi.',
    errMsgReq: 'Pesan wajib diisi.',
    errMsgLen: 'Pesan minimal 10 karakter.',
    waGreeting: (nm, em, sb, ms) => `Halo Hasanuddin, saya ${nm} (${em}).\nSubjek: ${sb}\n\n${ms}`,
    certTitle: 'Sertifikat & Pencapaian Akademik',
    certLead: 'Dokumentasi sertifikat seminar, pelatihan pengembangan soft skill, dan pencapaian akademik di luar jam perkuliahan.',
    certOpenFull: 'Buka Dokumen Penuh →',
    estBadge: 'Estimasi Waktu',
    estTitle: 'Estimasi Waktu Pengerjaan Website',
    estLead: 'Centang fitur yang Anda butuhkan untuk melihat perkiraan durasi pengerjaan. Biaya dibahas langsung setelah Anda mengirim permintaan penawaran.',
    optLanding: 'Landing Page (1 Halaman)',
    optLandingDesc: 'Cocok untuk profil singkat, promosi produk, atau acara (+3 hari)',
    optMulti: 'Multi-Halaman (3–5 Halaman)',
    optMultiDesc: 'Beranda, Tentang, Layanan, Galeri, dan Kontak lengkap (+5 hari)',
    optUiux: 'Desain Antarmuka UI/UX Kustom',
    optUiuxDesc: 'Tata letak modern, pemilihan warna, dan tampilan responsif HP/Desktop (+3 hari)',
    optWa: 'Integrasi WhatsApp & Formulir',
    optWaDesc: 'Tombol chat cepat, validasi form, dan tautan media sosial (+1 hari)',
    optGal: 'Galeri Katalog / Dokumentasi',
    optGalDesc: 'Filter kategori, pratinjau lightbox, dan tampilan portofolio (+2 hari)',
    estTimeLabel: 'Estimasi Waktu Pengerjaan',
    estApplyBtn: 'Minta Penawaran →'
  },
  en: {


    docTitle: 'Hasanuddin Salim – Web Developer & UI/UX Portfolio',
    navCta: 'Contact me',
    navHome: 'Home',
    navAbout: 'About',
    navServices: 'Services',
    navGallery: 'Projects',
    navContact: 'Contact',
    heroHi: 'Hi, I am',
    heroCampus: 'AMIK ITMI Medan Student',
    heroStatus: 'Available for projects & internships',
    heroLead: 'I design and build responsive websites with clean interfaces that load fast on mobile and desktop. My focus is turning ideas into functional, user-friendly web products.',
    ctaWork: 'View Case Studies',
    ctaCv: 'Preview CV',
    ctaCopy: 'Copy Email',
    aboutTitle: 'About me',
    aboutLead: '3rd-semester IT student building a strong foundation in web programming and interface design.',
    bioTitle: 'Profile & Education',
    lblName: 'Name',
    lblOrigin: 'Origin',
    valOrigin: 'Tanjung Leidong, North Sumatra',
    lblCampus: 'Campus',
    lblStatus: 'Status',
    valStatus: '3rd Semester Student',
    bioDesc: 'At university I study programming fundamentals, web design, and data management, applying them directly through functional web projects.',
    skillsTitle: 'Skills & Technologies',
    skillsNote: 'Technologies and tools I am learning and use in my projects:',
    chipHtml: 'Semantic HTML5',
    tlTitle: 'Timeline',
    tl1: 'Pursuing a degree in Computer Science and Information Technology.',
    tl2Head: '3rd Semester',
    tl2: 'Designed and developed FreshMart, LookNovel, and Trois.Co web projects.',
    srvTitle: 'Services I offer',
    srvLead: 'Skills honed through coursework and real web projects.',
    s1Title: 'Responsive websites',
    s1Desc: 'Websites that look sharp on phones, tablets, and desktops with clean, fast-loading code.',
    s2Title: 'UI/UX interface design',
    s2Desc: 'Layouts, colors, and page flows that guide visitors effortlessly to take action.',
    s3Title: 'Interactive frontend',
    s3Desc: 'JavaScript features like live filters, image lightboxes, and form validation.',
    s4Title: 'Profile websites',
    s4Desc: 'Personal portfolios or organization profiles that present your identity professionally.',
    askSrv: 'Inquire about this →',
    galTitle: 'Portfolio & Project Case Studies',
    galLead: 'Filter projects by category, then tap any card to read the full case study.',
    fAll: 'All (4)',
    fDoc: 'Campus Docs (1)',
    cardCtaCase: 'Read Case Study →',
    cardCtaPhoto: 'View Photo →',
    lbPrev: '‹ Previous',
    lbNext: 'Next ›',
    lbSwipe: 'Swipe image',
    csProblem: 'Problem',
    csSolution: 'Solution I built',
    tabBio: 'Bio',
    tabSkills: 'Skills',
    tabTimeline: 'Timeline',
    certCountOne: 'certificate',
    certCountMany: 'certificates',
    csRole: 'Role',
    csTech: 'Tech Stack',
    csResult: 'Outcome',
    lbVisit: 'Visit Live Project →',
    cntTitle: 'Get in touch',
    cntLead: 'Have a project or question? Fill out the form or use quick contact buttons to connect directly.',
    infoTitle: 'Contact information',
    fName: 'Name',
    phName: 'Your full name',
    phEmail: 'name@email.com',
    fSubj: 'Subject',
    phSubj: 'e.g., Profile Website Development',
    fMsg: 'Message',
    phMsg: 'Write the details of your inquiry or project...',
    fSubmit: 'Send via WhatsApp',
    fOk: 'Message ready. WhatsApp will open—please press send there.',
    cvSub: 'PDF document preview (Size ±78 KB)',
    cvFull: 'Open Full Screen',
    cvDown: 'Download PDF',
    footerRole: 'AMIK ITMI Medan Student. All rights reserved.',
    toastCopied: 'Email copied: ',
    toastFail: 'Failed to copy email',
    copiedBtn: 'Copied!',
    errName: 'Name is required.',
    errEmailReq: 'Email is required.',
    errEmailFmt: 'Invalid email format, e.g., name@email.com.',
    errSubj: 'Subject is required.',
    errMsgReq: 'Message is required.',
        errMsgLen: 'Message must be at least 10 characters.',
    waGreeting: (nm, em, sb, ms) => `Hello Hasanuddin, I am ${nm} (${em}).\nSubject: ${sb}\n\n${ms}`,
    certTitle: 'Certificates & Academic Achievements',
    certLead: 'Verified certificates from seminars, soft-skill workshops, and academic milestones beyond regular coursework.',
        certOpenFull: 'Open Full Document →',
    estBadge: 'Time Estimate',
    estTitle: 'Website Timeline Estimate',
    estLead: 'Check the features you need to estimate the turnaround time. Pricing is discussed directly after you send a quote request.',
    optLanding: 'Landing Page (Single Page)',
    optLandingDesc: 'Ideal for quick profiles, product launches, or events (+3 days)',
    optMulti: 'Multi-Page Website (3–5 Pages)',
    optMultiDesc: 'Home, About, Services, Gallery, and full Contact page (+5 days)',
    optUiux: 'Custom UI/UX Interface Design',
    optUiuxDesc: 'Modern layout, color system, and responsive mobile/desktop views (+3 days)',
    optWa: 'WhatsApp & Form Integration',
    optWaDesc: 'Quick chat button, form validation, and social links (+1 day)',
    optGal: 'Catalog / Documentation Gallery',
    optGalDesc: 'Category filters, lightbox preview, and portfolio grid (+2 days)',
    estTimeLabel: 'Estimated Turnaround Time',
    estApplyBtn: 'Request a Quote →',
  }
};


let currentLang = 'id';
try {
  const savedLang = localStorage.getItem('lang');
  if (savedLang === 'en' || savedLang === 'id') currentLang = savedLang;
} catch (e) {}

/* =========================================================
   2. DATA PROYEK DWI-BAHASA (ID & EN)
   ========================================================= */
/* Format studi kasus mendalam (opsional, tambahkan di dalam objek proyek):
   study: {
     decisions: { id: ['Keputusan desain 1', '...'], en: ['Design decision 1', '...'] },
     challenges: { id: ['Kendala dan cara mengatasinya', '...'], en: ['Challenge and how it was solved', '...'] },
     compare: { before: 'assets/sebelum-nama.webp', after: 'assets/sesudah-nama.webp',
                alt: { id: 'Deskripsi singkat gambar', en: 'Short image description' } }
   }
   Semua bagian bersifat opsional. Isi hanya dengan keterangan yang benar. */
const items = [
  {
    c: 'mobile',
    catLabel: { id: 'Mobile App UI', en: 'Mobile App UI' },
    t: {
      id: 'FreshMart – Aplikasi Belanja Harian',
      en: 'FreshMart – Daily Grocery App UI'
    },
    d: {
      id: 'Mini market online dengan antarmuka mobile-first yang dilengkapi katalog produk, keranjang belanja, pelacakan pesanan, serta panel admin.',
      en: 'Mobile-first online mini-market featuring product catalogs, shopping cart, order tracking, and an admin dashboard.'
    },
    problem: {
      id: 'Pembeli kesulitan menelusuri kategori sembako dan menghitung total belanja secara cepat melalui layar ponsel berukuran kecil.',
      en: 'Shoppers struggled to browse grocery categories and calculate cart totals quickly on compact smartphone screens.'
    },
    role: {
      id: 'UI/UX Designer & Frontend Developer',
      en: 'UI/UX Designer & Frontend Developer'
    },
    tech: {
      id: 'HTML5, CSS3 Mobile-First, Vanilla JavaScript',
      en: 'HTML5, Mobile-First CSS3, Vanilla JavaScript'
    },
    result: {
      id: 'Alur belanja dari pilih produk hingga checkout ringkas dalam 3 langkah dengan navigasi bawah yang nyaman untuk ibu jari.',
      en: 'Streamlined shopping flow from product selection to checkout in 3 steps with thumb-friendly bottom navigation.'
    },
    status: 'latihan', // 'latihan' = proyek latihan/studi kasus, 'klien' = proyek klien nyata
    period: { id: 'Semester III, 2026', en: '3rd Semester, 2026' },
    // repo: 'https://github.com/leidonghasansalim-byte/NAMA-REPO', // isi jika repositori proyek ini tersedia; tombol muncul otomatis
    tags: ['Mobile-First', 'E-Commerce', 'HTML/CSS/JS'],
    link: 'https://freshmart-1.netlify.app',
    src: 'assets/thumb-freshmart.webp',
    full: 'assets/full-freshmart.webp'
  },
  {
    c: 'web',
    catLabel: { id: 'Web Design', en: 'Web Design' },
    t: {
      id: 'LookNovel – Platform Baca Cerita Digital',
      en: 'LookNovel – Digital Fiction Reading Platform'
    },
    d: {
      id: 'Platform baca novel dan cerita episodik berbahasa Indonesia dengan fitur Beranda, Jelajah genre, Pustaka pribadi, dan Profil pembaca.',
      en: 'Indonesian episodic novel reading platform featuring Home, Genre Explorer, Personal Library, and Reader Profile.'
    },
    problem: {
      id: 'Pembaca sering kelelahan mata saat membaca cerita panjang di web karena tata letak teks yang padat dan navigasi bab yang rumit.',
      en: 'Readers experienced eye strain during long reading sessions due to cramped typography and cluttered chapter navigation.'
    },
    role: {
      id: 'UI/UX Designer & Frontend Developer',
      en: 'UI/UX Designer & Frontend Developer'
    },
    tech: {
      id: 'HTML5 Semantik, CSS Grid/Flexbox, JavaScript',
      en: 'Semantic HTML5, CSS Grid/Flexbox, JavaScript'
    },
    result: {
      id: 'Tampilan baca yang bersih dengan hierarki tipografi nyaman, pencarian genre instan, dan penyimpanan daftar bacaan yang rapi.',
      en: 'Clean reading layout with comfortable typographic hierarchy, instant genre filtering, and organized reading lists.'
    },
    status: 'latihan', // 'latihan' = proyek latihan/studi kasus, 'klien' = proyek klien nyata
    period: { id: 'Semester III, 2026', en: '3rd Semester, 2026' },
    // repo: 'https://github.com/leidonghasansalim-byte/NAMA-REPO', // isi jika repositori proyek ini tersedia; tombol muncul otomatis
    tags: ['Web Design', 'Reading Platform', 'UI/UX'],
    link: 'https://looknovel.netlify.app',
    src: 'assets/thumb-looknovel.webp',
    full: 'assets/full-looknovel.webp'
  },
  {
    c: 'web',
    catLabel: { id: 'Web Design', en: 'Web Design' },
    t: {
      id: 'Trois.Co – Website Pemesanan Kopi & Member',
      en: 'Trois.Co – Coffee Ordering & Membership Web'
    },
    d: {
      id: 'Website kedai kopi modern dengan katalog menu minuman, daftar favorit, riwayat pesanan, dan kartu keanggotaan Trois Club.',
      en: 'Modern coffee shop website with beverage menu catalog, favorites list, order history, and Trois Club membership card.'
    },
    problem: {
      id: 'Pelanggan kedai kopi membutuhkan cara cepat untuk melihat menu favorit dan memesan tanpa harus mengantre lama di kasir.',
      en: 'Coffee shop customers needed a fast way to browse signature drinks and place orders without waiting in long queues.'
    },
    role: {
      id: 'UI/UX Designer & Frontend Developer',
      en: 'UI/UX Designer & Frontend Developer'
    },
    tech: {
      id: 'HTML5, CSS3 Responsive, JavaScript DOM',
      en: 'HTML5, Responsive CSS3, JavaScript DOM'
    },
    result: {
      id: 'Antarmuka pemesanan interaktif dengan fitur simpan menu favorit dan tampilan profil member yang responsif di desktop maupun HP.',
      en: 'Interactive ordering UI with saved favorites and a responsive membership profile across desktop and mobile devices.'
    },
    status: 'latihan', // 'latihan' = proyek latihan/studi kasus, 'klien' = proyek klien nyata
    period: { id: 'Semester III, 2026', en: '3rd Semester, 2026' },
    // repo: 'https://github.com/leidonghasansalim-byte/NAMA-REPO', // isi jika repositori proyek ini tersedia; tombol muncul otomatis
    tags: ['Web Design', 'F&B Brand', 'Interactive UI'],
    link: 'https://troisco.netlify.app',
    src: 'assets/thumb-troisco.webp',
    full: 'assets/full-troisco.webp'
  },
  {
    c: 'kampus',
    catLabel: { id: 'Folder Dokumentasi', en: 'Activity Folder' },
    t: {
      id: 'Kegiatan Seminar: The Importance of English Skills',
      en: 'Seminar Activity: The Importance of English Skills'
    },
    d: {
      id: 'Kumpulan foto dokumentasi kegiatan pengembangan soft skill bahasa Inggris di AMIK ITMI Medan (14 November 2026) beserta sertifikat resmi peserta.',
      en: 'Photo gallery from the English soft-skill seminar at AMIK ITMI Medan (Nov 14, 2026) along with the official participant certificate.'
    },
    tags: ['Folder Galeri', 'AMIK ITMI Medan', '14 Nov 2026'],
    src: 'assets/english-seminar/foto-1.webp',
    placeholderHint: 'Folder: assets/english-seminar/',
    photos: [
      'assets/english-seminar/foto-1.webp',
      'assets/english-seminar/foto-2.webp',
      'assets/english-seminar/foto-3.webp',
      'assets/english-seminar/foto-4.webp',
      'assets/english-seminar/foto-5.webp',
      'assets/english-seminar/foto-6.webp',
      'assets/english-seminar/foto-7.webp'
    ],
    pdf: 'assets/sertifikat-english-amik-itmi.pdf'
  }
];

/* Render Kartu Galeri (Otomatis menampilkan jumlah foto dalam folder) */
const gal = $('#gal');
function renderGallery() {
  const dict = i18n[currentLang];
  const activeFilter = $('#filters button.on')?.dataset.f || 'all';
  gal.innerHTML = '';

  items.forEach((it, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'card item';
    b.dataset.i = i;
    b.dataset.c = it.c;
    b.hidden = !(activeFilter === 'all' || it.c === activeFilter);

    const tagsHtml = it.tags
      ? `<div class="cap-tags">${it.tags.map(tg => `<span>${tg}</span>`).join('')}</div>`
      : '';

    const hasAlbum = Array.isArray(it.photos) && it.photos.length > 0;
    const countBadge = hasAlbum
      ? `<span class="folder-count">📁 ${it.photos.length} Foto</span>`
      : '';

    const ctaLabel = it.problem
      ? dict.cardCtaCase
      : hasAlbum
        ? (currentLang === 'en' ? 'Open Folder →' : 'Buka Folder →')
        : dict.cardCtaPhoto;

    b.innerHTML = `
      <div class="thumb-box">
        <img src="${it.src}" alt="${it.t[currentLang]}" width="640" height="400" loading="lazy" decoding="async">
        ${countBadge}
      </div>
      <div class="cap">
        <div class="cap-top">
          <small>${it.catLabel[currentLang]}</small>
          <span class="cap-cta">${ctaLabel}</span>
        </div>
        <strong>${it.t[currentLang]}</strong>
        ${it.status ? `<span class="cap-status">${dict['status' + (it.status === 'klien' ? 'Client' : 'Practice')]}${it.period ? ' · ' + it.period[currentLang] : ''}</span>` : ''}
        <p class="cap-desc">${it.d[currentLang]}</p>
        ${tagsHtml}
      </div>`;
    const thumbImg = b.querySelector('img');
    if (thumbImg) {
      thumbImg.addEventListener('error', () => {
        const ph = document.createElement('div');
        ph.className = 'doc-placeholder';
        ph.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/></svg><span></span>';
        ph.querySelector('span').textContent = it.placeholderHint || it.src;
        thumbImg.replaceWith(ph);
      }, { once: true });
    }
    b.onclick = () => openLb(i);
    gal.append(b);
  });
}

/* Terapkan Bahasa ke Seluruh Halaman */
const langBtn = $('#lang-toggle');
function applyLanguage(lang) {
  currentLang = lang;
  const dict = i18n[lang];
  document.documentElement.lang = lang;
  document.title = dict.docTitle;

  if (langBtn) {
    langBtn.textContent = lang === 'id' ? 'EN' : 'ID';
    langBtn.setAttribute('aria-label', lang === 'id' ? 'Switch language to English' : 'Ganti bahasa ke Indonesia');
  }

  $$('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });

  $('#nm').placeholder = dict.phName;
  $('#em').placeholder = dict.phEmail;
  $('#sb').placeholder = dict.phSubj;
  $('#ms').placeholder = dict.phMsg;

  renderGallery();
  renderCertificates();
  renderVerify();
  renderTestimonials();
  if ($('#lb').classList.contains('on')) {
    openLb(cur, true);
  }
}

langBtn.onclick = () => {
  const nextLang = currentLang === 'id' ? 'en' : 'id';
  applyLanguage(nextLang);
  try {
    localStorage.setItem('lang', nextLang);
  } catch (e) {}
};

/* =========================================================
   3. SMOOTH SCROLL
   ========================================================= */
/* Scroll-Spy Navigasi Aktif */
const sections = $$('main section[id]');
const navLinks = $$('.menu a, .bottom-nav a');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navLinks.forEach(a => {
        const active = a.dataset.p === id;
        a.classList.toggle('on', active);
        if (active) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });

sections.forEach(sec => observer.observe(sec));

/* =========================================================
   4. MODAL PRATINJAU CV
   ========================================================= */
// Chrome Android dan iOS tidak bisa menampilkan PDF di dalam iframe (malah mengunduh)
function canInlinePdf() {
  if (typeof navigator.pdfViewerEnabled === 'boolean') return navigator.pdfViewerEnabled;
  return !/Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
}

const cvModal = $('#cv-modal');
const openCvBtn = $('#open-cv');
const closeCvBtn = $('#cv-close');

function openCv() {
  const cvFrame = cvModal.querySelector('.cv-frame');
  const cvFallback = $('#cv-fallback');
  if (canInlinePdf()) {
    if (cvFrame && !cvFrame.getAttribute('src')) cvFrame.src = cvFrame.dataset.src;
  } else {
    if (cvFrame) cvFrame.hidden = true;
    if (cvFallback) cvFallback.hidden = false;
  }
  cvModal.classList.add('on');
  document.body.style.overflow = 'hidden';
  closeCvBtn.focus();
}

function closeCv() {
  cvModal.classList.remove('on');
  document.body.style.overflow = '';
  openCvBtn.focus();
}

openCvBtn.onclick = openCv;
closeCvBtn.onclick = closeCv;
cvModal.onclick = e => {
  if (e.target === cvModal) closeCv();
};

/* =========================================================
   5. FILTER KATEGORI & LIGHTBOX ALBUM + CASE STUDY + SWIPE
   ========================================================= */
$('#filters').onclick = e => {
  const btn = e.target.closest('button[data-f]');
  if (!btn) return;
  const f = btn.dataset.f;
  $$('#filters button').forEach(x => {
    x.classList.toggle('on', x === btn);
    x.setAttribute('aria-pressed', String(x === btn));
  });
  $$('.item').forEach(x => {
    x.hidden = !(f === 'all' || x.dataset.c === f);
  });
};

$$('#filters button').forEach(x => x.setAttribute('aria-pressed', String(x.classList.contains('on'))));

const lb = $('#lb');
const lbCard = $('#lb-card');
const demoBar = $('#demo-bar');
const demoStage = $('#demo-stage');
const demoFrame = $('#lb-demo-frame');
const demoBtn = $('#lb-demo-btn');
const demoExit = $('#demo-exit');

let cur = 0;
let albumIdx = 0;
let opener = null;

function setDemoDevice(device) {
  const isMobile = device === 'mobile';
  demoStage.classList.toggle('is-mobile', isMobile);
  $$('.dev-btn').forEach(btn => {
    btn.classList.toggle('on', btn.dataset.dev === device);
  });
}

function exitInteractiveDemo() {
  $('#lb-card').classList.remove('demo-on');
  demoBar.hidden = true;
  demoStage.hidden = true;
  demoFrame.src = '';
  $('#lbi').hidden = false;

  const it = items[cur];
  if (it && Array.isArray(it.photos) && it.photos.length > 0) {
    $('#lb-thumbs').hidden = false;
    $('#lb-counter').hidden = false;
  }
  if (it && it.link) {
    demoBtn.hidden = false;
  }
}

function startInteractiveDemo() {
  const it = items[cur];
  if (!it || !it.link) return;

  $('#lbi').hidden = true;
  $('#lb-thumbs').hidden = true;
  $('#lb-counter').hidden = true;
  demoBtn.hidden = true;

  $('#lb-card').classList.add('demo-on');
  demoBar.hidden = false;
  demoStage.hidden = false;
  demoFrame.src = it.link;

  // Otomatis pilih 375px jika proyek bertipe mobile, atau 100% jika web
  setDemoDevice(it.c === 'mobile' ? 'mobile' : 'desktop');
}
if (demoBtn) demoBtn.onclick = startInteractiveDemo;
if (demoExit) demoExit.onclick = exitInteractiveDemo;
$$('.dev-btn').forEach(btn => {
  btn.onclick = () => setDemoDevice(btn.dataset.dev);
});
function setAlbumSlide(idx) {
  const it = items[cur];
  if (!it.photos || !it.photos.length) return;
  albumIdx = (idx + it.photos.length) % it.photos.length;

  const lbImg = $('#lbi');
  lbImg.src = it.photos[albumIdx];
  lbImg.alt = `${it.t[currentLang]} (${albumIdx + 1}/${it.photos.length})`;

  const counter = $('#lb-counter');
  if (counter) {
    counter.textContent = `${albumIdx + 1} / ${it.photos.length}`;
    counter.hidden = false;
  }

  $$('#lb-thumbs button').forEach((btn, k) => {
    btn.classList.toggle('on', k === albumIdx);
  });
}

function openLb(i, keepOpener = false) {
  cur = i;
  albumIdx = 0;
  const it = items[i];
  const dict = i18n[currentLang];
  if (!keepOpener) opener = document.activeElement;

  // Reset mode demo setiap membuka kartu baru
  $('#lb-card').classList.remove('demo-on');
  demoBar.hidden = true;
  demoStage.hidden = true;
  demoFrame.src = '';

  const lbImg = $('#lbi');
  const thumbsBar = $('#lb-thumbs');
  const counter = $('#lb-counter');
  lbImg.hidden = false;

  if (Array.isArray(it.photos) && it.photos.length > 0) {
    if (thumbsBar) {
      thumbsBar.innerHTML = '';
      it.photos.forEach((photoSrc, idx) => {
        const tb = document.createElement('button');
        tb.type = 'button';
        tb.ariaLabel = `Foto ${idx + 1}`;
        tb.innerHTML = `<img src="${photoSrc}" alt="" loading="lazy" decoding="async">`;
        tb.onclick = () => setAlbumSlide(idx);
        thumbsBar.append(tb);
      });
      thumbsBar.hidden = false;
    }
    setAlbumSlide(0);
  } else {
    if (thumbsBar) {
      thumbsBar.hidden = true;
      thumbsBar.innerHTML = '';
    }
    if (counter) counter.hidden = true;
    lbImg.src = it.full || it.src;
    lbImg.alt = it.t[currentLang];
  }

  $('#lbc').textContent = it.catLabel[currentLang];
  const lbs = $('#lbs');
  if (lbs) {
    lbs.textContent = it.status ? i18n[currentLang]['status' + (it.status === 'klien' ? 'Client' : 'Practice')] + (it.period ? ' · ' + it.period[currentLang] : '') : '';
    lbs.hidden = !it.status;
  }
  $('#lbt').textContent = it.t[currentLang];
  $('#lbd').textContent = it.d[currentLang];

  const caseGrid = $('#case-grid');
  const summary = $('#lbd');
  if (it.problem) {
    $('#cs-problem').textContent = it.problem[currentLang];
    // Solusi: pakai field solution jika ada, jika tidak pakai deskripsi proyek (apa yang dibuat)
    $('#cs-solution').textContent = (it.solution || it.d)[currentLang];
    $('#cs-role').textContent = it.role[currentLang];
    $('#cs-tech').textContent = it.tech[currentLang];
    $('#cs-result').textContent = it.result[currentLang];
    caseGrid.hidden = false;
    summary.hidden = true;
  } else {
    caseGrid.hidden = true;
    summary.hidden = false;
  }

  renderStudy(it);

  const repoBtn = $('#lb-repo');
  if (repoBtn) {
    repoBtn.hidden = !it.repo;
    if (it.repo) {
      repoBtn.href = it.repo;
      repoBtn.textContent = dict.lbRepo;
    }
  }
  const l = $('#lbl');
  if (it.link) {
    demoBtn.textContent = currentLang === 'en' ? 'Try Interactive Demo' : 'Coba Demo Interaktif';
    demoBtn.hidden = false;
    l.href = it.link;
    l.textContent = dict.lbVisit;
    l.hidden = false;
  } else if (it.pdf) {
    demoBtn.hidden = true;
    l.href = it.pdf;
    l.textContent = currentLang === 'en' ? 'View Seminar Certificate (PDF) →' : 'Lihat Sertifikat Seminar (PDF) →';
    l.hidden = false;
  } else {
    demoBtn.hidden = true;
    l.hidden = true;
  }

  lb.classList.add('on');
  document.body.style.overflow = 'hidden';
  if (!keepOpener) $('#lbx').focus();
}

function closeLb() {
  exitInteractiveDemo();
  lb.classList.remove('on');
  document.body.style.overflow = '';
  if (opener) opener.focus();
}

/* Navigasi lightbox: album foto -> geser foto, selain itu pindah ke proyek lain */
function stepLb(dir) {
  if (!lb.classList.contains('on') || !demoStage.hidden) return;
  const it = items[cur];
  if (it.photos && it.photos.length > 1) {
    setAlbumSlide(albumIdx + dir);
  } else {
    openLb((cur + dir + items.length) % items.length, true);
  }
}
$('#lbp').onclick = () => stepLb(-1);
$('#lbn').onclick = () => stepLb(1);

/* Geser jari (swipe) pada gambar */
(function () {
  const media = $('#lb-media');
  let startX = null;
  media.addEventListener('touchstart', e => {
    startX = e.touches.length === 1 ? e.touches[0].clientX : null;
  }, { passive: true });
  media.addEventListener('touchend', e => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    startX = null;
    if (Math.abs(dx) > 50) stepLb(dx < 0 ? 1 : -1);
  }, { passive: true });
})();

/* =========================================================
   6. TOMBOL KONTAK CEPAT (SALIN EMAIL + TOAST)
   ========================================================= */
const toast = $('#toast');
let toastTimer = null;

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('on'), 2400);
}

$$('.quick-copy').forEach(btn => {
  btn.addEventListener('click', async () => {
    const dict = i18n[currentLang];
    const textToCopy = btn.dataset.copy || 'leidonghasansalim@gmail.com';
    try {
      await navigator.clipboard.writeText(textToCopy);
      showToast(dict.toastCopied + textToCopy);
      if (btn.classList.contains('copy-btn')) {
        btn.textContent = dict.copiedBtn;
        btn.classList.add('copied');
        setTimeout(() => {
          btn.textContent = i18n[currentLang].ctaCopy;
          btn.classList.remove('copied');
        }, 2000);
      }
    } catch (err) {
      showToast(dict.toastFail);
    }
  });
});

/* =========================================================
   7. VALIDASI FORMULIR & TEMA TERANG/GELAP
   ========================================================= */
const rules = {
  nm: v => v.trim() ? '' : i18n[currentLang].errName,
  em: v => !v.trim() ? i18n[currentLang].errEmailReq : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : i18n[currentLang].errEmailFmt,
  sb: v => v.trim() ? '' : i18n[currentLang].errSubj,
  ms: v => !v.trim() ? i18n[currentLang].errMsgReq : v.trim().length < 10 ? i18n[currentLang].errMsgLen : '',
  cs: v => v ? '' : i18n[currentLang].errConsent
};

function check(id) {
  const el = $('#' + id);
  const m = rules[id](el.type === 'checkbox' ? el.checked : el.value);
  $('#e-' + id).textContent = m;
  el.classList.toggle('bad', !!m);
  el.setAttribute('aria-invalid', m ? 'true' : 'false');
  return !m;
}

Object.keys(rules).forEach(id => $('#' + id).addEventListener(id === 'cs' ? 'change' : 'input', () => check(id)));

['nm', 'em', 'sb', 'ms', 'cs'].forEach(id => {
  const field = $('#' + id);
  field.setAttribute('aria-describedby', 'e-' + id);
  field.setAttribute('aria-required', 'true');
  $('#e-' + id).setAttribute('aria-live', 'polite');
});

function sendForm(channel) {
  $('#ok').classList.remove('on');
  const res = Object.keys(rules).map(check);
  if (!res.every(Boolean)) {
    const firstBad = Object.keys(rules).find(id => $('#e-' + id).textContent);
    if (firstBad) $('#' + firstBad).focus();
    return;
  }
  const v = id => $('#' + id).value.trim();
  const t = i18n[currentLang].waGreeting(v('nm'), v('em'), v('sb'), v('ms'));
  if (channel === 'mail') {
    window.location.href = 'mailto:leidonghasansalim@gmail.com?subject=' + encodeURIComponent(v('sb')) + '&body=' + encodeURIComponent(t);
  } else {
    window.open('https://wa.me/6285213750235?text=' + encodeURIComponent(t), '_blank', 'noopener');
  }
  $('#form').reset();
  $('#ok').dataset.i18n = channel === 'mail' ? 'fOkMail' : 'fOk';
  $('#ok').textContent = i18n[currentLang][channel === 'mail' ? 'fOkMail' : 'fOk'];
  $('#ok').classList.add('on');
}

$('#form').addEventListener('submit', e => {
  e.preventDefault();
  sendForm('wa');
});
$('#send-mail').addEventListener('click', () => sendForm('mail'));

const root = document.documentElement;
const themeIco = $('#theme-ico');
const sunSvg = '<circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>';
const moonSvg = '<path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>';

function updateThemeIcon(mode) {
  if (themeIco) themeIco.innerHTML = mode === 'dark' ? sunSvg : moonSvg;
}

try {
  const saved = localStorage.getItem('theme');
  if (saved) {
    root.dataset.theme = saved;
    updateThemeIcon(saved);
  } else {
    updateThemeIcon(matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light');
  }
} catch (e) {}

$('#theme').onclick = () => {
  const now = root.dataset.theme || (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light');
  const next = now === 'dark' ? 'light' : 'dark';
  const apply = () => {
    root.dataset.theme = next;
    updateThemeIcon(next);
  };
  try {
    localStorage.setItem('theme', next);
  } catch (e) {}

  // Transisi melebar dari tombol tema (View Transitions API); peramban lama atau mode "kurangi gerakan" langsung berganti
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || reduce) {
    apply();
    return;
  }
  const r = $('#theme').getBoundingClientRect();
  const x = r.left + r.width / 2;
  const y = r.top + r.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const vt = document.startViewTransition(apply);
  vt.ready.then(() => {
    root.animate(
      { clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + radius + 'px at ' + x + 'px ' + y + 'px)'] },
      { duration: 650, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', pseudoElement: '::view-transition-new(root)' }
    );
  }).catch(() => {});
};

/* Prefill Subjek dari Kartu Layanan */
$$('[data-s-id]').forEach(a => a.addEventListener('click', () => {
  $('#sb').value = currentLang === 'en' ? a.dataset.sEn : a.dataset.sId;
  $('#e-sb').textContent = '';
  $('#sb').classList.remove('bad');
}));

/* Tombol Kembali ke Atas */
$('#top').onclick = () => {
  scrollTo({ top: 0, behavior: 'smooth' });
  $('#quick-menu').hidden = true;
  $('#quick-contact').classList.remove('open');
  $('#quick-toggle').setAttribute('aria-expanded', 'false');
};
/* =========================================================
   DATA & MODAL SERTIFIKAT AKADEMIK
   ========================================================= */
const certificates = [
  {
    badge: { id: 'Webinar Nasional', en: 'National Webinar' },
    date: { id: '19 Des 2026', en: '19 Dec 2026' },
    issuer: { id: 'Entrepreneur Training Center', en: 'Entrepreneur Training Center' },
    title: {
      id: 'Public Speaking: Speak with Confidence, Communicate with Impact',
      en: 'Public Speaking: Speak with Confidence, Communicate with Impact'
    },
    desc: {
      id: 'Sertifikat peserta Webinar Nasional Public Speaking via Zoom bersama Rindi Astika Yuliana. Materi: mengelola rasa gugup, olah suara, bahasa tubuh, dan menyusun pesan.',
      en: 'Participant certificate for the National Webinar on Public Speaking via Zoom with Rindi Astika Yuliana. Topics: managing nerves, voice power, body language, and structuring a message.'
    },
    thumb: 'assets/thumb-sertifikat-public-speaking.webp',
    file: 'assets/sertifikat-public-speaking-etc.webp',
    download: 'assets/sertifikat-public-speaking-etc.pdf',
    type: 'image'
  },
  {
    badge: 'Soft Skill Seminar',
    date: '14 Nov 2026',
    issuer: { id: 'AMIK ITMI Medan', en: 'AMIK ITMI Medan' },
    title: {
      id: 'The Importance of English Skills: For University Students in the Global Era',
      en: 'The Importance of English Skills: For University Students in the Global Era'
    },
    desc: {
      id: 'Sertifikat partisipasi kegiatan pengembangan soft skill bahasa Inggris bagi mahasiswa di era global yang diselenggarakan oleh AMIK ITMI.',
      en: 'Certificate of participation in the English soft-skill development seminar for university students in the global era organized by AMIK ITMI.'
    },
    thumb: 'assets/thumb-sertifikat-english.webp',
    file: 'assets/sertifikat-english-amik-itmi.pdf',
    type: 'pdf'
  }
];

const certL = v => (v && typeof v === 'object') ? v[currentLang] : v;
const certGrid = $('#cert-grid');
const certModal = $('#cert-modal');
const certPdfFrame = $('#cert-pdf-frame');
const certImgFrame = $('#cert-img-frame');
const certCloseBtn = $('#cert-m-close');

function renderCertificates() {
  if (!certGrid) return;
  certGrid.innerHTML = '';
  const dict = i18n[currentLang];
  const ctaText = currentLang === 'en' ? 'Preview Certificate →' : 'Lihat Pratinjau Sertifikat →';

  // Kelompokkan per tahun (terbaru di atas), urutan di dalam tahun mengikuti urutan data
  const groups = new Map();
  certificates.forEach((item, idx) => {
    const m = String(certL(item.date)).match(/\d{4}/);
    const year = m ? m[0] : '—';
    if (!groups.has(year)) groups.set(year, []);
    groups.get(year).push({ item, idx });
  });
  [...groups.keys()].sort((x, y) => y.localeCompare(x)).forEach(year => {
    const list = groups.get(year);
    const section = document.createElement('section');
    section.className = 'cert-group';
    section.innerHTML = `<h3 class="cert-year-head"><span>${year}</span><small>${list.length} ${list.length === 1 ? dict.certCountOne : dict.certCountMany}</small></h3>`;
    const row = document.createElement('div');
    row.className = 'grid cert-grid';

    list.forEach(({ item, idx }) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'card cert-card';
      const thumb = item.thumb
        ? `<img src="${item.thumb}" alt="${item.title[currentLang]}" loading="lazy" decoding="async">`
        : `<div class="cert-thumb-fallback" aria-hidden="true"></div>`;
      card.innerHTML = `
        <div class="cert-thumb">
          ${thumb}
          <span class="cert-pill">${certL(item.badge)}</span>
        </div>
        <div class="cert-body">
          <small>${item.issuer[currentLang]} · ${certL(item.date)}</small>
          <strong>${item.title[currentLang]}</strong>
          <p>${item.desc[currentLang]}</p>
          <span class="cert-cta">${ctaText}</span>
        </div>
      `;
      card.onclick = () => openCertModal(idx);
      row.append(card);
    });
    section.append(row);
    certGrid.append(section);
  });
}

let certOpener = null;

function openCertModal(idx) {
  certOpener = document.activeElement;
  const item = certificates[idx];
  if (!item || !certModal) return;

  const certFallback = $('#cert-pdf-fallback');
  if (certFallback) certFallback.hidden = true;
  if (item.type === 'pdf') {
    certImgFrame.hidden = true;
    certImgFrame.src = '';
    if (canInlinePdf()) {
      certPdfFrame.src = item.file;
      certPdfFrame.hidden = false;
    } else {
      certPdfFrame.hidden = true;
      if (certFallback) certFallback.hidden = false;
    }
  } else {
    certPdfFrame.hidden = true;
    certPdfFrame.src = '';
    certImgFrame.src = item.file;
    certImgFrame.alt = item.title[currentLang];
    certImgFrame.hidden = false;
  }

  $('#cert-m-issuer').textContent = `${item.issuer[currentLang]} • ${certL(item.date)}`;
  $('#cert-m-title').textContent = item.title[currentLang];
  $('#cert-m-desc').textContent = item.desc[currentLang];
  $('#cert-m-download').href = item.download || item.file;

  certModal.classList.add('on');
  document.body.style.overflow = 'hidden';
  if (certCloseBtn) certCloseBtn.focus();
}

function closeCertModal() {
  if (!certModal) return;
  certModal.classList.remove('on');
  certPdfFrame.src = '';
  document.body.style.overflow = '';
  if (certOpener && certOpener.focus) certOpener.focus();
}

if (certCloseBtn) certCloseBtn.onclick = closeCertModal;
if (certModal) {
  certModal.onclick = e => {
    if (e.target === certModal) closeCertModal();
  };
}
/* =========================================================
   ESTIMATOR KEBUTUHAN & WAKTU PENGERJAAN WEBSITE
   ========================================================= */
const estChecks = $$('#est-options input[type="checkbox"]');
const estDaysEl = $('#est-days');
const estListEl = $('#est-selected-list');
const estApplyBtn = $('#est-apply-btn');

function updateEstimator() {
  if (!estChecks.length || !estDaysEl) return;

  let totalDays = 0;
  const chosen = [];

  estChecks.forEach(cb => {
    if (cb.checked) {
      totalDays += Number(cb.dataset.days || 0);
      chosen.push(cb.value);
    }
  });

  if (chosen.length === 0) {
    estDaysEl.textContent = currentLang === 'en' ? 'Select at least 1 feature' : 'Pilih minimal 1 fitur';
    estListEl.textContent = currentLang === 'en'
      ? 'No features selected yet.'
      : 'Belum ada fitur yang dicentang.';
    return;
  }

  const maxDays = totalDays + 2;
  estDaysEl.textContent = currentLang === 'en'
    ? `${totalDays} – ${maxDays} Working Days`
    : `${totalDays} – ${maxDays} Hari Kerja`;

  estListEl.textContent = (currentLang === 'en' ? 'Selected features: ' : 'Fitur terpilih: ') + chosen.join(', ');
}

estChecks.forEach(cb => cb.addEventListener('change', updateEstimator));

if (estApplyBtn) {
  estApplyBtn.addEventListener('click', () => {
    const chosen = estChecks.filter(cb => cb.checked).map(cb => cb.value);
    const daysText = estDaysEl.textContent;

    $('#sb').value = currentLang === 'en'
      ? 'Website Quote Request'
      : 'Permintaan Penawaran Website';

    $('#ms').value = currentLang === 'en'
      ? `Hello Hasanuddin, I would like to request a quote for a website with the following features:\n- ${chosen.join('\n- ')}\n\nEstimated Timeline: ${daysText} (initial estimate, non-binding)\n\nPlease let me know the pricing and scope details.`
      : `Halo Hasanuddin, saya ingin meminta penawaran pembuatan website dengan kebutuhan fitur berikut:\n- ${chosen.join('\n- ')}\n\nEstimasi Waktu: ${daysText} (perkiraan awal, belum mengikat)\n\nMohon informasikan biaya dan ruang lingkup pekerjaannya.`;

    $('#e-sb').textContent = '';
    $('#e-ms').textContent = '';
    $('#sb').classList.remove('bad');
    $('#ms').classList.remove('bad');
  });
}

updateEstimator();


/* =========================================================
   PEMBARUAN 5-9: TEKS TAMBAHAN (ID / EN)
   ========================================================= */
Object.assign(i18n.id, {
  techLabel: 'Teknologi yang saya pakai'
});
Object.assign(i18n.en, {
  techLabel: 'Technologies I use'
});


/* =========================================================
   7. TOMBOL WHATSAPP: PESAN SESUAI SECTION AKTIF
   ========================================================= */
(function () {
  const wa = $('#wa-fab');
  if (!wa) return;

  const msgs = {
    home: {
      id: 'Halo Hasanuddin, saya melihat website portofolio Anda dan ingin berdiskusi.',
      en: 'Hello Hasanuddin, I saw your portfolio website and would like to talk.'
    },
    about: {
      id: 'Halo Hasanuddin, saya tertarik dengan profil dan latar belakang Anda.',
      en: 'Hello Hasanuddin, I am interested in your profile and background.'
    },
    services: {
      id: 'Halo Hasanuddin, saya ingin bertanya tentang layanan pembuatan website Anda.',
      en: 'Hello Hasanuddin, I would like to ask about your website services.'
    },
    gallery: {
      id: 'Halo Hasanuddin, saya tertarik dengan salah satu proyek di galeri Anda.',
      en: 'Hello Hasanuddin, I am interested in one of the projects in your gallery.'
    },
    certificates: {
      id: 'Halo Hasanuddin, saya melihat sertifikat Anda dan ingin berdiskusi.',
      en: 'Hello Hasanuddin, I saw your certificates and would like to talk.'
    },
    contact: {
      id: 'Halo Hasanuddin, saya ingin menghubungi Anda secara langsung.',
      en: 'Hello Hasanuddin, I would like to contact you directly.'
    }
  };

  function activeSectionId() {
    const line = innerHeight * 0.35;
    let id = 'home';
    $$('main section[id]').forEach(s => {
      if (!s.getClientRects().length) return;
      if (s.getBoundingClientRect().top <= line) id = s.id;
    });
    return id;
  }

  function refresh() {
    const m = msgs[activeSectionId()] || msgs.home;
    wa.href = 'https://wa.me/6285213750235?text=' + encodeURIComponent(m[currentLang]);
  }

  ['pointerdown', 'focus', 'mouseover', 'touchstart'].forEach(ev =>
    wa.addEventListener(ev, refresh, { passive: true }));
  wa.addEventListener('click', refresh);
  refresh();
})();


Object.assign(i18n.id, {
  pdfNoPreview: 'Browser HP tidak bisa menampilkan PDF langsung. Gunakan tombol di bawah untuk membuka atau mengunduh.'
});
Object.assign(i18n.en, {
  pdfNoPreview: 'Mobile browsers cannot show PDFs inline. Use the buttons below to open or download.'
});

Object.assign(i18n.id, {
  legalPrivacy: 'Kebijakan Privasi',
  legalTerms: 'Syarat & Disclaimer',
  legalCredits: 'Atribusi & Lisensi',
  formNote: 'Data yang Anda isi hanya dipakai untuk membuka percakapan WhatsApp atau menyusun email di perangkat Anda, dan tidak disimpan di website ini.',
});
Object.assign(i18n.en, {
  legalPrivacy: 'Privacy Policy',
  legalTerms: 'Terms & Disclaimer',
  legalCredits: 'Credits & Licenses',
  formNote: 'What you enter is only used to open a WhatsApp chat or compose an email on your device, and is not stored on this website.',
});

Object.assign(i18n.id, {
  statusPractice: 'Proyek latihan / studi kasus',
  statusClient: 'Proyek klien',
  estDisclaimer: 'Estimasi waktu di atas hanyalah perkiraan awal, bukan penawaran atau kontrak yang mengikat. Biaya, ruang lingkup, jumlah revisi, jadwal pembayaran, dan kepemilikan hasil kerja dibahas dan disepakati tertulis sebelum pekerjaan dimulai.',
  estTermsLink: 'Baca syarat selengkapnya'
});
Object.assign(i18n.en, {
  statusPractice: 'Practice project / case study',
  statusClient: 'Client project',
  estDisclaimer: 'The timeline above is an initial estimate only, not a binding offer or contract. Pricing, scope, number of revisions, payment schedule, and ownership of the work are discussed and agreed in writing before work begins.',
  estTermsLink: 'Read the full terms'
});


Object.assign(i18n.id, {
  fConsent: 'Saya setuju data pada formulir ini dipakai untuk membuka percakapan WhatsApp atau menyusun email kepada Hasanuddin Salim.',
  errConsent: 'Centang persetujuan terlebih dahulu.',
  fMail: 'Kirim lewat Email',
  fOkMail: 'Email siap dikirim. Aplikasi email Anda akan terbuka, silakan tekan tombol kirim.',
  lbRepo: 'Lihat Kode di GitHub →',
  legalAbout: 'Tentang Website',
  skip: 'Lewati ke konten utama',
  procTitle: 'Proses Kerja',
  procLead: 'Alur kerja yang saya tawarkan, agar kesepakatan jelas sejak awal.',
  p1T: 'Konsultasi', p1D: 'Anda menceritakan kebutuhan lewat formulir, email, atau WhatsApp. Kita menyamakan tujuan dan ruang lingkup.',
  p2T: 'Kesepakatan tertulis', p2D: 'Biaya, jumlah revisi, jadwal pembayaran, dan kepemilikan hasil kerja disepakati tertulis sebelum pekerjaan dimulai.',
  p3T: 'Desain & pengembangan', p3D: 'Saya membuat rancangan tampilan lalu membangunnya secara responsif, dengan kabar perkembangan berkala.',
  p4T: 'Serah terima', p4D: 'Website diuji di ponsel dan komputer, direvisi sesuai kesepakatan, lalu file diserahkan kepada Anda.'
});
Object.assign(i18n.en, {
  fConsent: 'I agree that the data in this form is used to open a WhatsApp chat or compose an email to Hasanuddin Salim.',
  errConsent: 'Please tick the consent box first.',
  fMail: 'Send via Email',
  fOkMail: 'Email ready. Your email app will open, please press send there.',
  lbRepo: 'View Code on GitHub →',
  legalAbout: 'About This Website',
  skip: 'Skip to main content',
  procTitle: 'How I Work',
  procLead: 'The workflow I offer, so that expectations are clear from the start.',
  p1T: 'Consultation', p1D: 'You describe your needs via the form, email, or WhatsApp. We align on goals and scope.',
  p2T: 'Written agreement', p2D: 'Pricing, number of revisions, payment schedule, and ownership of the work are agreed in writing before work begins.',
  p3T: 'Design & development', p3D: 'I draft the layout, then build it responsively, with regular progress updates.',
  p4T: 'Handover', p4D: 'The website is tested on phone and desktop, revised as agreed, and the files are handed over to you.'
});

/* =========================================================
   FITUR: VERIFIKASI IDENTITAS, STUDI KASUS, TESTIMONI
   ========================================================= */
Object.assign(i18n.id, {
  verTitle: 'Verifikasi Identitas',
  verLead: 'Pastikan Anda berhubungan dengan pihak yang benar. Berikut kanal resmi saya.',
  verSite: 'Alamat website resmi:',
  verQrCap: 'Pindai untuk membuka website resmi ini',
  verQrAlt: 'Kode QR menuju',
  stDecisions: 'Keputusan desain',
  stChallenges: 'Kendala & solusi',
  stCompare: 'Sebelum & sesudah',
  stBefore: 'Sebelum',
  stAfter: 'Sesudah',
  stSlider: 'Geser untuk membandingkan gambar sebelum dan sesudah',
  tstTitle: 'Testimoni',
  tstLead: 'Kesan dari dosen dan rekan kerja sama, ditampilkan atas izin tertulis pemberinya.'
});
Object.assign(i18n.en, {
  verTitle: 'Identity Verification',
  verLead: 'Make sure you are dealing with the right person. These are my official channels.',
  verSite: 'Official website address:',
  verQrCap: 'Scan to open this official website',
  verQrAlt: 'QR code linking to',
  stDecisions: 'Design decisions',
  stChallenges: 'Challenges & solutions',
  stCompare: 'Before & after',
  stBefore: 'Before',
  stAfter: 'After',
  stSlider: 'Drag to compare the before and after images',
  tstTitle: 'Testimonials',
  tstLead: 'Impressions from lecturers and collaborators, shown with the written permission of each author.'
});

/* ---- 1. Kanal resmi. Tambahkan LinkedIn atau profil kampus HANYA jika alamatnya benar. ---- */
const verifyLinks = [
  { label: { id: 'GitHub', en: 'GitHub' }, url: 'https://github.com/leidonghasansalim-byte', shown: 'github.com/leidonghasansalim-byte' },
  { label: { id: 'Email', en: 'Email' }, url: 'mailto:leidonghasansalim@gmail.com', shown: 'leidonghasansalim@gmail.com' },
  {
    label: { id: 'Situs Kampus', en: 'Campus Website' },
    url: 'https://amikitmi.ac.id/',
    shown: 'amikitmi.ac.id',
    hint: { id: 'Situs resmi AMIK ITMI Medan (informasi kampus, bukan profil pribadi saya).', en: 'Official AMIK ITMI Medan website (campus information, not my personal profile).' }
  },
  {
    label: { id: 'Data Mahasiswa (PDDikti)', en: 'Student Record (PDDikti)' },
    url: 'https://pddikti.kemdiktisaintek.go.id/',
    shown: 'pddikti.kemdiktisaintek.go.id',
    hint: { id: 'Sumber resmi pemerintah. Cari "Hasanuddin Salim", kampus AMIK ITMI, program studi Manajemen Informatika (D3).', en: 'Official government source. Search "Hasanuddin Salim", AMIK ITMI, Informatics Management (Diploma 3) study program.' }
  }
  // , { label: { id: 'LinkedIn', en: 'LinkedIn' }, url: 'https://www.linkedin.com/in/NAMA-ANDA', shown: 'linkedin.com/in/NAMA-ANDA' }
  // , { label: { id: 'Profil Kampus', en: 'Campus Profile' }, url: 'https://ALAMAT-PROFIL-KAMPUS', shown: 'ALAMAT-PROFIL-KAMPUS' }
];

function renderVerify() {
  const list = $('#verify-list');
  if (!list) return;
  const dict = i18n[currentLang];
  list.textContent = '';
  verifyLinks.forEach(v => {
    const li = document.createElement('li');
    const strong = document.createElement('strong');
    strong.textContent = v.label[currentLang] + ': ';
    const a = document.createElement('a');
    a.href = v.url;
    a.textContent = v.shown;
    if (v.url.startsWith('http')) {
      a.target = '_blank';
      a.rel = 'noopener';
    }
    li.append(strong, a);
    if (v.hint) {
      const small = document.createElement('small');
      small.textContent = v.hint[currentLang];
      li.append(small);
    }
    list.append(li);
  });

  /* Alamat website + kode QR: hanya tampil saat website dibuka lewat http/https (bukan file lokal) */
  const siteLine = $('#verify-site');
  const qrBox = $('#verify-qr');
  if (/^https?:$/.test(location.protocol) && typeof qrcode === 'function') {
    const url = location.href.split(/[?#]/)[0].replace(/index\.html$/, '');
    const qr = qrcode(0, 'M');
    qr.addData(url);
    qr.make();
    const img = $('#verify-qr-img');
    img.src = qr.createDataURL(4, 4);
    img.alt = dict.verQrAlt + ' ' + url;
    siteLine.textContent = dict.verSite + ' ' + url;
    siteLine.hidden = false;
    qrBox.hidden = false;
  } else {
    siteLine.hidden = true;
    qrBox.hidden = true;
  }
}

/* ---- 2. Studi kasus mendalam: tampil otomatis jika proyek punya data "study" ---- */
function fillList(listEl, boxEl, arr) {
  listEl.textContent = '';
  const has = Array.isArray(arr) && arr.length > 0;
  if (has) {
    arr.forEach(text => {
      const li = document.createElement('li');
      li.textContent = text;
      listEl.append(li);
    });
  }
  boxEl.hidden = !has;
  return has;
}

function renderStudy(it) {
  const box = $('#study');
  const st = it.study;
  if (!st) {
    box.hidden = true;
    return;
  }
  const dict = i18n[currentLang];
  $('#cmp-range').setAttribute('aria-label', dict.stSlider);
  const a = fillList($('#study-decisions-list'), $('#study-decisions'), st.decisions && st.decisions[currentLang]);
  const b = fillList($('#study-challenges-list'), $('#study-challenges'), st.challenges && st.challenges[currentLang]);

  const cmpBox = $('#study-compare');
  const cmp = st.compare;
  const hasCmp = !!(cmp && cmp.before && cmp.after);
  if (hasCmp) {
    const alt = cmp.alt ? cmp.alt[currentLang] : it.t[currentLang];
    $('#cmp-before').src = cmp.before;
    $('#cmp-before').alt = dict.stBefore + ': ' + alt;
    $('#cmp-after').src = cmp.after;
    $('#cmp-after').alt = dict.stAfter + ': ' + alt;
    const range = $('#cmp-range');
    range.value = 50;
    $('#cmp').style.setProperty('--pos', '50%');
  }
  cmpBox.hidden = !hasCmp;
  box.hidden = !(a || b || hasCmp);
}

$('#cmp-range').addEventListener('input', e => {
  $('#cmp').style.setProperty('--pos', e.target.value + '%');
});

/* ---- 3. Testimoni: hanya yang punya izin tertulis (consent: true) yang ditampilkan ---- */
const testimonials = [
  /* Contoh format. Hapus tanda komentar dan isi dengan data ASLI:
  {
    name: 'Nama Pemberi Testimoni',
    role: { id: 'Dosen Desain Website, AMIK ITMI Medan', en: 'Web Design Lecturer, AMIK ITMI Medan' },
    text: { id: 'Isi testimoni dalam Bahasa Indonesia.', en: 'Testimonial text in English.' },
    date: 'Desember 2026',
    consent: true // true hanya jika pemberi testimoni sudah mengizinkan secara tertulis
  }
  */
];

function renderTestimonials() {
  const sec = $('#testimonials');
  const grid = $('#testi-grid');
  if (!sec || !grid) return;
  const ok = testimonials.filter(t => t.consent === true && t.name && t.text && (t.text.id || t.text.en));
  grid.textContent = '';
  ok.forEach(t => {
    const fig = document.createElement('figure');
    fig.className = 'card tst-card';
    const bq = document.createElement('blockquote');
    bq.textContent = t.text[currentLang] || t.text.id || t.text.en;
    const cap = document.createElement('figcaption');
    const name = document.createElement('strong');
    name.textContent = t.name;
    cap.append(name);
    const roleText = t.role && (t.role[currentLang] || t.role.id || t.role.en);
    if (roleText) {
      const role = document.createElement('span');
      role.textContent = roleText + (t.date ? ' · ' + t.date : '');
      cap.append(role);
    } else if (t.date) {
      const role = document.createElement('span');
      role.textContent = t.date;
      cap.append(role);
    }
    fig.append(bq, cap);
    grid.append(fig);
  });
  sec.hidden = ok.length === 0;
}

/* =========================================================
   AKSESIBILITAS KEYBOARD: Escape, panah, perangkap fokus
   ========================================================= */
(function () {
  const openDialogs = () =>
    ['cert-modal', 'cv-modal', 'lb']
      .map(id => document.getElementById(id))
      .filter(d => d && d.classList.contains('on'));
  const isVisible = el => !el.closest('[hidden]') && el.getClientRects().length > 0;

  document.addEventListener('keydown', e => {
    const dialogs = openDialogs();
    const top = dialogs[dialogs.length - 1];

    if (e.key === 'Escape' && top) {
      e.preventDefault();
      if (top.id === 'cert-modal') closeCertModal();
      else if (top.id === 'cv-modal') closeCv();
      else if (top.id === 'lb') closeLb();
      return;
    }

    if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && lb.classList.contains('on')) {
      if (/^(INPUT|TEXTAREA|SELECT|IFRAME)$/.test(e.target.tagName)) return;
      const btn = document.getElementById(e.key === 'ArrowLeft' ? 'lbp' : 'lbn');
      if (btn && !btn.hidden && !btn.disabled) btn.click();
      return;
    }

    if (e.key === 'Tab' && top) {
      const focusables = [...top.querySelectorAll(
        'a[href], button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
      )].filter(el => !el.disabled && isVisible(el));
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      if (!top.contains(active)) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
})();

/* =========================================================
   PEMBARUAN TAMPILAN 1-5: HEADER KACA, ANIMASI SCROLL, GALERI BENTO / CAROUSEL
   ========================================================= */

/* 4. Header mengecil saat halaman di-scroll */
(function () {
  const header = document.querySelector('header');
  if (!header) return;
  let ticking = false;
  function update() {
    header.classList.toggle('scrolled', window.scrollY > 24);
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  update();
})();

/* 2. Elemen muncul halus saat masuk layar (galeri dikecualikan karena dirender ulang dan punya efek miring) */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;

  const targets = new Set(document.querySelectorAll(
    '.page:not(.hero-sec) h2, .tech-list .tech, .g2 > .card, .proc-list > li, .est-box'
  ));
  const counter = new Map();
  targets.forEach(el => {
    const n = counter.get(el.parentNode) || 0;
    counter.set(el.parentNode, n + 1);
    el.style.setProperty('--rv-d', Math.min(n, 4) * 70 + 'ms');
    el.classList.add('rv');
  });

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      io.unobserve(el);
      el.classList.add('in');
      // Setelah selesai, lepas kelas agar transisi hover kartu normal kembali
      setTimeout(() => {
        el.classList.remove('rv', 'in');
        el.style.removeProperty('--rv-d');
      }, 1100);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

  targets.forEach(el => io.observe(el));
})();

/* 5. Galeri: kartu unggulan (bento) di desktop + indikator titik untuk carousel di HP */
(function () {
  const galEl = $('#gal');
  if (!galEl) return;

  const dots = document.createElement('div');
  dots.className = 'gal-dots';
  dots.id = 'gal-dots';
  dots.setAttribute('aria-hidden', 'true');
  galEl.after(dots);

  const visibleItems = () => [...galEl.querySelectorAll('.item:not([hidden])')];

  function syncDots() {
    const list = visibleItems();
    if (!list.length || !dots.children.length) return;
    const gRect = galEl.getBoundingClientRect();
    let best = 0;
    if (galEl.scrollLeft + galEl.clientWidth >= galEl.scrollWidth - 2) {
      best = list.length - 1;
    } else {
      let min = Infinity;
      list.forEach((it, i) => {
        const d = Math.abs(it.getBoundingClientRect().left - (gRect.left + 18));
        if (d < min) { min = d; best = i; }
      });
    }
    [...dots.children].forEach((d, i) => d.classList.toggle('on', i === best));
  }

  // 8. Skeleton: kartu menampilkan kilau sampai gambarnya selesai dimuat (gambar di luar layar dimuat belakangan)
  function skeletonize() {
    galEl.querySelectorAll('.thumb-box img').forEach(img => {
      if (img.complete) return;
      const box = img.parentElement;
      box.classList.add('skel');
      const done = () => box.classList.remove('skel');
      img.addEventListener('load', done, { once: true });
      img.addEventListener('error', done, { once: true });
    });
  }

  function layoutGallery() {
    skeletonize();
    const list = visibleItems();
    galEl.querySelectorAll('.item.feat').forEach(x => x.classList.remove('feat'));
    galEl.classList.toggle('two', list.length === 2);
    // 1, 4, 7... kartu: kartu pertama jadi unggulan agar baris di bawahnya terisi 3 kolom penuh
    if (list.length % 3 === 1) list[0].classList.add('feat');

    dots.replaceChildren();
    if (list.length > 1) list.forEach(() => dots.append(document.createElement('i')));
    galEl.scrollLeft = 0;
    syncDots();
  }

  let ticking = false;
  galEl.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(() => { syncDots(); ticking = false; });
    }
  }, { passive: true });
  window.addEventListener('resize', syncDots);

  // Susun ulang setelah galeri dirender (ganti bahasa) dan setelah filter berubah
  const baseRenderGallery = renderGallery;
  renderGallery = function () {
    baseRenderGallery();
    layoutGallery();
  };
  $('#filters').addEventListener('click', layoutGallery);
})();


/* 9. Cincin progres scroll pada tombol kembali ke atas */
(function () {
  const top = $('#top');
  const fg = top && top.querySelector('.rg-fg');
  if (!fg) return;
  let ticking = false;
  function update() {
    const max = document.documentElement.scrollHeight - innerHeight;
    const ratio = max > 0 ? Math.min(Math.max(scrollY / max, 0), 1) : 0;
    fg.style.strokeDashoffset = String(100 - ratio * 100);
    ticking = false;
  }
  addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  addEventListener('resize', update);
  update();
})();

/* Perbarui tautan WhatsApp saat bahasa berganti */
const baseApplyLanguage = applyLanguage;
applyLanguage = function (lang) {
  baseApplyLanguage(lang);
  const wa = $('#wa-fab');
  if (wa) wa.dispatchEvent(new Event('focus'));
};

/* Inisialisasi Bahasa Awal */
applyLanguage(currentLang);

/* =========================================================
   TAB "TENTANG SAYA" (aktif di HP; di tablet/desktop semua panel tampil)
   ========================================================= */
(function () {
  const tabs = $$('#about-tabs [role="tab"]');
  if (!tabs.length) return;
  function select(tab, focus) {
    tabs.forEach(t => {
      const on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls'));
      if (panel) panel.classList.toggle('on', on);
    });
    if (focus) tab.focus();
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab, false));
    tab.addEventListener('keydown', e => {
      let next = null;
      if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
      else if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
      else if (e.key === 'Home') next = tabs[0];
      else if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); select(next, true); }
    });
  });
})();

/* =========================================================
   PANEL PROYEK DI HP: tarik pegangan ke bawah untuk menutup
   ========================================================= */
(function () {
  const grip = $('#sheet-grip');
  const card = $('#lb-card');
  if (!grip || !card) return;
  let y0 = null, dy = 0;
  grip.addEventListener('touchstart', e => {
    y0 = e.touches[0].clientY; dy = 0;
    card.style.transition = 'none';
  }, { passive: true });
  grip.addEventListener('touchmove', e => {
    if (y0 === null) return;
    dy = Math.max(0, e.touches[0].clientY - y0);
    card.style.transform = `translateY(${dy}px)`;
  }, { passive: true });
  function end() {
    if (y0 === null) return;
    y0 = null;
    card.style.transition = '';
    card.style.transform = '';
    if (dy > 110) closeLb();
    dy = 0;
  }
  grip.addEventListener('touchend', end);
  grip.addEventListener('touchcancel', end);
})();
