export const translations = {
  en: {
    nav: {
      about: 'About',
      experience: 'Experience',
      projects: 'Projects',
      skills: 'Skills',
      contact: 'Contact',
    },
    hero: {
      eyebrow: 'SOFTWARE DEVELOPER | SOFTWARE ENGINEERING STUDENT',
      titleStart: 'Building software that solves',
      titleAccent: 'real-world problems.',
      description:
        'Fourth-year Software Engineering student building practical web, mobile, and backend applications with a focus on clean architecture and real business workflows.',
      projects: 'Explore projects',
      contact: 'Get in touch',
      location: 'Sakarya, Türkiye · Open to opportunities',
      portraitAlt: 'Temporary profile placeholder for Şule Cengiz',
    },
    about: {
      label: 'ABOUT ME',
      title: 'Practical builder. Focused on real needs.',
      body: 'I am a fourth-year Software Engineering student at Sakarya University with hands-on experience in backend development, RESTful APIs, database-driven applications, mobile development, and geospatial data analysis. I enjoy turning real-world operational problems into structured, maintainable software.',
      note: 'Current focus',
      focus: 'Python · Go · ASP.NET Core · Flutter · PostgreSQL · Big Data · AI-Assisted Workflows',
    },
    skills: {
      label: 'TECHNICAL SKILLS',
      title: 'Tools & technologies',
      categories: [
        { name: 'Programming Languages', items: ['Python', 'Go', 'C#', 'Java', 'C++'] },
        {
          name: 'Backend & APIs',
          items: [
            'Go RESTful APIs',
            'Python Backend',
            'ASP.NET Core',
            'REST API Integration',
            'Auth & Authorization',
          ],
        },
        { name: 'Databases', items: ['PostgreSQL', 'SQLite', 'Supabase'] },
        { name: 'Frontend & Mobile', items: ['Flutter', 'Flet', 'React', 'Bootstrap'] },
        {
          name: 'Data Analysis & Big Data',
          items: ['Pandas', 'Matplotlib', 'GeoJSON', 'Geospatial Analysis', 'Apache Kafka', 'Apache Spark'],
        },
        {
          name: 'Tools & Practices',
          items: ['Git', 'GitHub', 'Docker', 'Clean Architecture', 'Database-driven Apps'],
        },
      ],
    },
    projects: {
      label: 'SELECTED PROJECTS',
      title: 'Real applications & ongoing work.',
      subtitle:
        'Projects built around practical workflows, from business management systems to forum platforms and mobile apps.',
      code: 'GitHub',
      live: 'Live website',
      details: 'Project details',
      gallery: 'Screenshot gallery',
      privateNote: 'Source code and screenshots cannot be shared due to confidentiality.',
      close: 'Close',
      prev: 'Previous',
      next: 'Next',
      items: [
        {
          id: 'goforum',
          title: 'GoForum — Forum Platform',
          type: 'Backend & Web Application',
          description:
            'A forum platform featuring user authentication, post and content management, nested comments, likes, bookmarks, category management, moderation, and an admin panel built with a Go REST API and SQLite/GORM.',
          stack: 'Go · SQLite · GORM · REST API · Bootstrap',
        },
        {
          id: 'bungalow',
          title: 'Bungalow Management System',
          type: 'Desktop & Business Management App',
          description:
            'A multi-tenant business management application featuring bungalow management, reservation conflict validation, availability calendar, price overrides, customer account balances, deposits, partial payments, revenue tracking, occupancy analytics, and reporting.',
          stack: 'Python · Flet · PostgreSQL',
        },
        {
          id: 'uniticari',
          title: 'Uniticari',
          type: 'Mobile Application',
          description:
            'A Flutter mobile application designed for excavation businesses. My contribution focused on developing the current account (cari) screens and related workflows.',
          stack: 'Flutter · Supabase · PostgreSQL · Riverpod · go_router · ScreenUtil · Material 3',
        },
        {
          id: 'technopark',
          title: 'Technopark Management System — Mobile',
          type: 'Internship Project · Sakarya Teknokent A.Ş.',
          description:
            'Contributed to transforming an existing enterprise management system into a Flutter mobile application. Applied Clean Architecture principles and worked on REST API integration, authentication and token refresh mechanisms, and role-based authorization workflows for a system supporting multiple user roles.',
          stack: 'Flutter · REST API · Clean Architecture · Token Auth',
        },
      ],
    },
    experience: {
      label: 'EXPERIENCE & EDUCATION',
      title: 'Where I have been learning',
      educationTitle: 'B.Sc. in Software Engineering',
      educationPlace: 'Sakarya University · Sakarya, Türkiye',
      educationDates: 'October 2022 – Present',
      educationGpa: 'GPA: 3.24 / 4.00',
      educationDescription:
        'Fourth-year undergraduate student focusing on software architecture, backend systems, databases, mobile development, and engineering fundamentals. Professional working proficiency in English.',
      internships: [
        {
          company: 'Sakarya Teknokent A.Ş.',
          role: 'Software Intern',
          dates: 'August 17, 2026 – September 11, 2026',
          location: 'Sakarya, Türkiye',
          description:
            'Contributed to transforming an existing enterprise management system into a Flutter mobile application. Applied Clean Architecture principles and worked on REST API integration, authentication and token refresh mechanisms, and role-based authorization workflows for a system supporting multiple user roles.',
        },
        {
          company: 'Sakarya University — SESAM',
          role: 'Intern',
          dates: 'December 2025 – June 2026',
          location: 'Sakarya, Türkiye',
          description:
            'Performed data analysis using Python, Pandas, and Matplotlib. Analyzed GeoJSON datasets, conducted geospatial data analysis and mapping, prepared analytical reports and technical documentation, and collaborated within an interdisciplinary team.',
        },
        {
          company: 'Sakarya University of Applied Sciences — SAYEM',
          role: 'Software Intern',
          dates: 'August 2025 – September 2025',
          location: 'Sakarya, Türkiye',
          description:
            'Developed RESTful API backend components using Go, worked on debugging and performance improvements, contributed to a blog/forum web application, and gained hands-on experience with backend architecture, content management, and system data flow.',
        },
      ],
    },
    contact: {
      label: 'CONTACT',
      title: 'Have a project or an opportunity in mind?',
      body: 'Feel free to reach out for collaborations, internships, or software development opportunities.',
      email: 'Send an email',
      emailAddress: 'sulecengiz04@gmail.com',
      github: 'GitHub',
      githubUrl: 'https://github.com/sulecengiz',
      linkedin: 'LinkedIn',
      linkedinUrl: 'https://linkedin.com/in/sulecengizz',
    },
    footer: 'Şule Cengiz · Sakarya, Türkiye',
  },
  tr: {
    nav: {
      about: 'Hakkımda',
      experience: 'Deneyim',
      projects: 'Projeler',
      skills: 'Yetenekler',
      contact: 'İletişim',
    },
    hero: {
      eyebrow: 'YAZILIM GELİŞTİRİCİ | YAZILIM MÜHENDİSLİĞİ ÖĞRENCİSİ',
      titleStart: 'Gerçek problemlere çözüm üreten',
      titleAccent: 'yazılımlar geliştiriyorum.',
      description:
        'Temiz mimari ve gerçek iş akışlarına odaklanarak web, mobil ve backend uygulamaları geliştiren 4. sınıf Yazılım Mühendisliği öğrencisiyim.',
      projects: 'Projeleri incele',
      contact: 'İletişime geç',
      location: 'Sakarya, Türkiye · Yeni fırsatlara açık',
      portraitAlt: 'Şule Cengiz için geçici profil yer tutucusu',
    },
    about: {
      label: 'HAKKIMDA',
      title: 'Pratik çözümler. Gerçek ihtiyaçlara odak.',
      body: 'Sakarya Üniversitesi’nde 4. sınıf Yazılım Mühendisliği öğrencisiyim. Backend geliştirme, RESTful API’ler, veritabanı odaklı uygulamalar, mobil uygulama geliştirme ve mekânsal veri analizi alanlarında pratik deneyime sahibim. Gerçek operasyonel problemleri düzenli ve sürdürülebilir yazılımlara dönüştürmeyi seviyorum.',
      note: 'Odaklandığım alanlar',
      focus: 'Python · Go · ASP.NET Core · Flutter · PostgreSQL · Yapay zekâ destekli iş akışları',
    },
    skills: {
      label: 'TEKNİK YETENEKLER',
      title: 'Araçlar ve teknolojiler',
      categories: [
        { name: 'Programlama Dilleri', items: ['Python', 'Go', 'C#', 'Java', 'C++'] },
        {
          name: 'Backend ve API’ler',
          items: [
            'Go RESTful API',
            'Python Backend',
            'ASP.NET Core',
            'REST API Entegrasyonu',
            'Kimlik Doğrulama & Yetkilendirme',
          ],
        },
        { name: 'Veritabanları', items: ['PostgreSQL', 'SQLite', 'Supabase'] },
        { name: 'Frontend ve Mobil', items: ['Flutter', 'Flet', 'React', 'Bootstrap'] },
        {
          name: 'Veri Analizi ve Büyük Veri',
          items: ['Pandas', 'Matplotlib', 'GeoJSON', 'Mekânsal Veri Analizi', 'Apache Kafka', 'Apache Spark'],
        },
        {
          name: 'Araçlar ve Pratikler',
          items: ['Git', 'GitHub', 'Docker', 'Clean Architecture', 'Veritabanı Odaklı Uygulamalar'],
        },
      ],
    },
    projects: {
      label: 'SEÇİLİ PROJELER',
      title: 'Gerçek uygulamalar ve süren çalışmalar.',
      subtitle:
        'İşletme yönetim sistemlerinden forum platformlarına ve mobil uygulamalara kadar gerçek iş akışlarına yönelik projeler.',
      code: 'GitHub',
      live: 'Canlı site',
      details: 'Proje detayları',
      gallery: 'Ekran görüntüsü galerisi',
      privateNote: 'Gizlilik nedeniyle kaynak kodu ve ekran görüntüleri paylaşılamamaktadır.',
      close: 'Kapat',
      prev: 'Önceki',
      next: 'Sonraki',
      items: [
        {
          id: 'goforum',
          title: 'GoForum — Forum Platformu',
          type: 'Backend ve Web Uygulaması',
          description:
            'Go REST API ve SQLite/GORM ile geliştirilmiş; kullanıcı kimlik doğrulama, gönderi ve içerik yönetimi, iç içe yorumlar, beğeni, yer imi, kategori yönetimi, moderasyon ve yönetim paneli içeren bir forum platformu.',
          stack: 'Go · SQLite · GORM · REST API · Bootstrap',
        },
        {
          id: 'bungalow',
          title: 'Bungalow Management System',
          type: 'Masaüstü ve İşletme Yönetim Uygulaması',
          description:
            'Bungalov yönetimi, rezervasyon çakışma kontrolü, müsaitlik takvimi, fiyat güncellemeleri, müşteri cari bakiyeleri, kapora ve kısmi ödemeler, gelir takibi, doluluk istatistikleri ve analitik raporlama sunan çok kiracılı yönetim uygulaması.',
          stack: 'Python · Flet · PostgreSQL',
        },
        {
          id: 'uniticari',
          title: 'Uniticari',
          type: 'Mobil Uygulama',
          description:
            'Hafriyat işletmeleri için tasarlanan bir Flutter mobil uygulaması. Projedeki katkım cari hesap ekranlarının ve ilgili akışların geliştirilmesini kapsıyor.',
          stack: 'Flutter · Supabase · PostgreSQL · Riverpod · go_router · ScreenUtil · Material 3',
        },
        {
          id: 'technopark',
          title: 'Teknokent Yönetim Sistemi — Mobil',
          type: 'Staj Projesi · Sakarya Teknokent A.Ş.',
          description:
            'Mevcut bir kurumsal yönetim sisteminin Flutter mobil uygulamasına dönüştürülmesine katkı sağladım. Clean Architecture prensiplerini uygulayarak REST API entegrasyonu, kimlik doğrulama ve token yenileme mekanizmaları ile birden fazla kullanıcı rolünü destekleyen rol bazlı yetkilendirme akışları üzerinde çalıştım.',
          stack: 'Flutter · REST API · Clean Architecture · Token Auth',
        },
      ],
    },
    experience: {
      label: 'DENEYİM VE EĞİTİM',
      title: 'Öğrenme ve staj sürecim',
      educationTitle: 'Yazılım Mühendisliği (Lisans)',
      educationPlace: 'Sakarya Üniversitesi · Sakarya, Türkiye',
      educationDates: 'Ekim 2022 – Devam ediyor',
      educationGpa: 'GPA: 3.24 / 4.00',
      educationDescription:
        'Yazılım mimarisi, backend sistemleri, veritabanları, mobil geliştirme ve mühendislik temellerine odaklanan 4. sınıf lisans eğitimi. İngilizce: Profesyonel çalışma yetkinliği.',
      internships: [
        {
          company: 'Sakarya Teknokent A.Ş.',
          role: 'Yazılım Stajyeri',
          dates: '17 Ağustos 2026 – 11 Eylül 2026',
          location: 'Sakarya, Türkiye',
          description:
            'Mevcut bir kurumsal yönetim sisteminin Flutter mobil uygulamasına dönüştürülmesine katkı sağladım. Clean Architecture prensiplerini uygulayarak REST API entegrasyonu, kimlik doğrulama ve token yenileme mekanizmaları ile birden fazla kullanıcı rolünü destekleyen rol bazlı yetkilendirme akışları üzerinde çalıştım.',
        },
        {
          company: 'Sakarya Üniversitesi — SESAM',
          role: 'Stajyer',
          dates: 'Aralık 2025 – Haziran 2026',
          location: 'Sakarya, Türkiye',
          description:
            'Python, Pandas ve Matplotlib kullanarak veri analizi gerçekleştirdim. GeoJSON veri setlerini inceleyerek mekânsal veri analizi ve haritalama yaptım, analitik raporlar ve teknik dokümantasyon hazırladım, disiplinler arası bir ekiple çalıştım.',
        },
        {
          company: 'Sakarya Uygulamalı Bilimler Üniversitesi — SAYEM',
          role: 'Yazılım Stajyeri',
          dates: 'Ağustos 2025 – Eylül 2025',
          location: 'Sakarya, Türkiye',
          description:
            'Go kullanarak RESTful API backend bileşenleri geliştirdim, hata ayıklama ve performans iyileştirmeleri üzerinde çalıştım. Bir blog/forum web uygulamasına katkı sağlayarak backend mimarisi, içerik yönetimi ve sistem veri akışı deneyimi kazandım.',
        },
      ],
    },
    contact: {
      label: 'İLETİŞİM',
      title: 'Aklınızda bir proje veya fırsat mı var?',
      body: 'İş birlikleri, stajlar veya yazılım geliştirme fırsatları için benimle iletişime geçebilirsiniz.',
      email: 'E-posta gönder',
      emailAddress: 'sulecengiz04@gmail.com',
      github: 'GitHub',
      githubUrl: 'https://github.com/sulecengiz',
      linkedin: 'LinkedIn',
      linkedinUrl: 'https://linkedin.com/in/sulecengizz',
    },
    footer: 'Şule Cengiz · Sakarya, Türkiye',
  },
}