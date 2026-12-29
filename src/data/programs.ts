import { WhatsAppTopic } from "./school";

export interface ProgramItem {
  id: "daycare" | "playgroup" | "kindergarten";
  slug: string;
  name: string;
  badge: string;
  shortTitle: string;
  homeDescription: string;
  homeCta: string;
  overview: string;
  image: string;
  imageAlt: string;
  targetAgeLabel: string;
  scheduleLabel: string;
  teacherRatio?: string;
  uniformSchedule?: string;
  whatsappTopic: WhatsAppTopic;
  highlights: {
    title: string;
    description: string;
  }[];
  subLevels?: {
    name: string;
    ageRange: string;
    schedule: string;
    focus: string;
    whatsappTopic: WhatsAppTopic;
  }[];
  extraNote?: string;
}

export const PROGRAMS: ProgramItem[] = [
  {
    id: "daycare",
    slug: "daycare",
    name: "Daycare (Taman Penitipan Anak)",
    badge: "Buah Hati Senang, Ayah Bunda Tenang",
    shortTitle: "Daycare",
    homeDescription:
      "Pengasuhan harian Islami (usia 18 bln–7 thn) dengan makan bergizi & CCTV.",
    homeCta: "Kenali Daycare",
    overview:
      "Daycare Latansa hadir mendampingi Ayah dan Bunda yang bekerja melalui pengasuhan harian penuh kasih sayang, aman, bersih, dan mendidik. Anak tidak sekadar dititipkan, melainkan dibimbing kebiasaan baik, pola makan sehat teratur, serta stimulasi 7 aspek tumbuh kembang yang mengurangi ketergantungan gadget.",
    image: "/images/activities/daycare-pom-mini.jpg",
    imageAlt:
      "Anak-anak Daycare Latansa bermain peran seru mengendarai sepeda anak di area bermain sekolah",
    targetAgeLabel: "Mulai usia 18 Bulan – 7 Tahun",
    scheduleLabel: "Senin – Jum'at, Pukul 06.20 – 17.30 WIB (Paket Bulanan & Mingguan)",
    whatsappTopic: "daycare",
    highlights: [
      {
        title: "Stimulasi 7 Aspek Perkembangan",
        description:
          "Melatih motorik kasar, motorik halus, kognitif, bicara aktif/bahasa, sosial emosional, seni (creativity), serta kemandirian (self-help skills).",
      },
      {
        title: "Makan Sehat, Bergizi & Cek Kesehatan",
        description:
          "Didukung menu makan harian/mingguan bergizi seimbang (sop ayam, sayur, lauk protein, buah/bubur), pemeriksaan kesehatan, serta timbangan berat badan rutin 1 bulan sekali.",
      },
      {
        title: "Pembiasaan Nilai-Nilai Islam",
        description:
          "Membaca Iqro/Tilawati Qur'an, murojaah hadits & surat pendek, Sholat Dhuha & Asmaul Husna, praktek berwudhu, serta Sedekah & Jum'at Berkah.",
      },
      {
        title: "Aman & Terpantau CCTV",
        description:
          "Dilengkapi ruang tidur nyaman, area bermain edukatif, serta pengawasan CCTV di lingkungan perumahan Kemang Pratama 1 yang tenang.",
      },
    ],
    extraNote:
      "Tersedia pilihan paket Bulanan dan Mingguan. Konsultasi biaya & kuota Daycare dapat langsung menghubungi Bunda Ifa (0813-8222-2323) atau Bunda Anna (0812-9895-1047).",
  },
  {
    id: "playgroup",
    slug: "playgroup",
    name: "Playgroup (Kelompok Bermain)",
    badge: "Eksplorasi & Sosialisasi Awal",
    shortTitle: "Playgroup",
    homeDescription:
      "Sosialisasi, motorik, dan kemandirian awal untuk kelompok usia 3–4 tahun.",
    homeCta: "Kenali Playgroup",
    overview:
      "Program Playgroup Latansa dirancang bagi anak usia 3–4 tahun sebagai pijakan awal mengenal dunia sekolah dengan penuh keceriaan. Melalui permainan kelompok, cooking class, outing class, dan proyek tematik, anak belajar bersosialisasi, mengendalikan motorik, dan menumbuhkan kemandirian sejak dini.",
    image: "/images/activities/lingkaran-ceria.jpg",
    imageAlt:
      "Siswa-siswi Playgroup dan TK Latansa berseragam hijau bermain lingkaran bersama para guru",
    targetAgeLabel: "Kelompok Usia 3 – 4 Tahun",
    scheduleLabel: "Senin, Rabu & Jum'at • Pukul 07.30 – 10.30 WIB",
    teacherRatio: "1 Guru : 7 Anak",
    uniformSchedule: "Senin: Batik Biru • Rabu: Olahraga • Jum'at: Putih-Putih",
    whatsappTopic: "playgroup",
    highlights: [
      {
        title: "Perkembangan Sosial & Emosional",
        description:
          "Belajar berbagi, mengantre bersama teman, mendengarkan guru, serta berani mengungkapkan perasaan dengan percaya diri.",
      },
      {
        title: "Motorik Kasar & Halus",
        description:
          "Mengasah koordinasi tangan dan tubuh lewat kegiatan menyusun benda, menempel, menggunting, bermain clay, dan permainan halaman.",
      },
      {
        title: "Cooking Class & Outing Class",
        description:
          "Pengalaman belajar nyata lewat kegiatan memasak ramah anak, kunjungan edukatif, serta proyek tematik seperti Mini Aquarium & Roleplay Petani.",
      },
      {
        title: "Modul Belajar & Ekstrakurikuler",
        description:
          "Sudah dilengkapi perlengkapan & modul belajar selama 1 tahun, seragam 3 stel, serta kegiatan ekstrakurikuler yang menumbuhkan bakat anak.",
      },
    ],
  },
  {
    id: "kindergarten",
    slug: "kindergarten",
    name: "Kindergarten (TK A & TK B)",
    badge: "Siap Berkembang & Melangkah ke SD",
    shortTitle: "Kindergarten",
    homeDescription:
      "Fondasi baca-tulis, Bahasa Inggris, Computer Kids & akhlak Islami menuju SD.",
    homeCta: "Kenali TK A & TK B",
    overview:
      "Jenjang Kindergarten (TK A & TK B) memadukan Kurikulum PAUD Merdeka dengan penguatan karakter Islami dan pembelajaran berbasis pengalaman nyata. Anak dibekali fondasi baca tulis, Bahasa Inggris, Computer Kids, Fun Cooking, Fun Music, Outing Berenang, hingga pembiasaan Shalat Dzuhur berjamaah untuk kesiapan matang menuju Sekolah Dasar.",
    image: "/images/activities/manasik-haji.jpg",
    imageAlt:
      "Siswa-siswi TK Latansa Islamic School Kemang Pratama mengikuti praktik Manasik Haji bersama guru",
    targetAgeLabel: "TK A (4 – 5 Tahun) & TK B (5 – 6 Tahun)",
    scheduleLabel: "Senin – Jum'at • Mulai Pukul 07.30 WIB (detail per jenjang di bawah)",
    teacherRatio: "1 Guru : 15 Anak (TK A & TK B)",
    uniformSchedule:
      "Senin: Batik Biru • Selasa: Profesi • Rabu: Olahraga • Kamis: Kotak Ungu • Jum'at: Putih-Putih",
    whatsappTopic: "tka",
    highlights: [
      {
        title: "Modul Baca Tulis, Bahasa Inggris & Computer Kids",
        description:
          "Fondasi literasi-numerasi menyenangkan, pengenalan Bahasa Inggris, serta pengenalan komputer ramah anak sesuai tahap usia.",
      },
      {
        title: "Fun Cooking, Fun Creativity & Fun Music",
        description:
          "Menumbuhkan kreativitas dan motorik melalui Kids Cooking Class, seni berkarya, musik/Drumband, dan Pramuka.",
      },
      {
        title: "Outing Class & Outing Berenang",
        description:
          "Pengalaman dunia nyata seperti Edu Train LRT Jabodebek, Market Day, Manasik Haji, serta Outing Berenang di Kolam Renang Kemang Pratama Regency.",
      },
      {
        title: "Karakter Islami & Kesiapan SD",
        description:
          "Pembiasaan Iqro/Tilawati, hafalan surat pendek & hadits, Sholat Dhuha, Shalat Dzuhur di sekolah (TK B), hingga Pentas Seni Akhirussanah.",
      },
    ],
    subLevels: [
      {
        name: "Kindergarten TK A",
        ageRange: "Usia 4 – 5 Tahun",
        schedule: "Senin–Kamis 07.30 – 11.00 WIB • Jum'at 07.30 – 10.30 WIB",
        focus:
          "Penguatan kemandirian, kepercayaan diri berkomunikasi, pembiasaan adab Islami, Fun Cooking, Computer Kids, Bahasa Inggris, serta fondasi baca-tulis awal.",
        whatsappTopic: "tka",
      },
      {
        name: "Kindergarten TK B",
        ageRange: "Usia 5 – 6 Tahun",
        schedule: "Senin–Kamis 07.30 – 12.20 WIB (Shalat Dzuhur di sekolah) • Jum'at 07.30 – 10.00 WIB",
        focus:
          "Pendalaman literasi-numerasi & modul baca tulis, pembiasaan Shalat Dzuhur berjamaah, proyek tematik mendalam, keberanian tampil di Pentas Seni Akhirussanah, dan kesiapan masuk SD.",
        whatsappTopic: "tkb",
      },
    ],
  },
];
