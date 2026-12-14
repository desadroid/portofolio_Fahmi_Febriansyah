import React, { useEffect, useRef, useState } from 'react';
import { X, Menu, ArrowUpRight, ArrowDown, Copy } from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  DATA                                                               */
/* ------------------------------------------------------------------ */

const EMAIL = 'fahmijha12@gmail.com';

const technologies = ['HTML', 'CSS', 'JavaScript', 'React', 'PHP', 'MySQL', 'MongoDB', 'REST API'];

const projects = [
  {
    title: 'E-Ticketing Konser',
    subtitle: 'Event organizer & pemesanan tiket',
    year: 'Web App',
    role: 'Frontend & backend',
    image: './projects/tiket.png',
    desc: 'Pembeli bisa langsung pesan tiket tanpa harus daftar akun dulu. Setelah bayar, e-ticket ber-QR dikirim otomatis ke WhatsApp dan email. Panitia memantau kuota dan check-in pintu masuk dari satu dashboard.',
    features: [
      'Checkout singkat tanpa registrasi',
      'E-ticket QR otomatis via WhatsApp & email',
      'Kuota VIP / Presale / Regular + scan check-in',
    ],
    tags: ['React', 'Vite', 'REST API', 'WhatsApp Gateway', 'QR Code'],
    links: [
      { label: 'Portal tiket', url: 'https://tiket.desadroid.shop/' },
      { label: 'Dashboard admin', url: 'https://konser.desadroid.shop/' },
    ],
  },
  {
    title: 'PT. Warna Logistic',
    subtitle: 'Company profile & jasa kargo',
    year: 'Corporate',
    role: 'Development & SEO',
    image: './projects/warnalogistic.png',
    desc: 'Website resmi perusahaan ekspedisi darat, laut, dan udara. Saya merancang alur supaya calon pelanggan cepat menemukan armada yang cocok dan langsung bisa menghitung perkiraan ongkos.',
    features: [
      'Kalkulator estimasi ongkos kirim',
      'Katalog armada: Blindvan, CDD, Fuso, Wingbox',
      'Local SEO + Schema JSON-LD',
    ],
    tags: ['PHP', 'CSS', 'Local SEO', 'JSON-LD'],
    links: [{ label: 'Lihat website', url: 'https://project.desadroid.shop/warnalogistic/' }],
  },
  {
    title: 'Intime Furniture',
    subtitle: 'Katalog digital interior custom',
    year: 'Katalog',
    role: 'UI/UX & frontend',
    image: './projects/intime.jpg',
    desc: 'Katalog untuk pengrajin furniture custom. Fokusnya menampilkan hasil kerja (kitchen set, lemari, backdrop TV) dengan foto besar, lalu mengarahkan pengunjung ke WhatsApp untuk minta RAB.',
    features: [
      'Galeri portofolio produk',
      'Info material: multiplek, HPL, solid wood, duco',
      'Tombol konsultasi langsung ke WhatsApp',
    ],
    tags: ['Frontend', 'UI/UX', 'Responsive'],
    links: [{ label: 'Tanya detailnya', url: '#kontak' }],
  },
  {
    title: 'Sistem Bengkel DPM',
    subtitle: 'Manajemen bengkel mobil, Ciangsana',
    year: 'Sistem Informasi',
    role: 'Analisis sistem & full-stack',
    image: './projects/bengkel.jpg',
    desc: 'Dibuat dari pengalaman langsung jadi admin di bengkel. Riwayat servis, stok sparepart, dan nota yang tadinya ditulis tangan sekarang tercatat rapi di satu aplikasi.',
    features: [
      'Riwayat servis per kendaraan',
      'Kartu stok sparepart masuk/keluar',
      'Nota & invoice otomatis',
    ],
    tags: ['PHP', 'MySQL', 'Invoice', 'Inventory'],
    links: [{ label: 'Lihat pengalaman terkait', url: '#pengalaman' }],
  },
];

const experiences = [
  {
    title: 'Owner & Web Developer',
    organization: 'Desadroid IT Consultant',
    date: '2023 — 2025',
    desc: 'Membantu UMKM dan bisnis kecil punya website dan sistem sendiri, dari ngobrol kebutuhan sampai online.',
    tasks: [
      'Menerjemahkan kebutuhan klien jadi rancangan aplikasi',
      'Mengerjakan frontend, backend, database, sampai deploy',
      'Maintenance dan dukungan teknis setelah rilis',
    ],
  },
  {
    title: 'Admin',
    organization: 'Bengkel DPM Ciangsana, Bogor',
    date: '2024',
    desc: 'Mengurus administrasi servis, dokumen kendaraan, dan stok sparepart. Dari sini ide sistem bengkel muncul.',
  },
  {
    title: 'Mitra Driver',
    organization: 'ShopeeFood Indonesia',
    date: '2022 — 2025',
    desc: 'Mengantar pesanan pelanggan tepat waktu, berkoordinasi dengan merchant dan pelanggan, serta menjaga rating layanan.',
  },
];

const educations = [
  {
    degree: 'S1 Teknik Informatika',
    institution: 'Universitas Indraprasta PGRI',
    year: '2026',
    note: 'Rekayasa perangkat lunak, struktur data, OOP, basis data relasional.',
  },
  {
    degree: 'SMK Rekayasa Perangkat Lunak',
    institution: 'SMK Bina Mandiri Multimedia Cileungsi',
    year: '2020 — 2023',
    note: 'Pertama kali kenal HTML, CSS, PHP, dan MySQL di sini.',
  },
];

const skillGroups = [
  { title: 'Bikin web', items: ['HTML', 'CSS', 'JavaScript', 'React', 'PHP', 'MySQL', 'MongoDB', 'REST API'] },
  { title: 'Tampilan', items: ['UI/UX dasar', 'Layout responsif', 'Katalog & landing page'] },
  { title: 'Operasional', items: ['Administrasi', 'Dokumen servis', 'Stok sparepart'] },
  { title: 'Cara kerja', items: ['Critical thinking', 'Public speaking', 'Komunikatif', 'Pekerja keras'] },
];

const certificates = [
  { title: 'Introduction to Artificial Intelligence', issuer: 'IBM SkillsBuild', date: 'Juni 2026', image: './certificates/Introduction to Artificial Intelligence.PNG' },
  { title: 'AI Ethics', issuer: 'IBM SkillsBuild', date: 'Juni 2026', image: './certificates/AI Ethics.PNG' },
  { title: 'Introduction to Generative AI', issuer: 'IBM SkillsBuild', date: 'Juni 2026', image: './certificates/Introduction to Generative AI.PNG' },
  { title: 'Intro to Software Engineering', issuer: 'RevoU', date: 'Sep 2026', image: './certificates/Coding Camp RevoU.png' },
  { title: 'Juara 3 Web Developer Framework', issuer: 'SMK Bina Mandiri Multimedia', date: 'Classmeeting', image: null },
];

const endpoints = [
  { path: '/api/profile', desc: 'Biodata, pendidikan, kontak' },
  { path: '/api/experience', desc: 'Riwayat kerja & tanggung jawab' },
  { path: '/api/skills', desc: 'Keahlian teknis & soft skill' },
  { path: '/api/certificates', desc: 'Sertifikat & penghargaan' },
];

/* ------------------------------------------------------------------ */
/*  SMALL PIECES                                                       */
/* ------------------------------------------------------------------ */

function SplitWord({ text, delay = 0 }) {
  return (
    <span className="split" aria-label={text}>
      {text.split('').map((ch, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="split-char"
          style={{ animationDelay: `${delay + i * 0.045}s` }}
        >
          {ch}
        </span>
      ))}
    </span>
  );
}

function Scribble() {
  return (
    <svg className="scribble" viewBox="0 0 220 80" preserveAspectRatio="none" aria-hidden="true">
      <path d="M12 46 C 18 14, 120 6, 196 22 C 222 30, 214 62, 160 70 C 104 78, 30 72, 14 52 C 6 40, 30 26, 70 20" />
    </svg>
  );
}

function Underline() {
  return (
    <svg className="squiggle" viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true">
      <path d="M2 8 Q 14 2, 26 8 T 50 8 T 74 8 T 98 8 T 122 8 T 146 8 T 170 8 T 198 8" />
    </svg>
  );
}

function RoundBadge() {
  const text = 'TERSEDIA UNTUK PROYEK BARU • WEB DEVELOPER • ';
  return (
    <div className="round-badge" aria-hidden="true">
      <svg viewBox="0 0 120 120">
        <defs>
          <path id="circlePath" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
        </defs>
        <text>
          <textPath href="#circlePath">{text}</textPath>
        </text>
      </svg>
      <span className="round-badge-core">
        <ArrowDown size={20} strokeWidth={2.4} />
      </span>
    </div>
  );
}

function SectionHead({ index, label, title, children }) {
  return (
    <div className="section-head" data-reveal>
      <div className="section-meta">
        <span className="section-index">{index}</span>
        <span className="section-label">{label}</span>
      </div>
      <h2 className="section-title">{title}</h2>
      {children && <p className="section-intro">{children}</p>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  APP                                                                */
/* ------------------------------------------------------------------ */

export default function App() {
  const [activeCert, setActiveCert] = useState(null);
  const [toast, setToast] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [clock, setClock] = useState('');

  const cursorRef = useRef(null);
  const cursorLabelRef = useRef(null);
  const progressRef = useRef(null);
  const heroArtRef = useRef(null);

  /* Jam lokal Bogor -------------------------------------------------- */
  useEffect(() => {
    const tick = () =>
      setClock(
        new Intl.DateTimeFormat('id-ID', {
          hour: '2-digit',
          minute: '2-digit',
          timeZone: 'Asia/Jakarta',
        }).format(new Date())
      );
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  /* Scroll: progress bar + navbar state ------------------------------ */
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${p})`;
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Reveal saat elemen masuk viewport -------------------------------- */
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  /* Kursor custom + parallax foto hero (desktop saja) ---------------- */
  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || calm) return;

    document.body.classList.add('has-cursor');
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let cx = x;
    let cy = y;
    let raf;

    const move = (e) => {
      x = e.clientX;
      y = e.clientY;

      const target = e.target.closest('[data-cursor]');
      const cursor = cursorRef.current;
      if (cursor) {
        if (target) {
          cursor.classList.add('is-big');
          if (cursorLabelRef.current) cursorLabelRef.current.textContent = target.dataset.cursor;
        } else {
          cursor.classList.remove('is-big');
        }
        cursor.classList.toggle('is-link', !target && !!e.target.closest('a, button, summary, input, textarea'));
      }

      const art = heroArtRef.current;
      if (art) {
        const r = art.getBoundingClientRect();
        if (r.bottom > 0) {
          const dx = (x - (r.left + r.width / 2)) / window.innerWidth;
          const dy = (y - (r.top + r.height / 2)) / window.innerHeight;
          art.style.setProperty('--mx', dx.toFixed(3));
          art.style.setProperty('--my', dy.toFixed(3));
        }
      }
    };

    const loop = () => {
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', move);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('mousemove', move);
      cancelAnimationFrame(raf);
      document.body.classList.remove('has-cursor');
    };
  }, []);

  /* Tutup modal dengan Esc ------------------------------------------ */
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setActiveCert(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      showToast('Email tersalin. Ditunggu kabarnya!');
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const submitContact = (event) => {
    event.preventDefault();
    const f = new FormData(event.currentTarget);
    const subject = `Halo Fahmi, dari ${f.get('name')}`;
    const body = [`Nama: ${f.get('name')}`, `Email: ${f.get('email')}`, '', f.get('message')].join('\n');
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const closeMenu = () => setMenuOpen(false);

  const navItems = [
    ['#karya', 'Karya'],
    ['#pengalaman', 'Pengalaman'],
    ['#tentang', 'Tentang'],
    ['#kontak', 'Kontak'],
  ];

  return (
    <div className={`site ${menuOpen ? 'menu-open' : ''}`}>
      <div className="grain" aria-hidden="true" />
      <div className="progress" ref={progressRef} aria-hidden="true" />

      <div className="cursor" ref={cursorRef} aria-hidden="true">
        <span className="cursor-label" ref={cursorLabelRef} />
      </div>

      {/* ================= NAV ================= */}
      <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="wrap nav-inner">
          <a href="#top" className="logo" onClick={closeMenu}>
            fahmi<span>.</span>
          </a>

          <nav className={`nav-links ${menuOpen ? 'is-open' : ''}`} aria-label="Navigasi utama">
            {navItems.map(([href, label], i) => (
              <a key={href} href={href} onClick={closeMenu} style={{ '--i': i }}>
                <span className="nav-num">0{i + 1}</span>
                {label}
              </a>
            ))}
            <a href="cv.html" target="_blank" rel="noreferrer" className="nav-cv-mobile" onClick={closeMenu}>
              Lihat CV <ArrowUpRight size={18} />
            </a>
          </nav>

          <div className="nav-right">
            <span className="nav-clock" title="Waktu lokal saya">
              <i className="dot" /> Bogor {clock}
            </span>
            <a href="cv.html" target="_blank" rel="noreferrer" className="pill pill-dark nav-cv">
              CV <ArrowUpRight size={15} />
            </a>
            <button
              className="burger"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* ================= HERO ================= */}
        <section className="hero wrap">
          <div className="hero-topline">
            <span>Portofolio / 2026</span>
            <span className="hero-status">
              <i className="dot" /> Terbuka untuk kerja &amp; freelance
            </span>
          </div>

          <div className="hero-grid">
            <div className="hero-copy">
              <p className="hero-hello">
                Halo, saya<span className="wave" aria-hidden="true">✌</span>
              </p>
              <h1 className="hero-name">
                <SplitWord text="Fahmi" delay={0.15} />
                <span className="hero-name-row">
                  <SplitWord text="Febriansyah" delay={0.4} />
                </span>
              </h1>

              <p className="hero-lead">
                Web developer dari Bogor yang suka bikin website{' '}
                <span className="mark-circle">
                  rapi
                  <Scribble />
                </span>
                , cepat, dan{' '}
                <span className="mark-under">
                  enak dipakai
                  <Underline />
                </span>
                . Dari desain sampai database, saya kerjakan sendiri.
              </p>

              <div className="hero-actions">
                <a href="#karya" className="btn btn-accent">
                  <span>Lihat karya</span>
                  <ArrowDown size={18} />
                </a>
                <a href="#kontak" className="btn btn-ghost">
                  <span>Ajak ngobrol</span>
                </a>
              </div>

              <ul className="hero-facts">
                <li>
                  <b>4</b>
                  <span>proyek di portofolio</span>
                </li>
                <li>
                  <b>S1</b>
                  <span>Teknik Informatika</span>
                </li>
                <li>
                  <b>2023</b>
                  <span>mulai freelance</span>
                </li>
              </ul>
            </div>

            <div className="hero-art" ref={heroArtRef}>
              <div className="blob blob-a" aria-hidden="true" />
              <div className="blob blob-b" aria-hidden="true" />

              <figure className="photo-card">
                <span className="tape tape-l" aria-hidden="true" />
                <span className="tape tape-r" aria-hidden="true" />
                <div className="photo-frame">
                  <img
                    src="./foto_profil.jpg"
                    alt="Foto Fahmi Febriansyah memakai jas almamater Universitas Indraprasta PGRI"
                    width="768"
                    height="1024"
                  />
                </div>
                <figcaption>
                  <span>Fahmi F.</span>
                  <span>web dev — Bogor</span>
                </figcaption>
              </figure>

              <span className="sticker sticker-code" aria-hidden="true">&lt;/&gt;</span>
              <span className="sticker sticker-note" aria-hidden="true">
                lulusan
                <br />
                Unindra '26
              </span>
              <span className="sticker sticker-star" aria-hidden="true">
                <svg viewBox="0 0 100 100">
                  <path d="M50 0 L58 38 L100 50 L58 62 L50 100 L42 62 L0 50 L42 38 Z" />
                </svg>
              </span>

              <a href="#karya" className="round-badge-link" aria-label="Gulir ke karya">
                <RoundBadge />
              </a>
            </div>
          </div>
        </section>

        {/* ================= MARQUEE ================= */}
        <section className="marquee" aria-label="Teknologi yang saya pakai">
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <div className="marquee-group" key={copy} aria-hidden={copy === 1}>
                {technologies.map((t) => (
                  <span key={t} className="marquee-item">
                    {t}
                    <svg viewBox="0 0 100 100" className="marquee-star">
                      <path d="M50 0 L58 38 L100 50 L58 62 L50 100 L42 62 L0 50 L42 38 Z" />
                    </svg>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* ================= KARYA ================= */}
        <section id="karya" className="section wrap">
          <SectionHead index="01" label="Karya pilihan" title={<>Beberapa hal yang <em>sudah</em> saya bangun</>}>
            Proyek nyata untuk klien dan tempat kerja saya. Klik untuk lihat versi live-nya.
          </SectionHead>

          <div className="projects">
            {projects.map((p, i) => (
              <article className={`project ${i % 2 ? 'is-flip' : ''}`} key={p.title} data-reveal>
                <a
                  href={p.links[0].url}
                  target={p.links[0].url.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="project-media"
                  data-cursor={p.links[0].url.startsWith('http') ? 'Buka ↗' : 'Lihat'}
                  aria-label={`${p.links[0].label} — ${p.title}`}
                >
                  <span className="project-no">{String(i + 1).padStart(2, '0')}</span>
                  <img src={p.image} alt={`Tampilan ${p.title}`} loading="lazy" />
                </a>

                <div className="project-body">
                  <div className="project-meta">
                    <span>{p.year}</span>
                    <span>{p.role}</span>
                  </div>
                  <h3 className="project-title">{p.title}</h3>
                  <p className="project-sub">{p.subtitle}</p>
                  <p className="project-desc">{p.desc}</p>

                  <ul className="project-feats">
                    {p.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>

                  <div className="tags">
                    {p.tags.map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="project-links">
                    {p.links.map((l) => (
                      <a
                        key={l.label}
                        href={l.url}
                        target={l.url.startsWith('http') ? '_blank' : undefined}
                        rel="noreferrer"
                        className="link-arrow"
                      >
                        {l.label}
                        <ArrowUpRight size={16} />
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ================= PENGALAMAN ================= */}
        <section id="pengalaman" className="section section-dark">
          <div className="wrap">
            <SectionHead index="02" label="Pengalaman" title={<>Jalan yang <em>sudah</em> dilewati</>} />

            <ol className="exp-list">
              {experiences.map((e) => (
                <li className="exp" key={e.title} data-reveal>
                  <span className="exp-date">{e.date}</span>
                  <div className="exp-main">
                    <h3>{e.title}</h3>
                    <span className="exp-org">{e.organization}</span>
                  </div>
                  <div className="exp-detail">
                    <p>{e.desc}</p>
                    {e.tasks && (
                      <ul>
                        {e.tasks.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ================= TENTANG ================= */}
        <section id="tentang" className="section wrap">
          <SectionHead index="03" label="Tentang" title={<>Sekolah, keahlian, &amp; <em>kertas-kertas</em></>} />

          <div className="about-grid">
            <div className="edu-col" data-reveal>
              <h3 className="col-title">Pendidikan</h3>
              {educations.map((ed, i) => (
                <div className={`ticket ${i === 0 ? 'ticket-accent' : ''}`} key={ed.degree}>
                  <div className="ticket-main">
                    <span className="ticket-inst">{ed.institution}</span>
                    <h4>{ed.degree}</h4>
                    <p>{ed.note}</p>
                  </div>
                  <div className="ticket-stub">
                    <span>{ed.year}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="skill-col" data-reveal>
              <h3 className="col-title">Keahlian</h3>
              {skillGroups.map((g) => (
                <div className="skill-group" key={g.title}>
                  <span className="skill-group-title">{g.title}</span>
                  <div className="chips">
                    {g.items.map((s, i) => (
                      <span className="chip" key={s} style={{ '--r': `${((i * 37) % 7) - 3}deg` }}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="certs" id="sertifikat" data-reveal>
            <h3 className="col-title">Sertifikat &amp; penghargaan</h3>
            <div className="cert-grid">
              {certificates.map((c, i) => (
                <button
                  type="button"
                  key={c.title}
                  className={`cert ${c.image ? '' : 'is-plain'}`}
                  style={{ '--r': `${i % 2 ? 1.5 : -1.5}deg` }}
                  onClick={() => c.image && setActiveCert(c)}
                  disabled={!c.image}
                  data-cursor={c.image ? 'Lihat' : undefined}
                >
                  <span className="cert-thumb">
                    {c.image ? <img src={c.image} alt="" loading="lazy" /> : <span className="cert-trophy">#3</span>}
                  </span>
                  <span className="cert-info">
                    <b>{c.title}</b>
                    <span>
                      {c.issuer} · {c.date}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="api-box" id="api" data-reveal>
            <div className="api-head">
              <span className="api-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span>portfolio-api — GET</span>
            </div>
            <div className="api-body">
              <p className="api-note">
                Bonus buat sesama developer: data portofolio ini juga tersedia lewat REST API publik.
              </p>
              <ul>
                {endpoints.map((ep) => (
                  <li key={ep.path}>
                    <span className="api-method">GET</span>
                    <code>{ep.path}</code>
                    <span className="api-desc">{ep.desc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ================= KONTAK ================= */}
        <section id="kontak" className="contact">
          <div className="wrap">
            <div className="contact-top" data-reveal>
              <span className="section-label">04 — Kontak</span>
              <h2 className="contact-title">
                Punya ide?
                <br />
                <em>Ayo ngobrol.</em>
              </h2>
              <button className="contact-email" onClick={copyEmail} data-cursor="Salin">
                {EMAIL}
                <Copy size={22} />
              </button>
            </div>

            <div className="contact-grid">
              <div className="contact-links" data-reveal>
                <a href="https://wa.me/6289669709021" target="_blank" rel="noreferrer">
                  <span>WhatsApp</span>
                  <span>0896-6970-9021</span>
                  <ArrowUpRight size={20} />
                </a>
                <a href="https://www.linkedin.com/in/fahmifebriansyah/" target="_blank" rel="noreferrer">
                  <span>LinkedIn</span>
                  <span>fahmifebriansyah</span>
                  <ArrowUpRight size={20} />
                </a>
                <a href="https://github.com/Fahmi-febriansyah" target="_blank" rel="noreferrer">
                  <span>GitHub</span>
                  <span>Fahmi-febriansyah</span>
                  <ArrowUpRight size={20} />
                </a>
                <a href="https://github.com/desadroid?tab=repositories" target="_blank" rel="noreferrer">
                  <span>GitHub Desadroid</span>
                  <span>desadroid</span>
                  <ArrowUpRight size={20} />
                </a>
              </div>

              <form className="contact-form" onSubmit={submitContact} data-reveal>
                <label>
                  <span>Nama kamu</span>
                  <input name="name" type="text" autoComplete="name" maxLength="100" required placeholder="Siapa namanya?" />
                </label>
                <label>
                  <span>Email</span>
                  <input name="email" type="email" autoComplete="email" maxLength="254" required placeholder="nama@email.com" />
                </label>
                <label>
                  <span>Pesan</span>
                  <textarea name="message" rows="4" maxLength="3000" required placeholder="Ceritakan sedikit soal proyeknya…" />
                </label>
                <button type="submit" className="btn btn-accent">
                  <span>Kirim lewat email</span>
                  <ArrowUpRight size={18} />
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <span>© {new Date().getFullYear()} Fahmi Febriansyah</span>
          <span>Dirancang &amp; dikoding sendiri di Bogor.</span>
          <a href="#top" className="link-arrow">
            Kembali ke atas
          </a>
        </div>
      </footer>

      {/* ================= MODAL ================= */}
      {activeCert && (
        <div className="modal" onClick={() => setActiveCert(null)} role="dialog" aria-modal="true" aria-label={activeCert.title}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setActiveCert(null)} aria-label="Tutup">
              <X size={20} />
            </button>
            <img src={activeCert.image} alt={activeCert.title} />
            <div className="modal-info">
              <b>{activeCert.title}</b>
              <span>
                {activeCert.issuer} · {activeCert.date}
              </span>
            </div>
          </div>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
