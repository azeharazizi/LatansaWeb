export const BROCHURE_URL =
  "https://drive.google.com/file/d/1dIZGqmopw2rjMP_2wx0dnSgR5-UtLfVF/view?usp=drivesdk";

export type WhatsAppTopic =
  | "general"
  | "daycare"
  | "playgroup"
  | "tka"
  | "tkb"
  | "admission"
  | "visit"
  | "trial";

export const WHATSAPP_MESSAGES: Record<WhatsAppTopic, string> = {
  general:
    "Assalamu'alaikum, saya ingin mendapatkan informasi mengenai PG-TK & Daycare Latansa Islamic School.",
  daycare:
    "Assalamu'alaikum, saya ingin mendapatkan informasi mengenai program & biaya Daycare (usia 18 bulan–7 tahun) di Latansa Islamic School Kemang Pratama.",
  playgroup:
    "Assalamu'alaikum, saya ingin mendapatkan informasi mengenai program Playgroup (usia 3–4 tahun) SPMB TA 2027/2028 di Latansa Islamic School Kemang Pratama.",
  tka: "Assalamu'alaikum, saya ingin mendapatkan informasi mengenai program Kindergarten TK A (usia 4–5 tahun) SPMB TA 2027/2028 di Latansa Islamic School Kemang Pratama.",
  tkb: "Assalamu'alaikum, saya ingin mendapatkan informasi mengenai program Kindergarten TK B (usia 5–6 tahun) SPMB TA 2027/2028 di Latansa Islamic School Kemang Pratama.",
  admission:
    "Assalamu'alaikum, saya ingin berkonsultasi mengenai pendaftaran murid baru (SPMB TA 2027/2028) di PG-TK & Daycare Latansa Islamic School.",
  visit:
    "Assalamu'alaikum, saya ingin menjadwalkan kunjungan (school visit) ke PG-TK & Daycare Latansa Islamic School Kemang Pratama.",
  trial:
    "Assalamu'alaikum, saya ingin menjadwalkan Trial Class untuk ananda di PG-TK Latansa Islamic School Kemang Pratama.",
};

export function getWhatsAppUrl(
  topic: WhatsAppTopic = "general",
  customMessage?: string,
  phoneInternational: string = "6281382222323"
): string {
  const message = customMessage ?? WHATSAPP_MESSAGES[topic];
  return `https://wa.me/${phoneInternational}?text=${encodeURIComponent(message)}`;
}

export const SCHOOL_INFO = {
  name: "PG-TK & Daycare Latansa Islamic School",
  shortName: "Latansa Islamic School",
  tagline: "Cerdas, Kreatif, Islamic, Mandiri",
  subTagline: "Modern Islamic Preschool: A Place to Grow, Explore, and Shine",
  description:
    "Lembaga pendidikan anak usia dini di Kemang Pratama, Bekasi yang menghadirkan layanan Daycare, Playgroup, TK A, dan TK B dengan pembelajaran berbasis pengalaman langsung dan nilai-nilai Islami.",
  foundation: {
    name: "Yayasan Latansa Kemang Pratama",
  },
  npsn: "70005645",
  accreditation: "B",
  curriculum: "Kurikulum PAUD Merdeka Terintegrasi Nilai Islami",
  contact: {
    phoneDisplay: "0813-8222-2323",
    phoneContactName: "Bunda Ifa",
    phoneInternational: "6281382222323",
    daycarePhoneDisplay: "0812-9895-1047",
    daycareContactName: "Bunda Anna",
    daycarePhoneInternational: "6281298951047",
    landlineDisplay: "021-827643621",
    email: "tapaslatansa.kemangpratama@gmail.com",
    instagramHandle: "@latansaschool",
    instagramUrl: "https://www.instagram.com/latansaschool/",
    address:
      "Perumahan Kemang Pratama 1, Jl. Duta 4 Blok FF/07, Kel. Bojong Rawalumbu, Kec. Rawalumbu, Kota Bekasi, Jawa Barat",
    shortAddress:
      "Perumahan Kemang Pratama 1, Jl. Duta 4 Blok FF/07, Rawalumbu, Kota Bekasi.",
    mapsQueryUrl: "https://share.google/ef2Q8Hvr6HsPG66yJ",
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=PG-TK%20Dan%20Daycare%20Latansa%20Kemang%20Pratama%201%20Jl.%20Duta%204%20Rawalumbu%20Bekasi&t=&z=16&ie=UTF8&iwloc=&output=embed",
  },
  targetAreas: ["Kemang Pratama", "Rawalumbu", "Pekayon", "Galaxy", "Bekasi"],
  navigation: [
    { label: "Beranda", href: "/" },
    { label: "Program", href: "/program" },
    { label: "Galeri", href: "/kegiatan" },
    { label: "Artikel", href: "/artikel" },
    { label: "Fasilitas", href: "/fasilitas" },
    { label: "Tentang Kami", href: "/tentang-kami" },
    { label: "PPDB", href: "/ppdb" },
  ],
} as const;

export const VISION_MISSION = {
  vision:
    "Membentuk Generasi Muslim Yang Cerdas, Kreatif, Islami dan Mandiri",
  missions: [
    "Menyelenggarakan pendidikan pra sekolah yang mampu membentuk kemampuan diri secara Islami.",
    "Mempersiapkan anak didik menjadi siswa yang terampil, mandiri, kreatif, dan inovatif serta berakhlak mulia.",
    "Mewujudkan proses pembelajaran yang aktif, kreatif, dan menyenangkan.",
    "Belajar bersosialisasi, mandiri, mengenal emosi, mencintai proses belajar, menumbuhkan adab, dan karakter positif.",
    "Menanamkan kemandirian anak-anak untuk menerapkan 7 Kebiasaan Anak Indonesia Hebat (7KAIH): bangun pagi, beribadah, berolahraga, makan sehat bergizi, gemar belajar, bermasyarakat, dan tidur cepat.",
  ],
  goals: [
    "Menciptakan suasana belajar yang kondusif dan menyenangkan dalam mengembangkan kemampuan anak.",
    "Memberikan kenyamanan, ketenangan, dan mempersiapkan anak sholeh-sholehah, cinta Al-Qur'an, mandiri, serta dapat bersosialisasi dan berkomunikasi dengan baik.",
    "Mewujudkan anak yang sehat, jujur, senang belajar, dan mandiri.",
    "Mewujudkan anak yang mampu merawat dan peduli terhadap diri sendiri, teman, dan lingkungan sekitar.",
    "Mempersiapkan dasar pengembangan sikap perilaku, pengetahuan, keterampilan, dan kemandirian untuk memasuki jenjang Sekolah Dasar.",
  ],
} as const;

export const SCHOOL_EXTRACURRICULARS = [
  { name: "Drumband", schedule: "2× sebulan (Minggu ke-2 & ke-4)" },
  { name: "Angklung", schedule: "2× sebulan (Minggu ke-1 & ke-3)" },
  { name: "Eskul Menari", schedule: "Terjadwal rutin" },
  { name: "Outing Berenang", schedule: "2× per semester (Kemang Pratama Regency)" },
  { name: "Cooking Class", schedule: "Minggu ke-2 & ke-4 (Mini Pizza, Sushi, Donat, Sate Buah, dll.)" },
  { name: "Komputer Kids & English Day", schedule: "Terintegrasi jadwal mingguan TK A & TK B" },
  { name: "Prasiaga (Pramuka) & Porseni", schedule: "Program pengembangan karakter & bakat" },
  { name: "Wisuda Hafalan Juz 30 & Manasik Haji", schedule: "Program unggulan keagamaan (Islamic Center Bekasi)" },
] as const;

export const SAFETY_AND_PARENT_POLICIES = [
  {
    title: "Serah Terima & Kartu Identitas Penjemputan",
    detail:
      "Pengantar menyerahkan anak langsung kepada guru piket/guru kelas; saat pulang, penjemput menunggu di depan pagar dan sekolah menyerahkan langsung anak. Jika dijemput orang lain, wajib menginformasikan ke sekolah dan membawa kartu identitas penjemputan siswa.",
  },
  {
    title: "Lingkungan Bebas Rokok & CCTV Setiap Ruangan",
    detail:
      "Area sekolah bebas rokok, berpagar aman di klaster Kemang Pratama 1, serta dilengkapi kamera CCTV pada setiap ruangan demi ketenangan Ayah dan Bunda.",
  },
  {
    title: "Prosedur Kesehatan & Pemeriksaan Rutin",
    detail:
      "Bekerja sama dengan Tim Puskesmas Rawalumbu untuk pemeriksaan kesehatan berkala. Anak yang menunjukkan gejala sakit (demam, cacar, muntah, diare) beristirahat di rumah hingga pulih 24 jam agar seluruh siswa tetap sehat.",
  },
  {
    title: "Laporan Perkembangan & Komunikasi Orang Tua",
    detail:
      "Penilaian dilakukan melalui asesmen, observasi, hasil karya, dan modul pembelajaran; laporan perkembangan (raport) diberikan setiap Semester I dan Semester II disertai evaluasi bersama orang tua.",
  },
] as const;

export interface SpmbFeePackage {
  id: string;
  programName: string;
  ageRange: string;
  scheduleSummary: string;
  registrationFormFee?: string;
  educationFeeLabel?: string;
  educationFeeAmount?: string;
  educationFeeNote?: string;
  activityFeeAmount?: string;
  monthlySpp?: string;
  includes: string[];
  whatsappTopic: WhatsAppTopic;
  highlightBadge?: string;
}

export const SPMB_INFO = {
  academicYear: "2027/2028",
  title: "Sistem Penerimaan Murid Baru (SPMB) Tahun Ajaran 2027/2028",
  requirements: [
    "Mengisi Formulir Pendaftaran",
    "Fotokopi Akta Kelahiran (1 lembar)",
    "Fotokopi Kartu Keluarga (1 lembar)",
    "Pas Foto ukuran 3×4 (2 lembar)",
  ],
  trialClass: {
    day: "By Appointment",
    time: "Dijadwalkan via WhatsApp",
    description:
      "Ayah dan Bunda dapat mengajak si kecil merasakan langsung suasana belajar yang hangat dan ceria di kelas PG-TK Latansa sebelum mendaftar. Jadwal Trial Class diatur langsung bersama admin sekolah melalui WhatsApp.",
    itemsToBring: [
      "Memakai baju muslim bebas yang nyaman",
      "Anak perempuan memakai jilbab",
      "Membawa botol minuman sendiri",
    ],
  },
  feePackages: [
    {
      id: "playgroup",
      programName: "Playgroup (KB)",
      ageRange: "Kelompok Usia 3–4 Tahun",
      scheduleSummary: "Senin, Rabu & Jum'at • 07.30 – 10.30 WIB",
      registrationFormFee: "Rp 300.000",
      educationFeeLabel: "Infaq Pendidikan",
      educationFeeAmount: "Rp 6.200.000",
      educationFeeNote: "Dapat dibayarkan bertahap",
      monthlySpp: "Rp 480.000 / bulan",
      includes: [
        "Uang Fasilitas",
        "Seragam 3 Stel",
        "Perlengkapan & modul belajar selama 1 tahun",
        "Cooking Class",
        "Outing Class",
        "Ekstrakurikuler",
      ],
      whatsappTopic: "playgroup",
    },
    {
      id: "tka",
      programName: "Kindergarten TK A",
      ageRange: "Kelompok Usia 4–5 Tahun",
      scheduleSummary:
        "Senin–Kamis 07.30 – 11.00 WIB • Jum'at 07.30 – 10.30 WIB",
      registrationFormFee: "Rp 300.000",
      educationFeeLabel: "Infaq Pendidikan (untuk 2 Tahun)",
      educationFeeAmount: "Rp 5.400.000",
      activityFeeAmount: "Rp 2.000.000 / tahun",
      monthlySpp: "Rp 550.000 / bulan",
      includes: [
        "Uang Fasilitas & Seragam 5 Stel",
        "Perlengkapan & modul belajar selama 1 tahun",
        "Modul Baca Tulis & Bahasa Inggris",
        "Computer Kids, Fun Cooking, Fun Creativity & Fun Music",
        "Outing Class & Outing Berenang",
      ],
      whatsappTopic: "tka",
      highlightBadge: "Infaq 2 Tahun (TK A–TK B)",
    },
    {
      id: "tkb",
      programName: "Kindergarten TK B",
      ageRange: "Kelompok Usia 5–6 Tahun",
      scheduleSummary:
        "Senin–Kamis 07.30 – 12.20 WIB (Shalat Dzuhur di sekolah) • Jum'at 07.30 – 10.00 WIB",
      registrationFormFee: "Rp 300.000",
      educationFeeLabel: "Infaq Pendidikan (untuk 1 Tahun)",
      educationFeeAmount: "Rp 4.300.000",
      activityFeeAmount: "Rp 2.000.000 / tahun",
      monthlySpp: "Rp 510.000 / bulan",
      includes: [
        "Uang Fasilitas & Seragam 5 Stel",
        "Perlengkapan & modul belajar selama 1 tahun",
        "Modul Baca Tulis & Bahasa Inggris",
        "Computer Kids, Fun Cooking, Fun Creativity & Fun Music",
        "Outing Class, Outing Berenang & Pembiasaan Shalat Dzuhur",
      ],
      whatsappTopic: "tkb",
    },
    {
      id: "daycare",
      programName: "Daycare Latansa",
      ageRange: "Usia 18 Bulan – 7 Tahun",
      scheduleSummary: "Senin – Jum'at • 06.20 – 17.30 WIB (Paket Bulanan & Mingguan)",
      educationFeeLabel: "Biaya Paket Bulanan / Mingguan",
      educationFeeAmount: "Hubungi Admin Daycare",
      educationFeeNote: "Bunda Ifa (0813-8222-2323) / Bunda Anna (0812-9895-1047)",
      includes: [
        "Ruang Tidur & Area Bermain Terpantau CCTV",
        "Makan Sehat & Bergizi (Menu Harian & Mingguan Terjadwal)",
        "Pemeriksaan Kesehatan & Timbangan BB 1 Bulan Sekali",
        "Stimulasi 7 Aspek Perkembangan Anak",
        "Pembiasaan Iqro/Tilawati, Sholat Dhuha, Asmaul Husna & Berwudhu",
      ],
      whatsappTopic: "daycare",
    },
  ] as SpmbFeePackage[],
} as const;

export const DAYCARE_SAMPLE_MENUS = [
  { day: "Senin", menu: "Sop Ayam, Tempe / Tahu Goreng" },
  { day: "Selasa", menu: "Semur Ayam Suwir / Ceplok Telur, Pepes Tahu / Capcay Sayur" },
  { day: "Rabu", menu: "Sop Makaroni Jagung & Tempe Orek / Tumis Bayam Jagung & Ayam Mentega" },
  { day: "Kamis", menu: "Semur Telur Tahu & Capcay Sayur / Tahu Pepes & Semur Ati Ayam" },
  { day: "Jum'at", menu: "Sop Ikan & Bubur Kacang Hijau / Ikan Lele Kecap & Agar-agar Buah Naga" },
] as const;

export const CORE_VALUES = [
  {
    id: "cerdas",
    title: "Cerdas",
    subtitle: "Curiosity & Critical Thinking",
    description:
      "Menumbuhkan rasa ingin tahu, pemahaman pengetahuan dasar, serta kemampuan berpikir kritis dan fokus yang sesuai dengan tahap perkembangan anak usia dini.",
    accent: "bg-lime text-deep",
  },
  {
    id: "kreatif",
    title: "Kreatif",
    subtitle: "Imagination & Exploration",
    description:
      "Mendorong daya imajinasi, keberanian bereksplorasi, dan ekspresi kreatif melalui proyek tematik, seni kerajinan, musik drumband, cooking class, hingga bermain peran.",
    accent: "bg-mint-tint text-forest",
  },
  {
    id: "islamic",
    title: "Islamic",
    subtitle: "Habits & Positive Role Models",
    description:
      "Mengenalkan nilai-nilai keislaman melalui membaca Iqro/Tilawati, murojaah hadits & surat pendek, sholat Dhuha & Dzuhur, praktik wudhu, sedekah Jum'at, serta manasik haji.",
    accent: "bg-forest text-white",
  },
  {
    id: "mandiri",
    title: "Mandiri",
    subtitle: "Independence & Confidence",
    description:
      "Melatih kemandirian (self-help skills), tanggung jawab pribadi, keberanian berkomunikasi, dan rasa percaya diri dalam menyelesaikan aktivitas sehari-hari bersama teman.",
    accent: "bg-sage/30 text-deep",
  },
] as const;

export const WHY_LATANSA_ITEMS = [
  {
    id: "islamic-character",
    title: "Islamic Character Building",
    description:
      "Membiasakan Iqro/Tilawati, Sholat Dhuha & Dzuhur, Asmaul Husna, Sedekah Jum'at, serta adab santun dalam keseharian anak.",
    iconName: "crescent-book" as const,
  },
  {
    id: "learning-experience",
    title: "Learning Through Experience",
    description:
      "Anak belajar langsung lewat proyek nyata seperti Mini Aquarium, Market Day, Edu Train LRT, Kids Cooking Class, Outing Berenang, dan Manasik Haji.",
    iconName: "sprout-hand" as const,
  },
  {
    id: "creative-exploration",
    title: "Creative & Holistic Skills",
    description:
      "Mengasah 7 aspek tumbuh kembang melalui Fun Creativity, Fun Music, Drumband, Computer Kids, Bahasa Inggris, dan Pramuka.",
    iconName: "palette-star" as const,
  },
  {
    id: "family-involvement",
    title: "Family Involvement",
    description:
      "Membangun kolaborasi erat antara sekolah, guru, dan orang tua melalui Parents Day, guru tamu, Trial Class, serta Pentas Seni Akhirussanah.",
    iconName: "family-heart" as const,
  },
] as const;

export const ISLAMIC_HIGHLIGHTS = [
  {
    title: "Membaca Iqro / Tilawati Qur'an",
    detail:
      "Pengenalan huruf hijaiyah dan bimbingan membaca Al-Qur'an bertahap sesuai usia anak.",
  },
  {
    title: "Murojaah Hadits & Surat Pendek",
    detail:
      "Pembiasaan hafalan surat-surat pendek Al-Qur'an, hadits pilihan, serta Asmaul Husna setiap hari.",
  },
  {
    title: "Praktek Wudhu & Sholat",
    detail:
      "Membiasakan praktek berwudhu, Sholat Dhuha berjamaah, serta Shalat Dzuhur di sekolah bagi siswa TK B.",
  },
  {
    title: "Sedekah & Jum'at Berkah",
    detail:
      "Menumbuhkan empati dan jiwa berbagi melalui pembiasaan sedekah setiap hari Jum'at dan kegiatan Jum'at Berkah.",
  },
  {
    title: "Manasik Haji & Hari Besar Islam",
    detail:
      "Pengalaman nyata praktik Manasik Haji, Roleplay Sahur Ramadhan, serta Dongeng Dakwah Isra Mi'raj.",
  },
  {
    title: "Adab & Santun Sehari-hari",
    detail:
      "Membudayakan senyum, sapa, salam, santun kepada orang tua dan guru, antre sabar, serta tolong & terima kasih.",
  },
] as const;

export const PENDING_CONFIRMATIONS = {
  daycareFees:
    "Rincian nominal biaya paket Bulanan dan Mingguan Daycare dapat dikonsultasikan langsung dengan Bunda Ifa (0813-8222-2323) atau Bunda Anna (0812-9895-1047).",
  safetyHandover:
    "Prosedur rinci serah-terima penjemputan anak dan jadwal kunjungan dapat dikonfirmasi bersama admin sekolah saat pendaftaran atau school visit.",
} as const;

export interface FeatureStripItem {
  id: string;
  labelLine1: string;
  labelLine2: string;
  icon: "shield" | "book" | "users" | "star";
  confirmed: boolean;
}

/**
 * Horizontal soft-green feature strip items.
 * Unverified claims stay `confirmed: false` until officially confirmed by school management.
 */
export const HOME_FEATURE_STRIP_CONFIG: FeatureStripItem[] = [
  {
    id: "lokasi-strategis",
    labelLine1: "Lokasi Strategis",
    labelLine2: "& Terpantau CCTV",
    icon: "shield",
    confirmed: true,
  },
  {
    id: "kurikulum-islami",
    labelLine1: "Kurikulum Merdeka",
    labelLine2: "Berbasis Islam",
    icon: "book",
    confirmed: true,
  },
  {
    id: "guru-profesional",
    labelLine1: "Guru Profesional",
    labelLine2: "dan Peduli",
    icon: "users",
    confirmed: false,
  },
  {
    id: "pembelajaran-nyata",
    labelLine1: "Belajar Aktif",
    labelLine2: "& Kolaborasi Keluarga",
    icon: "users",
    confirmed: true,
  },
  {
    id: "lingkungan-nyaman",
    labelLine1: "Lingkungan Belajar",
    labelLine2: "Nyaman & Ceria",
    icon: "star",
    confirmed: true,
  },
];

export const CONFIRMED_HOME_FEATURE_STRIP = HOME_FEATURE_STRIP_CONFIG.filter(
  (item) => item.confirmed
);
