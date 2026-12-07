// Kumpulan teks untuk fitur ganti bahasa (EN <-> ID)
// Setiap key harus sama persis dengan atribut data-i18n / data-i18n-placeholder di index.html
const translations = {
  en: {
    // Navbar
    nav_home: 'Home',
    nav_about: 'About',
    nav_about_submenu: 'Open About submenu',
    nav_experiences: 'Experiences',
    nav_certifications: 'Certifications',
    nav_skill: 'Skill',
    nav_portofolio: 'Portofolio',
    nav_contact: 'Contact',

    // Hero
    hero_greeting: "Hallo I'm Rijal Pratama",
    hero_role_prefix: "I'm a",
    hero_desc: 'I am a Fullstack Developer. Welcome to my website. Learn more about me and my experience here!',

    // About
    about_title_accent: 'About',
    about_title_rest: 'Me',
    about_desc:
      'Hello, I am Rijal Pratama, a Fullstack Developer with 3 years of experience building modern web applications. I work across frontend and backend development, with skills in HTML, CSS, JavaScript, React.js, Next.js, Laravel, and PHP, as well as Tailwind CSS and Bootstrap 5. I am ready to work in a team and eager to keep learning and growing in web development.',
    about_download_cv: 'Download CV!',

    // Experiences
    experiences_tagline: 'Where I work and what I do there.',
    experiences_title: 'Experience',
    experience_sukarobot_company: 'PT Suka Teknologi Global / Sukarobot Academy',
    experience_sukarobot_period: 'Aug 2026 to Jan 2027',
    experience_sukarobot_location: 'Sukabumi, West Java',
    experience_sukarobot_role: 'IT Staff Intern',
    experience_sukarobot_summary: 'PT Suka Teknologi Global / Sukarobot Academy works in IT and provides training in robotics, programming, and basic IoT.',
    experience_sukarobot_highlight_1: 'Managed the Sukarobot Academy management system, added features, and debugged issues.',
    experience_sukarobot_highlight_2: 'Trained learners in programming and basic IoT.',
    experience_sukarobot_highlight_3: "Designed Sukarobot Academy's internal certification management system.",
    experience_jerbee_company: 'PT Jerbee Indonesia',
    experience_jerbee_period: 'Feb 2026 to Jul 2026',
    experience_jerbee_location: 'Bandung, West Java',
    experience_jerbee_role: 'Fullstack Development Intern',
    experience_jerbee_summary: 'PT Jerbee Indonesia is an IT company working in web development, networking, and open-source technology solutions since 2005.',
    experience_jerbee_highlight_1: 'Designed Nutrifit, a web-based education and consultation system.',
    experience_jerbee_highlight_2: 'Managed data in Excel and supported customer service.',
    experience_bps_company: 'Badan Pusat Statistik (BPS) Kota Sukabumi',
    experience_bps_period: 'Aug 2025 to Sep 2025',
    experience_bps_location: 'Sukabumi, West Java',
    experience_bps_role: 'UI/UX Designer',
    experience_bps_summary: 'Completed a one-month field placement at BPS Sukabumi City from August 14 to September 14, 2025.',
    experience_bps_highlight_1: 'Designed responsive application interfaces that were ready for implementation.',

    // Certifications
    certifications_tagline: 'Training and credentials',
    certifications_title: 'Certifications',
    certifications_intro: 'My certificates are available in this Google Drive folder.',
    certifications_link: 'View certificates',

    // Skill
    skill_tagline: '~skills and tools that I have mastered~',
    skill_title_prefix: 'My',
    skill_title_accent: 'Skill',
    skill_desc: 'the tools I use to build a professional website and deliver an interactive experience.',

    // Portofolio
    portofolio_tagline: '~Latest Project~',
    portofolio_title_prefix: 'My',
    portofolio_title_accent: 'Portofolio',
    filter_all: 'All',
    filter_dinamis: 'Dinamis',
    filter_statis: 'Statis',
    project_dynamic: 'Dynamic',
    project_static: 'Static',
    read_more: 'Read More!',

    title_port: 'Enhancement of the SukaRobot Academy management system',
    title_lms: 'Development of a Multi-Branch LMS Platform',

    proj_lms: 'Handling setup and UI component additions—including updating documentation and fixing code bugs—to ensure users at every branch receive accurate information.',
    proj_manajemenSub:
      'Added and improved various features for the office management system at my internship site, including payment invoicing, student data management, and trial class registration forms. Built using Laravel 12 and MySQL.',
    proj_moneytracker: 'This application is built using HTML, CSS, and JavaScript. Manage your money, from expenses to income.',
    proj_veggiezz: 'TA dedicated vegetable e-commerce platform that lets consumers buy fresh produce online, built with React, Tailwind CSS, Node/Express, and MySQL.',
    proj_nutrifit: 'A health platform offering education and online consultation, built with Next.js, Supabase, and Tailwind CSS.',
    proj_flood: 'An interactive map showing flood-prone areas and vulnerability levels across sub-districts in Sukabumi Regency, built with HTML, CSS, JavaScript, OpenStreetMap, and Leaflet.js.',
    proj_todo: 'A simple to-do list app for recording and managing daily tasks, built with HTML, CSS, and JavaScript.',
    proj_emply: 'An employee data management system that helps companies manage data centrally, built with native PHP, Tailwind CSS, and MySQL.',
    proj_kalkulator: 'This application is built using HTML, CSS, JavaScript, and a little local storage implementation.',
    proj_cloning: 'This application was built using HTML and CSS, created solely for layout practice purposes.',
    proj_portofolioreact: 'This portfolio is built using React JS and TailwindCSS using the vite package. Suitable for formal portfolios.',
    proj_kopi: 'This application was built using React Js & TailwindCSS, equipped with payment features.',
    proj_studyFlow: 'This app helps students focus better on their studies without distractions for a set period of time.',
    proj_lemburRasa:
      'A food catalog website created for a client to market products online and help customers browse the selection and contact the seller. Built with HTML, CSS, JavaScript, and Tailwind CSS.',

    // Contact
    contact_title_accent: 'Contact',
    contact_title_rest: 'Me',
    contact_subtitle: 'Contact Me',
    contact_heading: 'Get In Touch',
    form_name_label: 'Name :',
    form_name_placeholder: 'Your Name...',
    form_email_label: 'Email :',
    form_subject_label: 'Subject :',
    form_subject_placeholder: 'Title...',
    form_message_label: 'Message :',
    form_message_placeholder: 'Your Message..',
    form_send: 'Send Message',
    contact_intro: 'I value communication and am committed to providing excellent service. Please feel free to contact me using the information provided below, and I will be happy to assist you.',
    contact_phone_label: 'Phone Number',
    contact_email_label: 'Email Address',
    contact_whatsapp_label: 'Whatsapp',
    contact_location_label: 'My Locations',

    // Footer
    footer_text: '© 2024 Rijal Pratama. All rights reserved.',
  },

  id: {
    // Navbar
    nav_home: 'Beranda',
    nav_about: 'Tentang',
    nav_about_submenu: 'Buka submenu Tentang',
    nav_experiences: 'Pengalaman',
    nav_certifications: 'Sertifikasi',
    nav_skill: 'Keahlian',
    nav_portofolio: 'Portofolio',
    nav_contact: 'Kontak',

    // Hero
    hero_greeting: 'Halo, saya Rijal Pratama',
    hero_role_prefix: 'Saya seorang',
    hero_desc: 'Saya seorang Fullstack Developer. Selamat datang di website saya. Kenali saya dan pengalaman saya lebih lanjut di sini!',

    // About
    about_title_accent: 'Tentang',
    about_title_rest: 'Saya',
    about_desc:
      'Halo, saya Rijal Pratama, seorang Fullstack Developer dengan pengalaman 3 tahun dalam membangun aplikasi web modern. Saya mengerjakan pengembangan frontend dan backend, dengan keahlian HTML, CSS, JavaScript, React.js, Next.js, Laravel, dan PHP, serta Tailwind CSS dan Bootstrap 5. Saya siap bekerja dalam tim dan terus belajar serta berkembang di bidang pengembangan web.',
    about_download_cv: 'Unduh CV!',

    // Experiences
    experiences_tagline: 'Tempat saya bekerja dan hal yang saya kerjakan.',
    experiences_title: 'Pengalaman Kerja',
    experience_sukarobot_company: 'PT Suka Teknologi Global / Sukarobot Academy',
    experience_sukarobot_period: 'Agustus 2026 sampai Januari 2027',
    experience_sukarobot_location: 'Sukabumi, Jawa Barat',
    experience_sukarobot_role: 'Magang Staf IT',
    experience_sukarobot_summary: 'PT Suka Teknologi Global / Sukarobot Academy bergerak di bidang IT serta pelatihan robotik, pemrograman, dan basic IoT.',
    experience_sukarobot_highlight_1: 'Mengelola sistem manajemen Sukarobot Academy, menambah fitur, dan melakukan debugging.',
    experience_sukarobot_highlight_2: 'Menjadi trainer pemrograman dan basic IoT.',
    experience_sukarobot_highlight_3: 'Merancang sistem manajemen sertifikasi internal Sukarobot Academy.',
    experience_jerbee_company: 'PT Jerbee Indonesia',
    experience_jerbee_period: 'Februari 2026 sampai Juli 2026',
    experience_jerbee_location: 'Bandung, Jawa Barat',
    experience_jerbee_role: 'Magang Pengembangan Fullstack',
    experience_jerbee_summary: 'PT Jerbee Indonesia adalah perusahaan IT yang bergerak di bidang pengembangan web, jaringan, dan solusi teknologi berbasis open source sejak 2005.',
    experience_jerbee_highlight_1: 'Merancang Nutrifit, sistem edukasi dan konsultasi berbasis web.',
    experience_jerbee_highlight_2: 'Mengelola data menggunakan Excel dan mendukung layanan pelanggan.',
    experience_bps_company: 'Badan Pusat Statistik (BPS) Kota Sukabumi',
    experience_bps_period: 'Agustus 2025 sampai September 2025',
    experience_bps_location: 'Sukabumi, Jawa Barat',
    experience_bps_role: 'Desainer UI/UX',
    experience_bps_summary: 'Saya menjalani Praktik Kerja Lapangan di BPS Kota Sukabumi selama satu bulan, dari 14 Agustus hingga 14 September 2025.',
    experience_bps_highlight_1: 'Merancang desain aplikasi yang responsif, mudah diterapkan, dan siap dilanjutkan ke tahap implementasi.',

    // Certifications
    certifications_tagline: 'Pelatihan dan sertifikasi',
    certifications_title: 'Sertifikasi',
    certifications_intro: 'Sertifikat saya tersedia di folder Google Drive ini.',
    certifications_link: 'Lihat sertifikat',

    // Skill
    skill_tagline: '~keahlian dan tools yang telah saya kuasai~',
    skill_title_prefix: 'Keahlian',
    skill_title_accent: 'Saya',
    skill_desc: 'tools yang saya gunakan untuk membangun website profesional dan memberikan pengalaman yang interaktif.',

    // Portofolio
    portofolio_tagline: '~Proyek Terbaru~',
    portofolio_title_prefix: 'Portofolio',
    portofolio_title_accent: 'Saya',
    filter_all: 'Semua',
    filter_dinamis: 'Dinamis',
    filter_statis: 'Statis',
    project_dynamic: 'Dinamis',
    project_static: 'Statis',
    read_more: 'Selengkapnya!',

    // judul portofolio
    title_port: 'Peningkatan Sistem Manajemen Sukarobot Academy.',
    title_lms: 'Pengembangan Platform LMS Multi-Cabang',

    proj_lms: 'Melakukan setUp & penambahan komponen UI seperti melengkapi dokumentasi dan code yang bug, supaya user dari setiap cabang memperoleh informasi yang pas.',
    proj_manajemenSub: 'Menambahkan dan memperbaiki berbagai fitur pada sistem manajemen kantor tempat saya magang, mencakup invoice pembayaran, manajemen data siswa, dan form pendaftaran trial kelas. Dibangun dengan Laravel 12 dan MySQL.',
    proj_moneytracker: 'Aplikasi pencatat keuangan yang membantu pengguna memantau pengeluaran dan pemasukan harian dalam satu dashboard, dibangun dengan HTML, CSS, dan JavaScript',
    proj_veggiezz: 'Platform e-commerce khusus sayuran yang membantu konsumen membeli sayur segar secara online, dibangun dengan React, Tailwind CSS, Node/Express, dan MySQL.',
    proj_nutrifit: 'Platform kesehatan berbasis edukasi dan konsultasi online, dibangun dengan Next.js, Supabase, dan Tailwind CSS.',
    proj_flood: 'Peta interaktif yang menampilkan daerah rawan banjir dan tingkat kerentanannya di tiap kecamatan Kabupaten Sukabumi, dibangun dengan HTML, CSS, JavaScript, OpenStreetMap, dan Leaflet.js.',
    proj_todo: 'Aplikasi to-do list sederhana untuk mencatat dan mengelola tugas harian, dibangun dengan HTML, CSS, dan JavaScript.',
    proj_emply: 'Sistem pengolahan data karyawan yang membantu perusahaan mengelola data secara terpusat, dibangun dengan PHP native, Tailwind CSS, dan MySQL.',
    proj_kalkulator: 'Aplikasi ini dibuat menggunakan HTML, CSS, JavaScript, dan sedikit implementasi local storage.',
    proj_cloning: 'Aplikasi ini dibuat menggunakan HTML dan CSS, dibuat khusus untuk latihan layout.',
    proj_portofolioreact: 'Portofolio ini dibuat menggunakan React JS dan TailwindCSS dengan package vite. Cocok untuk portofolio formal.',
    proj_kopi: 'Aplikasi website e-commerce untuk kopi, ini dibuat menggunakan React Js & TailwindCSS, dilengkapi dengan fitur pembayaran.',
    proj_studyFlow: 'aplikasi ini membantu pelajar untuk lebih fokus belajar tanpa distraksi selama waktu yang di tentukan',
    proj_lemburRasa:
      'Website katalog kuliner Sunda untuk membantu klien memasarkan produknya secara online, sekaligus memudahkan pelanggan melihat pilihan produk dan menghubungi penjual. Dibangun dengan HTML, CSS, JavaScript, dan Tailwind CSS.',

    // Contact
    contact_title_accent: 'Hubungi',
    contact_title_rest: 'Saya',
    contact_subtitle: 'Hubungi Saya',
    contact_heading: 'Mari Terhubung',
    form_name_label: 'Nama :',
    form_name_placeholder: 'Nama Anda...',
    form_email_label: 'Email :',
    form_subject_label: 'Subjek :',
    form_subject_placeholder: 'Judul...',
    form_message_label: 'Pesan :',
    form_message_placeholder: 'Pesan Anda..',
    form_send: 'Kirim Pesan',
    contact_intro: 'Saya menghargai komunikasi dan berkomitmen memberikan pelayanan terbaik. Jangan ragu untuk menghubungi saya menggunakan informasi di bawah ini, saya akan dengan senang hati membantu Anda.',
    contact_phone_label: 'Nomor Telepon',
    contact_email_label: 'Alamat Email',
    contact_whatsapp_label: 'Whatsapp',
    contact_location_label: 'Lokasi Saya',

    // Footer
    footer_text: '© 2024 Rijal Pratama. Seluruh hak cipta dilindungi.',
  },
};
