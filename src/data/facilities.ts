export interface FacilityItem {
  id: string;
  title: string;
  category: string;
  status: "confirmed" | "pending";
  description: string;
  evidenceNote: string;
  image?: string;
  imageAlt?: string;
}

export const CONFIRMED_FACILITIES: FacilityItem[] = [
  {
    id: "outdoor-playground",
    title: "Halaman Bermain Outdoor & Mural Edukatif",
    category: "Outdoor Play Area",
    status: "confirmed",
    description:
      "Halaman sekolah berpagar aman di lingkungan klaster Kemang Pratama 1 yang dihiasi mural edukatif Rukun Iman, Rukun Islam, dan Nama Malaikat, dekorasi payung ceria, ayunan, perosotan, serta ruang gerak luas untuk senam dan permainan edukatif.",
    evidenceNote: "Kampus PG-TK & Daycare Latansa Kemang Pratama 1",
    image: "/images/facilities/halaman-mural-latansa.jpg",
    imageAlt:
      "Halaman bermain outdoor PG-TK & Daycare Latansa dengan mural edukatif Islami, payung warna-warni, dan siswa ceria",
  },
  {
    id: "teras-cctv",
    title: "Teras Penyambutan, Loker Sepatu & Area Terpantau CCTV",
    category: "Safety & Welcome Area",
    status: "confirmed",
    description:
      "Area teras depan yang bersih, rindang dengan tanaman hijau, dilengkapi rak sepatu rapi, gantungan jaket siswa, poster pembiasaan adab (Senyum, Sapa, Salam, Sopan), serta pengawasan kamera CCTV demi ketenangan Ayah dan Bunda.",
    evidenceNote: "Terpantau CCTV • Lingkungan klaster Kemang Pratama 1",
    image: "/images/facilities/teras-cctv-latansa.jpg",
    imageAlt:
      "Teras penyambutan PG-TK & Daycare Latansa yang rapi dengan rak sepatu, tanaman hijau, dan pengawasan CCTV",
  },
  {
    id: "classroom-ibadah",
    title: "Ruang Kelas Ramah Anak & Area Pembiasaan Ibadah",
    category: "Classroom & Worship Area",
    status: "confirmed",
    description:
      "Ruang kelas terang dengan dekorasi mural Sekolah Ramah Anak dan pojok baca, digunakan untuk pembelajaran interaktif, sesi Guru Tamu (Parents Day), membaca Iqro/Tilawati, hingga praktik wudhu dan sholat berjamaah.",
    evidenceNote: "Pembiasaan Sholat Dhuha, Dzuhur & Iqro/Tilawati",
    image: "/images/activities/praktik-sholat.jpg",
    imageAlt:
      "Siswa Latansa berseragam muslim putih melaksanakan praktik sholat berjamaah di ruang kelas ramah anak",
  },
  {
    id: "indoor-activity",
    title: "Ruang Aktivitas Indoor & Area Bermain Daycare",
    category: "Indoor Play & Daycare Area",
    status: "confirmed",
    description:
      "Ruang aktivitas dalam ruangan yang lapang dan bersih untuk bermain lingkaran bersama guru, latihan ekstrakurikuler Drumband, permainan sepeda/roleplay Pom Mini Daycare, serta pemeriksaan kesehatan & timbangan berat badan bulanan.",
    evidenceNote: "Dilengkapi Ruang Tidur Daycare, Makan Bergizi & Cek Kesehatan",
    image: "/images/activities/lingkaran-ceria.jpg",
    imageAlt:
      "Ruang aktivitas indoor Latansa Islamic School saat siswa bermain lingkaran ceria bersama guru pendamping",
  },
];

export const DAYCARE_CONFIRMED_AMENITIES = [
  "Ruang Kelas Ber-AC",
  "CCTV Pada Setiap Ruangan",
  "Perpustakaan Mini (Ruang Baca)",
  "Sumber Belajar Audio Visual (AVA)",
  "Permainan Anak Outdoor & Indoor",
  "Ruang Tidur / Istirahat Daycare",
  "Makan Sehat & Bergizi (Menu Terjadwal)",
  "Pemeriksaan Kesehatan (Tim Puskesmas Rawalumbu)",
  "Timbangan Berat Badan Rutin 1 Bulan Sekali",
] as const;

export const PENDING_FACILITY_SLOTS: FacilityItem[] = [
  {
    id: "daycare-rest-room",
    title: "Dokumentasi Khusus Ruang Tidur Daycare",
    category: "Daycare Facilities",
    status: "pending",
    description:
      "Layanan Daycare Latansa telah dilengkapi ruang tidur dan makan sehat bergizi; foto khusus ruang istirahat akan segera ditambahkan. Ayah dan Bunda dapat melihat langsung seluruh ruang saat kunjungan sekolah (school visit).",
    evidenceNote: "Tersedia untuk dilihat langsung saat School Visit",
  },
];
