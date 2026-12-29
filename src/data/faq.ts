export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  isVerified: boolean;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "programs",
    question: "Program pendidikan apa saja yang tersedia di Latansa Islamic School?",
    answer:
      "PG-TK & Daycare Latansa Islamic School menyediakan empat layanan utama anak usia dini dalam satu lingkungan terpadu: Daycare (usia 18 bulan–7 tahun), Playgroup/KB (usia 3–4 tahun), Kindergarten TK A (usia 4–5 tahun), dan Kindergarten TK B (usia 5–6 tahun).",
    isVerified: true,
  },
  {
    id: "min-age",
    question: "Berapa ketentuan usia pendaftaran untuk masing-masing program?",
    answer:
      "Berdasarkan brosur resmi SPMB TA 2027/2028: Daycare menerima mulai usia 18 bulan hingga 7 tahun, Playgroup untuk kelompok usia 3–4 tahun, Kindergarten TK A untuk usia 4–5 tahun, dan Kindergarten TK B untuk usia 5–6 tahun.",
    isVerified: true,
  },
  {
    id: "operating-hours",
    question: "Pukul berapa hari dan jam operasional sekolah serta layanan Daycare?",
    answer:
      "Playgroup: Senin, Rabu & Jum'at (07.30–10.30 WIB). TK A: Senin–Kamis (07.30–11.00 WIB) & Jum'at (07.30–10.30 WIB). TK B: Senin–Kamis (07.30–12.20 WIB, termasuk Shalat Dzuhur di sekolah) & Jum'at (07.30–10.00 WIB). Layanan Daycare buka Senin–Jum'at pukul 06.20–17.30 WIB (tersedia paket bulanan & mingguan).",
    isVerified: true,
  },
  {
    id: "daycare",
    question: "Apa saja fasilitas yang didapatkan anak di Daycare Latansa?",
    answer:
      "Daycare Latansa dilengkapi Ruang Tidur nyaman, Area Bermain, pengawasan CCTV, makan sehat & bergizi dengan jadwal menu harian/mingguan, pemeriksaan kesehatan rutin, timbangan berat badan 1 bulan sekali, stimulasi 7 aspek perkembangan, serta pembiasaan nilai Islam (Iqro/Tilawati, Sholat Dhuha, berwudhu, Asmaul Husna).",
    isVerified: true,
  },
  {
    id: "islamic-values",
    question: "Bagaimana sekolah mengenalkan nilai-nilai Islam kepada anak?",
    answer:
      "Nilai Islam dibiasakan secara menyenangkan setiap hari melalui membaca Iqro/Tilawati Qur'an, murojaah hadits & surat pendek, Asmaul Husna, praktek berwudhu, Sholat Dhuha & Dzuhur (TK B), Sedekah & Jum'at Berkah, praktik Manasik Haji, serta dongeng dakwah hari besar Islam.",
    isVerified: true,
  },
  {
    id: "trial-class",
    question: "Apakah tersedia Trial Class atau kunjungan (school visit) sebelum mendaftar?",
    answer:
      "Ya! PG-TK Latansa menyediakan kegiatan Trial Class setiap hari Sabtu pukul 08.30 WIB (anak mengenakan baju muslim bebas yang nyaman, anak perempuan berjilbab, dan membawa minuman sendiri). Ayah/Bunda dapat mendaftar Trial Class atau menjadwalkan school visit via WhatsApp Bunda Ifa di 0813-8222-2323.",
    isVerified: true,
  },
  {
    id: "teacher-ratio",
    question: "Berapa rasio guru terhadap siswa dan bagaimana prosedur keamanan antar-jemput?",
    answer:
      "Rasio guru resmi sesuai Parent's Handbook Latansa adalah 1 guru : 7 anak untuk Playgroup dan 1 guru : 15 anak untuk TK A maupun TK B. Setiap ruangan dilengkapi CCTV, pengantar menyerahkan anak langsung ke guru piket, dan penjemputan oleh selain orang tua wajib membawa kartu identitas penjemputan serta konfirmasi ke sekolah.",
    isVerified: true,
  },
  {
    id: "registration",
    question: "Apa saja syarat dokumen pendaftaran SPMB TA 2027/2028?",
    answer:
      "Persyaratan pendaftaran resmi terdiri dari: mengisi Formulir Pendaftaran, fotokopi Akta Kelahiran (1 lembar), fotokopi Kartu Keluarga (1 lembar), dan pas foto ukuran 3×4 (2 lembar). Infaq Pendidikan juga dapat dibayarkan secara bertahap.",
    isVerified: true,
  },
];
