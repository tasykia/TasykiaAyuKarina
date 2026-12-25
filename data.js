const IMAGES = {
  profile: { src: "images/profil.jpg", position: "center top" },
  gallery: [
    { title: "Juara 1 — Lomba Pembacaan UUD Negara Republik Indonesia Tahun 1945", category: "Penghargaan dan Sertifikat", caption: "Dokumentasi dan sertifikat Juara 1 Lomba Pembacaan UUD 1945 (2025).", src: "images/sertifikat.1.jpg", position: "center center" },
    { title: "Medali Emas — Kompetisi Olimpiade Akademik Nasional (2025)", category: "Penghargaan dan Sertifikat", caption: "Global Genius, Brilliant Academic, Genius Youth, Social Smart, dan Indonesian Student Brilliant.", src: "images/sertifikat.2.jpg", position: "center center" },
    { title: "Juara Terbaik 2 — Lomba Pewara (2024)", category: "Public Speaking", caption: "Pengalaman dan dokumentasi saat mengikuti kompetisi pewara.", src: "images/pewara.1.jpg", position: "center center" },
    { title: "Ketua KOMDIS dan Komandan Pleton Paskibra", category: "Kepemimpinan", caption: "Pengalaman memimpin kedisiplinan dan barisan Paskibra SMP Negeri 1 Buduran.", src: "images/kepemimpinan.1.jpg", position: "center center" },
    { title: "Wakil Ketua KIR dan Desain Grafis KPPI", category: "Organisasi", caption: "Pengalaman dalam kegiatan karya ilmiah remaja serta pengembangan desain grafis.", src: "images/organisasi.1.jpg", position: "center center" },
    { title: "Kompetisi Akademik, KSR, dan Solo Vocal", category: "Kompetisi", caption: "Dokumentasi kegiatan OBI ITS, KSR, MSI XXII SMA Taruna Nusantara, FLS2N, dan SMANISDA CUP.", src: "images/lomba.1.jpg", position: "center center" },
    { title: "SMA Taruna Nusantara dan Rute Panglima Sudirman", category: "Kegiatan Sekolah", caption: "Dokumentasi perjalanan pendidikan dan kegiatan Rute Panglima Sudirman.", src: "images/sekolah.1.jpg", position: "center center" },
    { title: "Perjalanan dan Pengalaman Pribadi", category: "Momen Pribadi", caption: "Setiap pengalaman menjadi bagian dari proses belajar dan pengembangan diri.", src: "images/pribadi.1.jpg", position: "center center" }
  ]
};

const PORTFOLIO_CONFIG = {
  fullName: "Tasykia Ayu Karina",
  email: "tasykiaayukarina@gmail.com",
  instagramHandle: "tasykiabrechtje",
  instagramUrl: "https://instagram.com/tasykiabrechtje",
  instagramDmUrl: "https://ig.me/m/tasykiabrechtje",
  typingRoles: ["Pelajar SMA Taruna Nusantara", "Penggerak Pendidikan", "Pemimpin Muda", "Public Speaker", "Kreator Digital"]
};

const EXPERIENCE_DATA = [
  { role: "Ketua Komisi Disiplin (KOMDIS)", organization: "Organisasi Paskibra SMP Negeri 1 Buduran", period: "2025–2026", description: "Bertanggung jawab dalam bidang kedisiplinan dan ketertiban anggota Paskibra serta membantu menjaga tanggung jawab dan kesiapan organisasi." },
  { role: "Wakil Ketua Karya Ilmiah Remaja (KIR)", organization: "SMP Negeri 1 Buduran", period: "2025–2026", description: "Mendukung kegiatan penelitian, pengembangan ide, dan karya ilmiah serta mendorong anggota untuk terus mengembangkan kemampuan akademik." },
  { role: "Komandan Pleton (Danton) Paskibra", organization: "SMP Negeri 1 Buduran", period: "2023–2026", description: "Memimpin dan mengoordinasikan anggota dalam kegiatan latihan serta pelaksanaan tugas dengan mengutamakan kedisiplinan, kekompakan, dan tanggung jawab." },
  { role: "Pelatih Paskibra", organization: "Tingkat SD/MI", period: "Periode belum dicantumkan", description: "Melatih Paskibra tingkat SD/MI dalam pengembangan kedisiplinan, keterampilan baris-berbaris, dan kekompakan." },
  { role: "Wakil Ketua Desain Grafis", organization: "Komunitas Penggerak Pendidikan Indonesia (KPPI)", period: "2024", description: "Berkontribusi dalam bidang desain grafis dan pengembangan kreativitas visual untuk mendukung kegiatan komunitas." }
];

const EDUCATION_DATA = [
  { school: "SD Negeri Sidomulyo", period: "2017–2023", level: "Sekolah Dasar", note: "Mengawali perjalanan pendidikan dan mengembangkan minat dalam kegiatan akademik serta kepramukaan.", current: false },
  { school: "SMP Negeri 1 Buduran", period: "2023–2026", level: "Sekolah Menengah Pertama", note: "Aktif dalam Paskibra, Karya Ilmiah Remaja (KIR), public speaking, dan berbagai kompetisi akademik maupun nonakademik.", current: false },
  { school: "SMA Taruna Nusantara", period: "2026–Sekarang", level: "Sekolah Menengah Atas", note: "Melanjutkan pendidikan dengan mengembangkan karakter, kedisiplinan, kepemimpinan, dan prestasi.", current: true }
];

const ACHIEVEMENTS_DATA = [
  { title: "Lomba Pembacaan Undang-Undang Dasar Negara Republik Indonesia Tahun 1945", result: "Juara 1", year: "2025", category: "Public Speaking & Seni", medalType: "gold" },
  { title: "Global Genius Competition — Sejarah", result: "Medali Emas", year: "2025", category: "Akademik & Olimpiade", medalType: "gold" },
  { title: "Brilliant Academic Olympiad — IPA", result: "Medali Emas", year: "2025", category: "Akademik & Olimpiade", medalType: "gold" },
  { title: "Genius Youth Competition — IPA", result: "Medali Emas", year: "2025", category: "Akademik & Olimpiade", medalType: "gold" },
  { title: "Social Smart Competition — Sejarah", result: "Medali Emas", year: "2025", category: "Akademik & Olimpiade", medalType: "gold" },
  { title: "Indonesian Student Brilliant Olympiad — Sejarah", result: "Medali Emas", year: "2025", category: "Akademik & Olimpiade", medalType: "gold" },
  { title: "Indonesian Student Science Competition (ISSC) — IPS", result: "Medali Perak", year: "2025", category: "Akademik & Olimpiade", medalType: "silver" },
  { title: "Batavia Smart Student Competition — Sejarah", result: "Medali Perunggu", year: "2025", category: "Akademik & Olimpiade", medalType: "bronze" },
  { title: "Bintang Sobat SMP tingkat Jawa Timur/Nasional", result: "Semifinalis", year: "2025", category: "Public Speaking & Seni", medalType: "honor" },
  { title: "Kompetisi Sains Ruangguru (KSR) — IPA", result: "Semifinalis", year: "2025", category: "Akademik & Olimpiade", medalType: "honor" },
  { title: "SMANISDA CUP — Solo Vocal", result: "Peserta", year: "2025", category: "Public Speaking & Seni", medalType: "honor" },
  { title: "MSI XXII SMA Taruna Nusantara", result: "Peserta", year: "2025", category: "Akademik & Olimpiade", medalType: "honor" },
  { title: "Lomba Pewara", result: "Juara Terbaik 2", year: "2024", category: "Public Speaking & Seni", medalType: "silver" },
  { title: "Olimpiade Biologi ITS (OBI ITS)", result: "Peserta", year: "2024", category: "Akademik & Olimpiade", medalType: "honor" },
  { title: "Kompetisi Sains Ruangguru (KSR) — IPS", result: "Peserta", year: "2024", category: "Akademik & Olimpiade", medalType: "honor" },
  { title: "MGMP IPS", result: "Peserta", year: "2024", category: "Akademik & Olimpiade", medalType: "honor" },
  { title: "LT II Lomba Sandi-Sandi", result: "Medali Perunggu", year: "2022", category: "Kepramukaan", medalType: "bronze" },
  { title: "Festival dan Lomba Seni Siswa Nasional (FLS2N) tingkat SD — Solo Vocal", result: "Peserta", year: "2022", category: "Public Speaking & Seni", medalType: "honor" },
  { title: "LT II Regu Penggalang", result: "Peserta", year: "2022", category: "Kepramukaan", medalType: "honor" }
];

const SKILLS_DATA = [
  { name: "Teknologi Digital", domain: "Literasi dan Perangkat Digital", icon: "cpu" },
  { name: "Desain Grafis", domain: "Komunikasi Visual", icon: "pen-tool" },
  { name: "Editing Video", domain: "Produksi Multimedia", icon: "film" },
  { name: "Kreativitas", domain: "Pengembangan Ide dan Konten", icon: "sparkles" },
  { name: "Menulis", domain: "Penulisan Ilmiah dan Kreatif", icon: "file-text" },
  { name: "Public Speaking", domain: "Pewara, Pidato, dan Vokal", icon: "mic" },
  { name: "Kerja Sama Tim", domain: "Kolaborasi", icon: "users" },
  { name: "Kepemimpinan", domain: "Koordinasi dan Kedisiplinan", icon: "shield" },
  { name: "Problem Solving", domain: "Pemikiran Analitis", icon: "lightbulb" }
];

const SERVICES_DATA = [
  { title: "Public Speaking", description: "Mengembangkan kemampuan berbicara di depan umum melalui kegiatan pewara, pembacaan teks formal, presentasi, dan penyampaian gagasan.", icon: "mic-2" },
  { title: "Desain Kreatif", description: "Membuat materi desain grafis, poster, infografis edukatif, dan visual untuk kebutuhan organisasi maupun media sosial.", icon: "palette" },
  { title: "Editing Digital", description: "Mengolah dokumentasi kegiatan, video, dan materi multimedia dengan memperhatikan alur serta keselarasan visual.", icon: "clapperboard" },
  { title: "Kepemimpinan dan Kerja Sama", description: "Berpengalaman dalam mengoordinasikan tim, menjalankan tanggung jawab organisasi, dan mendukung kegiatan pelatihan.", icon: "compass" },
  { title: "Kegiatan Akademik", description: "Mengikuti kompetisi bidang IPA dan IPS serta mengembangkan minat dalam penelitian dan karya ilmiah melalui KIR.", icon: "book-open" },
  { title: "Menulis dan Komunikasi", description: "Mengembangkan kemampuan menyusun naskah, rangkuman, proposal kegiatan, dan menyampaikan informasi secara terstruktur.", icon: "feather" }
];

const PROJECTS_DATA = [
  { title: "Lomba Tingkat II Regu Penggalang", category: "Organisasi", year: "2022", description: "Mengikuti kegiatan Lomba Tingkat II di Bumi Perkemahan Mojokerto sebagai pengalaman kepramukaan serta sarana mengembangkan kedisiplinan, kemandirian, dan kerja sama tim." },
  { title: "Latihan Dasar Kepemimpinan Siswa (LDKS) OSIS 2023/2024", category: "Organisasi", year: "2023–2024", description: "Mengikuti kegiatan LDKS sebagai sarana pengembangan jiwa kepemimpinan, tanggung jawab, kedisiplinan, serta kemampuan bekerja sama dalam organisasi." },
  { title: "Rute Panglima Sudirman (RPS)", category: "Dokumentasi Kegiatan", year: "2026", description: "Mengikuti kegiatan Rute Panglima Sudirman sebagai pengalaman dalam membangun ketangguhan, kedisiplinan, semangat juang, dan kebersamaan di SMA Taruna Nusantara." },
  { title: "Panitia DIKLATSAR PASBARAN 2025", category: "Dokumentasi Kegiatan", year: "2025", description: "Berpartisipasi sebagai panitia dalam kegiatan DIKLATSAR PASBARAN 2025 SMP Negeri 1 Buduran dengan mengembangkan kemampuan kepemimpinan, tanggung jawab, kerja sama tim, dan kedisiplinan." },
  { title: "Kegiatan Karya Ilmiah Remaja (KIR)", category: "Kegiatan Akademik", year: "2025–2026", description: "Mendukung kegiatan penelitian, pengembangan ide, dan karya ilmiah sebagai bagian dari pengalaman organisasi KIR di SMP Negeri 1 Buduran." },
  { title: "Kegiatan Desain Grafis KPPI", category: "Kegiatan Kreatif", year: "2024", description: "Berkontribusi dalam bidang desain grafis dan pengembangan kreativitas visual di Komunitas Penggerak Pendidikan Indonesia (KPPI)." }
];

const PUBLIC_SPEAKING_DATA = [
  { title: "Lomba Pembacaan UUD Negara Republik Indonesia Tahun 1945", honor: "Juara 1 (2025)", description: "Meraih Juara 1 dalam lomba pembacaan UUD Negara Republik Indonesia Tahun 1945." },
  { title: "Lomba Pewara", honor: "Juara Terbaik 2 (2024)", description: "Mengikuti kompetisi pewara dan memperoleh penghargaan Juara Terbaik 2." },
  { title: "FLS2N SD dan SMANISDA CUP — Solo Vocal", honor: "Peserta (2022 dan 2025)", description: "Mengikuti kompetisi Solo Vocal sebagai pengalaman dalam mengembangkan kemampuan dan kepercayaan diri di bidang seni." },
  { title: "Bintang Sobat SMP", honor: "Semifinalis (2025)", description: "Menjadi semifinalis Bintang Sobat SMP tingkat Jawa Timur/nasional sebagai salah satu pengalaman pengembangan diri dan kontribusi di bidang pendidikan." }
];
