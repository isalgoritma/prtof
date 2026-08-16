import React, { useState } from 'react';
import './App.css';
import profileImg from './assets/foto-profil.jpg';

export default function App() {
  const [activeFilter, setActiveFilter] = useState('Semua');

  // ==========================================
  // 1. DATA PRIBADI & HERO
  // ==========================================
  const profile = {
    name: "Salsabila",
    role: "Informatics Student | Data Analyst Enthusiast | Community Volunteer",
    shortBio: "Mahasiswa Informatika Universitas Jember yang aktif dalam proyek teknologi, riset data/machine learning, organisasi, dan aksi sosial kerelawanan.",
    location: "Jember, Jawa Timur",
    email: "slsbilaa19@gmail.com",
    phone: "085810924929",
    whatsappLink: "https://wa.me/6285810924929",
    github: "https://github.com/isalgoritma",
    linkedin: "https://linkedin.com/in/slsbilaa"
  };

  // ==========================================
  // 2. DATA ABOUT & STATISTIK
  // ==========================================
  const about = {
    title: "About Me",
    desc: "Mahasiswa Informatika Universitas Jember yang aktif dalam proyek akademik, organisasi, dan kegiatan volunteer. Memiliki kemampuan dalam kolaborasi tim, komunikasi, manajemen waktu, serta pemecahan masalah secara analitis. Terbiasa beradaptasi dengan lingkungan baru dan memiliki semangat belajar tinggi untuk mengembangkan kompetensi teknis maupun profesional.",
    stats: [
      { value: "2024", label: "S1 Informatika UNEJ" },
      { value: "3+", label: "Technical Projects" },
      { value: "7+", label: "Organisasi & Volunteer" },
      { value: "BNSP", label: "Certified Tester" }
    ]
  };

  // ==========================================
  // 3. SKILLS, TOOLS & COMMUNITIES
  // ==========================================
  const skillCategories = [
    {
      title: "Programming & Frameworks",
      desc: "Python, SQL, Flutter (Dart), Firebase, C#",
    },
    {
      title: "Tools & UI/UX Design",
      desc: "Git & GitHub, Figma, Canva, Visual Studio Code",
    },
    {
      title: "Productivity & Analysis",
      desc: "Microsoft Office (Excel, Word, PowerPoint), Google Workspace, Analisis Lab (BNSP)",
    },
    {
      title: "Professional Communities",
      desc: "Google Developer Groups on Campus (Member), Novo Club by ParagonCorp (Member)",
    },
    {
      title: "Leadership & Media",
      desc: "Manajemen Acara & Tim, Publikasi Media Sosial, Desain Grafis, Humas & Sponsorship",
    },
    {
      title: "Social & Field Work",
      desc: "Edukasi & Literasi Sekolah, Volunteer Lingkungan & Aksi Sosial Nyata",
    }
  ];

  // ==========================================
  // 4. DATA PROYEK TEKNIS
  // ==========================================
  const projects = [
    {
      id: "01",
      category: "Mobile",
      title: "CircuFarm Mobile App",
      role: "Mobile Application Developer",
      desc: "Aplikasi pengelolaan limbah rumah tangga menggunakan Flutter dan Firebase dengan fitur autentikasi aman serta pelacakan lokasi berbasis GPS.",
      tags: ["Flutter", "Dart", "Firebase", "GPS Tracking"],
      link: "https://github.com/isalgoritma/pbm-projek.git"
    },
    {
      id: "02",
      category: "Machine Learning",
      title: "Groundwater Quality Clustering",
      role: "Machine Learning Developer",
      desc: "Model pengelompokan kualitas air tanah pertanian menggunakan algoritma K-Means dengan parameter pH, Electrical Conductivity, dan Ground Water Level.",
      tags: ["Python", "K-Means", "Clustering", "Data Analysis"],
      link: "https://colab.research.google.com/drive/13yslsDHwKV8c-G_VRcT4xA-ivaiqm1ou?usp=sharing"
    },
    {
      id: "03",
      category: "Mobile",
      title: "Puskesmas Patient Monitoring System",
      role: "Mobile Developer",
      desc: "Sistem pemantauan kondisi pasien rawat inap dan berobat jalan dengan fitur notifikasi real-time berbasis C#.",
      tags: ["C#", "Mobile", "Real-Time Notification"],
      link: "https://github.com/isalgoritma/PBO_projek_done.git"
    }
  ];

  // ==========================================
  // 5. DATA PENGALAMAN
  // ==========================================
  const experiences = [
    {
      period: "2024 - 2026",
      role: "Fungsionaris Infokom, Koordinator PDD & Bendahara",
      institution: "PAMADIKSI Universitas Jember"
    },
    {
      period: "2025 - 2026",
      role: "Anggota Divisi Humas Kepanitiaan",
      institution: "Himpunan Mahasiswa Informatika (HMIF) UNEJ"
    },
    {
      period: "2025",
      role: "Volunteer Pengajar & Fasilitator",
      institution: "Universitas Jember Mengajar"
    },
    {
      period: "2025",
      role: "Anggota Divisi Sponsorship (PHBS Go Action)",
      institution: "Young On Top (YOT) Jember"
    },
    {
      period: "2026",
      role: "YOT Health Donation",
      institution: "Young On Top Jember"
    },
    {
      period: "2026",
      role: "Graphic Designer",
      institution: "Njoto | Part of Jember Book Party"
    },
    {
      period: "2026",
      role: "Volunteer Aksi Lingkungan",
      institution: "UKM Korps Relawan Kampus UNEJ"
    },
    {
      period: "2023",
      role: "Asisten Laboratorium (PKL)",
      institution: "Pusat Penelitian Kopi dan Kakao Indonesia"
    }
  ];

  // ==========================================
  // 6. RIWAYAT PENDIDIKAN & SERTIFIKASI
  // ==========================================
  const educations = [
    {
      period: "2024 - Sekarang",
      degree: "S1 Informatika",
      institution: "Universitas Jember"
    },
    {
      period: "2021 - 2024",
      degree: "Analisis Pengujian Laboratorium (APL) • Sertifikasi BNSP",
      institution: "SMK Negeri 5 Jember"
    }
  ];

  const filteredProjects = activeFilter === 'Semua'
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <div className="portfolio-body">
      {/* ================= SECTION 1: HERO ================= */}
      <section className="hero-screen">
        <header className="hero-navbar">
          <div className="nav-logo">
            <span className="logo-pill">{profile.name}</span>
          </div>
          <nav className="nav-center-menu">
            <a href="#about">About</a>
            <a href="#services">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact</a>
          </nav>
          <a href="#contact" className="nav-action-btn">Contact Me</a>
        </header>

        <div className="hero-main-layout">
          <div className="hero-left-text">
            <span className="greeting-pill">Welcome to my portfolio</span>
            <h1 className="hero-name-title">
              Hi, I'm <span className="highlight-text">{profile.name}</span>
            </h1>
            <h2 className="hero-role-title">{profile.role}</h2>
            <p className="hero-description-text">{profile.shortBio}</p>
            <div className="hero-btn-group">
              <a href="#projects" className="btn-solid-dark">View My Work ➔</a>
              <a href="#experience" className="btn-outline-dark">Experience & Volunteer</a>
            </div>
          </div>

          <div className="hero-right-visual">
            <div className="portrait-backdrop">
              <div className="portrait-circle">
                <img src={profileImg} alt="Salsabila" className="portrait-photo" />
              </div>
            </div>

            <div className="floating-badge badge-top-left">Data Enthusiast</div>
            <div className="floating-badge badge-top-right">Informatics Student</div>
            <div className="floating-badge badge-mid-left">Community Volunteer</div>
            <div className="floating-badge badge-mid-right">Continuous Learner</div>
          </div>
        </div>

        <div className="tech-ribbon-strip">
          <span>Flutter (Dart)</span>
          <span className="divider">•</span>
          <span>Python</span>
          <span className="divider">•</span>
          <span>SQL</span>
          <span className="divider">•</span>
          <span>Firebase</span>
          <span className="divider">•</span>
          <span>Figma</span>
          <span className="divider">•</span>
          <span>Git & GitHub</span>
          <span className="divider">•</span>
          <span>C#</span>
          <span className="divider">•</span>
          <span>Excel</span>
        </div>
      </section>

      {/* ================= SECTION 2: ABOUT ME ================= */}
      <section id="about" className="section-about-cream">
        <div className="section-content-centered">
          <h2 className="section-main-heading">{about.title}</h2>
          <p className="about-narrative-paragraph">{about.desc}</p>

          <div className="stats-row-cards">
            {about.stats.map((s, idx) => (
              <div key={idx} className="stat-square-box">
                <span className="stat-big-number">{s.value}</span>
                <span className="stat-small-label">{s.label}</span>
              </div>
            ))}
          </div>

          <div className="about-bottom-cta">
            <a href="#projects" className="btn-solid-dark">Explore Projects</a>
          </div>
        </div>
      </section>

      {/* ================= SECTION 3: SERVICES & SKILLS ================= */}
      <section id="services" className="section-services-dark">
        <div className="section-inner-wide">
          <h2 className="section-dark-heading">Skills & Communities</h2>
          <p className="section-dark-sub">Kompetensi teknis, desain, pengolahan data, dan komunitas profesional.</p>

          <div className="services-card-grid">
            {skillCategories.map((item, idx) => (
              <div key={idx} className="service-bubble-card">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SECTION 4: PROJECTS SHOWCASE ================= */}
      <section id="projects" className="section-projects-cream">
        <div className="section-inner-wide">
          <h2 className="section-main-heading">Featured Technical Projects</h2>
          
          <div className="filter-pill-container">
            {['Semua', 'Mobile', 'Machine Learning'].map((cat, idx) => (
              <button
                key={idx}
                className={`filter-btn-pill ${activeFilter === cat ? 'active' : ''}`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="projects-image-grid">
            {filteredProjects.map((p, idx) => (
              <div key={idx} className="project-display-card">
                <div className="project-preview-mockup">
                  <span className="mockup-watermark">{p.id}</span>
                  <div className="mockup-inner-window">
                    <span className="window-dots">•••</span>
                    <span className="window-category">{p.category}</span>
                  </div>
                </div>
                <div className="project-info-body">
                  <div className="tag-pill-row">
                    {p.tags.map((tag, i) => (
                      <span key={i} className="single-tag-chip">{tag}</span>
                    ))}
                  </div>
                  <h3>{p.title}</h3>
                  <p className="project-subtitle-txt">{p.role}</p>
                  <p className="project-desc-txt">{p.desc}</p>
                  <a 
                    href={p.link} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="project-detail-arrow"
                  >
                    View Project ↗
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SECTION 5: EXPERIENCE & VOLUNTEER ================= */}
      <section id="experience" className="section-journey-cream">
        <div className="section-inner-wide">
          <h2 className="section-main-heading">Organization & Volunteer Experience</h2>
          <div className="journey-card-container">
            {experiences.map((exp, idx) => (
              <div key={idx} className="journey-rect-card">
                <span className="journey-time-tag">{exp.period}</span>
                <h3>{exp.role}</h3>
                <h4 className="journey-place-title">{exp.institution}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SECTION 6: EDUCATION & CERTIFICATION ================= */}
      <section id="education" className="section-about-cream" style={{ backgroundColor: '#ffffff' }}>
        <div className="section-inner-wide">
          <h2 className="section-main-heading" style={{ textAlign: 'center' }}>Education & Certification</h2>
          <div className="journey-card-container">
            {educations.map((edu, idx) => (
              <div key={idx} className="journey-rect-card">
                <span className="journey-time-tag">{edu.period}</span>
                <h3>{edu.degree}</h3>
                <h4 className="journey-place-title">{edu.institution}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SECTION 7: FOOTER & CONTACT (RINGKAS) ================= */}
      <footer id="contact" className="site-compact-footer">
        <div className="footer-top-grid">
          {/* Kolom Profil Singkat */}
          <div className="footer-brand-block">
            <h3 className="footer-name">{profile.name}</h3>
            <p className="footer-bio">Informatics Student • Universitas Jember</p>
            <span className="footer-location">📍 {profile.location}</span>
          </div>

          {/* Kolom Informasi Kontak Langsung */}
          <div className="footer-contact-links">
            <a href={`mailto:${profile.email}`} className="footer-chip">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2"/>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
              </svg>
              <span>{profile.email}</span>
            </a>

            <a href={profile.whatsappLink} target="_blank" rel="noreferrer" className="footer-chip">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="14" height="20" x="5" y="2" rx="2" ry="2"/>
                <path d="M12 18h.01"/>
              </svg>
              <span>{profile.phone} (WhatsApp)</span>
            </a>

            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="footer-chip">
              <span>LinkedIn Profile ↗</span>
            </a>

            <a href={profile.github} target="_blank" rel="noreferrer" className="footer-chip">
              <span>GitHub Repository ↗</span>
            </a>
          </div>
        </div>

        <div className="footer-copyright-strip">
          <p>© {new Date().getFullYear()} {profile.name}. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}