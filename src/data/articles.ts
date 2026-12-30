export type ArticleCategory =
  | "Pembelajaran"
  | "Karakter Islami"
  | "Kemandirian"
  | "Outing & Keluarga";

export const ARTICLE_CATEGORIES: ("Semua" | ArticleCategory)[] = [
  "Semua",
  "Pembelajaran",
  "Karakter Islami",
  "Kemandirian",
  "Outing & Keluarga",
];

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  photo?: {
    src: string;
    alt: string;
    caption: string;
  };
}

export interface ArticleItem {
  slug: string;
  title: string;
  category: ArticleCategory;
  readTime: string;
  dateLabel: string;
  excerpt: string;
  coverImage: string;
  coverAlt: string;
  coverCaption: string;
  intro: string;
  sections: ArticleSection[];
  keyTakeaways: string[];
  relatedProgramHref: string;
  relatedProgramLabel: string;
}

export const ARTICLES: ArticleItem[] = [
  {
    slug: "literasi-membaca-10-menit-modul-baca-tulis",
    title:
      "Program Literasi 10 Menit di Latansa: Melatih Anak Membaca Tanpa Tekanan",
    category: "Pembelajaran",
    readTime: "4 menit baca",
    dateLabel: "Panduan Pembelajaran",
    excerpt:
      "Bagaimana guru-guru PG-TK Latansa membangun kebiasaan membaca sejak dini lewat sesi 10 menit individual, Modul Baca Tulis, dan permainan huruf vokal konkret.",
    coverImage: "/images/activities/literasi-membaca-4.jpg",
    coverAlt:
      "Siswi TK Latansa tersenyum ceria di depan buku Modul Baca Tulis Latansa",
    coverCaption:
      "Sesi literasi membaca individual di kelas PG-TK Latansa Islamic School.",
    intro:
      "Banyak orang tua khawatir anak usia TK akan merasa terbebani jika mulai dikenalkan pada huruf dan bacaan. Di PG-TK Latansa Islamic School, pengenalan literasi dirancang bertahap, hangat, dan dekat dengan dunia bermain anak.",
    sections: [
      {
        heading: "Sesi 10 Menit Individual Bersama Guru Kelas",
        paragraphs: [
          "Setiap pagi setelah kedatangan dan absen mandiri, anak-anak mendapat giliran membaca secara individual selama sekitar 10 menit bersama guru kelas. Pendekatan satu per satu ini membuat guru memahami ritme belajar masing-masing anak tanpa membandingkannya dengan teman lain.",
          "Di setiap halaman Modul Baca Tulis, anak mulai dari pengenalan huruf vokal, suku kata sederhana seperti na-ni, pa-pi, atau la-li, hingga merangkai kalimat pendek. Setiap kemajuan diapresiasi langsung oleh guru dengan cap bintang dan pujian hangat.",
        ],
        photo: {
          src: "/images/activities/literasi-membaca-2.jpg",
          alt: "Siswa Latansa berseragam profesi Polisi Sahabat Anak saat sesi membaca",
          caption:
            "Antusiasme siswa membaca suku kata di hari seragam profesi.",
        },
      },
      {
        heading: "Mengenal Huruf Lewat Media Main Konkret",
        paragraphs: [
          "Selain buku modul, guru juga memadukan literasi dengan permainan konkret seperti mencocokkan huruf vokal a, i, u, e, o pada tutup botol berwarna dan stik es krim, serta menyusun nama sendiri saat absen pagi.",
          "Dengan cara ini, jari-jari tangan anak terlatih untuk persiapan menulis (motorik halus), sementara otak menangkap bentuk huruf dan bunyinya sebagai permainan yang menyenangkan.",
        ],
        photo: {
          src: "/images/activities/literasi-membaca-3.jpg",
          alt: "Siswi Latansa tersenyum setelah menyelesaikan latihan buku Mari Baca",
          caption:
            "Apresiasi bintang dari guru menumbuhkan rasa percaya diri anak saat membaca.",
        },
      },
    ],
    keyTakeaways: [
      "Pendampingan individual sesuai kecepatan belajar tiap anak, tanpa tekanan.",
      "Menggunakan Modul Baca Tulis terstruktur yang sudah termasuk dalam program TK A dan TK B.",
      "Dipadukan dengan permainan konkret (huruf vokal tutup botol, menulis nama sendiri, dan buku cerita).",
    ],
    relatedProgramHref: "/program#kindergarten",
    relatedProgramLabel: "Lihat Program Kindergarten TK A & TK B",
  },
  {
    slug: "manasik-haji-cilik-dan-pembiasaan-ibadah-harian",
    title:
      "Pembiasaan Ibadah Sejak Dini: Sholat Dhuha, Sedekah Jum'at hingga Manasik Haji Cilik",
    category: "Karakter Islami",
    readTime: "4 menit baca",
    dateLabel: "Nilai & Karakter Islami",
    excerpt:
      "Nilai-nilai Islam di Latansa bukan sekadar hafalan teori, melainkan dibiasakan setiap hari lewat Iqro, Sholat Dhuha, Shalat Dzuhur TK B, hingga praktik Manasik Haji.",
    coverImage: "/images/activities/manasik-haji.jpg",
    coverAlt:
      "Siswa-siswi TK Latansa mengenakan pakaian ihram saat Manasik Haji Cilik",
    coverCaption:
      "Praktik Manasik Haji Cilik PG-TK Latansa Islamic School bersama guru pendamping.",
    intro:
      "Visi Latansa Islamic School adalah membentuk generasi muslim yang Cerdas, Kreatif, Islami, dan Mandiri. Pembentukan karakter Islami pada anak usia dini paling efektif dilakukan melalui teladan dan pembiasaan rutin yang menyenangkan.",
    sections: [
      {
        heading: "Rutinitas Pagi: Iqro, Doa Harian, dan Sholat Dhuha",
        paragraphs: [
          "Berdasarkan jadwal harian di Parent's Handbook Latansa, pagi hari anak dimulai dengan pengenalan huruf hijaiyah melalui Iqro atau Tilawati. Setelah bermain bebas dan berbaris, seluruh siswa mengikuti doa bersama, murojaah surat pendek, serta Sholat Dhuha berjamaah.",
          "Khusus siswa TK B di Semester II, jam belajar berlangsung hingga Shalat Dzuhur berjamaah di sekolah agar anak terbiasa menjaga waktu shalat sebelum melangkah ke jenjang Sekolah Dasar.",
        ],
        photo: {
          src: "/images/activities/praktik-sholat.jpg",
          alt: "Anak-anak Latansa mempraktikkan gerakan sholat berjamaah bersama guru",
          caption:
            "Pembiasaan gerakan wudhu dan sholat berjamaah yang dibimbing dengan sabar.",
        },
      },
      {
        heading: "Empati Sosial di Jum'at Berkah dan Ramadhan Berbagi",
        paragraphs: [
          "Setiap hari Jum'at, anak-anak diajak membawa infaq terbaik untuk program Sedekah Jum'at, fokus murojaah hafalan hadits, doa pendek, dan menulis huruf hijaiyah. Saat bulan suci, sekolah mengadakan Ramadhan Berkah Lahir Batin berupa kegiatan berbagi dan santunan.",
          "Sementara pada agenda tahunan Manasik Haji Cilik, anak mengenakan pakaian ihram putih dan mempraktikkan thawaf serta sa'i secara visual sehingga rukun Islam kelima terasa nyata dalam ingatan mereka.",
        ],
        photo: {
          src: "/images/activities/ramadhan-berkah-yatim.jpg",
          alt: "Kegiatan Ramadhan Berkah Berbagi dan Santunan di Latansa Islamic School",
          caption:
            "Menumbuhkan kepedulian sosial sejak dini lewat Ramadhan Berkah dan Sedekah Jum'at.",
        },
      },
    ],
    keyTakeaways: [
      "Pembiasaan harian Iqro/Tilawati, Sholat Dhuha, Asmaul Husna, dan adab sehari-hari.",
      "Program khusus Jum'at fokus murojaah, hafalan hadits, doa pendek, dan Sedekah Jum'at.",
      "Pembiasaan Shalat Dzuhur berjamaah bagi siswa TK B serta Wisuda Hafalan Juz 30.",
    ],
    relatedProgramHref: "/tentang-kami",
    relatedProgramLabel: "Kenali Visi & Misi Latansa",
  },
  {
    slug: "kids-cooking-class-market-day-dan-roleplay-profesi",
    title:
      "Belajar Lewat Pengalaman Nyata: Kids Cooking Class, Market Day, dan Roleplay Profesi",
    category: "Pembelajaran",
    readTime: "4 menit baca",
    dateLabel: "Experiential Learning",
    excerpt:
      "Mengapa anak usia dini lebih cepat memahami konsep berhitung, warna, dan kerja sama saat mereka membuat mini pizza, berjualan di Market Day, atau berperan menjadi petani.",
    coverImage: "/images/activities/cooking-class-hd.jpg",
    coverAlt:
      "Anak-anak Latansa mengenakan celemek merah polkadot saat Kids Cooking Class",
    coverCaption:
      "Kids Cooking Class membuat mini pizza untuk melatih motorik halus dan kemandirian.",
    intro:
      "Anak usia 3 hingga 6 tahun belajar paling kuat ketika seluruh pancaindranya terlibat. Karena itu, kegiatan inti di Latansa rutin dikemas dalam proyek nyata dan permainan peran tematik.",
    sections: [
      {
        heading: "Kids Cooking Class: Melatih Motorik Halus dan Kemandirian",
        paragraphs: [
          "Dengan celemek dan topi koki merah polkadot, anak-anak mengoles saus, menata topping, dan mengikuti urutan langkah memasak sederhana seperti membuat mini pizza. Kegiatan ini melatih koordinasi tangan, kesabaran menunggu giliran, serta mengenal bahan makanan sehat.",
        ],
      },
      {
        heading: "Market Day: Pengenalan Numerasi dan Komunikasi",
        paragraphs: [
          "Pada kegiatan Market Day, kelas berubah menjadi pasar cilik. Sebagian anak berperan sebagai penjual yang menawarkan jajanan sehat, sementara yang lain menjadi pembeli. Anak belajar menyapa dengan santun, menghitung transaksi sederhana, dan melatih keberanian berbicara.",
        ],
        photo: {
          src: "/images/activities/market-day.jpg",
          alt: "Siswa-siswi Latansa berinteraksi sebagai penjual dan pembeli di Market Day",
          caption:
            "Belajar transaksi sederhana, antre, dan sopan santun melalui Market Day.",
        },
      },
      {
        heading: "Roleplay Profesi dan Eksperimen Sains di Kelas",
        paragraphs: [
          "Anak juga mengeksplorasi beragam profesi seperti petani lengkap dengan caping dan hasil kebun, polisi sahabat anak, hingga eksperimen sains sederhana mengamati sifat air, minyak, susu, dan pencampuran warna. Semua proses dirancang agar rasa ingin tahu anak terus menyala.",
        ],
        photo: {
          src: "/images/activities/petani-outdoor-hd.jpg",
          alt: "Anak-anak Latansa mengenakan caping petani pada kegiatan Roleplay Profesi Petani",
          caption:
            "Roleplay profesi petani mengenalkan asal bahan pangan dan rasa syukur.",
        },
      },
    ],
    keyTakeaways: [
      "Cooking Class, Market Day, dan Roleplay Profesi melatih motorik, bahasa, dan logika secara alami.",
      "Eksperimen sains sederhana menumbuhkan keberanian bertanya dan mengamati.",
      "Seluruh kegiatan selaras dengan Kurikulum PAUD Merdeka berbasis proyek.",
    ],
    relatedProgramHref: "/program#playgroup",
    relatedProgramLabel: "Lihat Program Playgroup (KB)",
  },
  {
    slug: "life-skill-dan-7-kebiasaan-anak-indonesia-hebat",
    title:
      "Melatih Kemandirian Anak: Life Skill Harian, Daycare 7 Aspek, dan 7 Kebiasaan Anak Hebat",
    category: "Kemandirian",
    readTime: "4 menit baca",
    dateLabel: "Kemandirian & Daycare",
    excerpt:
      "Mulai dari memakai sepatu sendiri, toilet training, gosok gigi setelah snack time, hingga penerapan 7 Kebiasaan Anak Indonesia Hebat di sekolah dan Daycare Latansa.",
    coverImage: "/images/activities/video-life-skill-sepatu.jpg",
    coverAlt:
      "Siswa-siswi TK Latansa berlatih memakai sepatu sendiri di teras kelas",
    coverCaption:
      "Latihan life skill memakai sepatu sendiri membangun rasa percaya diri anak.",
    intro:
      "Kemandirian (self-help skills) adalah salah satu bekal terpenting sebelum anak masuk Sekolah Dasar. Di PG-TK & Daycare Latansa, latihan kemandirian tidak diajarkan lewat ceramah, melainkan dibiasakan setiap hari.",
    sections: [
      {
        heading: "Kebiasaan Kecil yang Dilatih Setiap Hari di Sekolah",
        paragraphs: [
          "Dari membuka dan memakai sepatu sendiri di teras kelas, mencuci tangan sebelum dan sesudah makan bekal, gosok gigi bersama setelah snack time, merapikan mainan, hingga menyiram tanaman sebelum pulang. Hal-hal sederhana ini melatih anak bertanggung jawab atas dirinya sendiri.",
          "Di jenjang Playgroup dan Daycare, guru juga mendampingi proses toilet training dengan sabar dan konsisten bekerja sama dengan orang tua di rumah.",
        ],
        photo: {
          src: "/images/activities/pemeriksaan-gigi.jpg",
          alt: "Kegiatan pemeriksaan kesehatan dan gigi berkala bagi siswa Latansa",
          caption:
            "Pemeriksaan kesehatan dan gigi rutin menanamkan kebiasaan hidup bersih dan sehat.",
        },
      },
      {
        heading: "Stimulasi 7 Aspek Perkembangan di Daycare Latansa",
        paragraphs: [
          "Bagi Ayah dan Bunda yang bekerja, Daycare Latansa melayani usia 18 bulan hingga 7 tahun (Senin sampai Jum'at, pukul 06.20 hingga 17.30 WIB) dengan ruang tidur nyaman, area bermain terpantau CCTV, serta menu makan bergizi harian yang terjadwal.",
          "Pengasuhan Daycare mencakup 7 aspek stimulasi perkembangan: motorik kasar, motorik halus, kognitif, bicara aktif dan bahasa, sosial emosional, kreativitas seni, serta kemandirian tanpa ketergantungan gadget.",
        ],
        photo: {
          src: "/images/activities/daycare-pom-mini.jpg",
          alt: "Anak-anak Daycare Latansa bermain peran aktif di area bermain sekolah",
          caption:
            "Aktivitas bermain terarah di Daycare Latansa untuk stimulasi 7 aspek tumbuh kembang.",
        },
      },
    ],
    keyTakeaways: [
      "Menerapkan 7 Kebiasaan Anak Indonesia Hebat: bangun pagi, beribadah, berolahraga, makan bergizi, gemar belajar, bermasyarakat, dan tidur cepat.",
      "Latihan life skill harian: memakai sepatu sendiri, cuci tangan, gosok gigi, dan toilet training.",
      "Daycare Latansa menyediakan paket Bulanan dan Mingguan dengan pemantauan CCTV dan menu sehat.",
    ],
    relatedProgramHref: "/program#daycare",
    relatedProgramLabel: "Lihat Detail Program Daycare",
  },
  {
    slug: "outing-class-edu-train-dan-field-trip-tahunan",
    title:
      "Serunya Outing Class Latansa: Edu Train LRT, Outing Berenang hingga Field Trip Kuntum Farmfield",
    category: "Outing & Keluarga",
    readTime: "3 menit baca",
    dateLabel: "Outing & Field Trip",
    excerpt:
      "Belajar tidak berhenti di dinding kelas. Anak-anak Latansa diajak mengenal transportasi publik, berenang, dan berinteraksi dengan alam di Field Trip tahunan.",
    coverImage: "/images/activities/yt-field-trip-tahunan.jpg",
    coverAlt:
      "Foto bersama keluarga besar PG-TK dan Daycare Latansa di Kuntum Farmfield",
    coverCaption:
      "Field Trip tahunan PG-TK & Daycare Latansa Islamic School ke Kuntum Farmfield.",
    intro:
      "Pengalaman keluar kelas membuka wawasan anak tentang dunia nyata sekaligus melatih keberanian beradaptasi di lingkungan baru bersama teman dan guru.",
    sections: [
      {
        heading: "Edu Train: Mengenal Transportasi Publik LRT",
        paragraphs: [
          "Melalui program Edu Train, siswa-siswi Latansa merasakan langsung pengalaman naik transportasi umum LRT bersama teman sekelas. Anak belajar mengantre dengan tertib, menjaga barang bawaan, dan mengenal aturan keselamatan di ruang publik.",
        ],
        photo: {
          src: "/images/activities/edu-train-lrt.jpg",
          alt: "Siswa Latansa bersama guru dalam kegiatan Edu Train naik LRT",
          caption:
            "Pengalaman naik LRT melatih ketertiban dan wawasan transportasi publik.",
        },
      },
      {
        heading: "Outing Berenang dan Field Trip Tahunan",
        paragraphs: [
          "Selain olahraga rutin dan permainan motorik kasar seperti Animal's Walk di sekolah, siswa TK juga mengikuti agenda Outing Berenang (Kemang Pratama Regency) serta Field Trip tahunan seperti kunjungan edukatif ke Kuntum Farmfield untuk mengenal hewan ternak dan tanaman secara langsung.",
        ],
        photo: {
          src: "/images/activities/video-animals-walk-motorik.jpg",
          alt: "Siswa Latansa melompat di lintasan hula hoop pada kegiatan Animal's Walk",
          caption:
            "Kegiatan motorik kasar rutin di sekolah menjaga kebugaran dan fokus belajar anak.",
        },
      },
    ],
    keyTakeaways: [
      "Outing Class dan Outing Berenang sudah termasuk dalam paket program TK A dan TK B.",
      "Edu Train LRT mengenalkan anak pada ketertiban dan transportasi modern sejak dini.",
      "Field Trip tahunan mempererat kebersamaan siswa, guru, dan keluarga besar Latansa.",
    ],
    relatedProgramHref: "/kegiatan",
    relatedProgramLabel: "Buka Galeri Foto & Video Kegiatan",
  },
  {
    slug: "kolaborasi-orang-tua-parents-day-dan-trial-class",
    title:
      "Sinergi Orang Tua dan Sekolah: Parents Day, Pentas Seni Akhirussanah, dan Trial Class Sabtu",
    category: "Outing & Keluarga",
    readTime: "3 menit baca",
    dateLabel: "Keluarga & Pendaftaran",
    excerpt:
      "Di Latansa, orang tua adalah mitra tumbuh kembang anak. Simak keseruan Parents Day, Pentas Seni kelulusan, dan cara mengikuti Trial Class setiap Sabtu pukul 08.30 WIB.",
    coverImage: "/images/activities/parents-day.jpg",
    coverAlt:
      "Kegiatan Parents Day belajar profesi Apoteker bersama orang tua murid di kelas Latansa",
    coverCaption:
      "Parents Day menghadirkan orang tua sebagai guru tamu inspiratif di kelas.",
    intro:
      "Pendidikan anak usia dini berjalan paling optimal ketika rumah dan sekolah bergerak seirama. Latansa membuka ruang keterlibatan orang tua secara aktif sejak sebelum mendaftar hingga anak lulus ke Sekolah Dasar.",
    sections: [
      {
        heading: "Parents Day: Orang Tua Menjadi Guru Tamu Inspiratif",
        paragraphs: [
          "Melalui agenda Parents Day, Ayah atau Bunda diundang berbagi cerita profesi secara langsung di depan kelas, seperti mengenalkan profesi Apoteker dan cara menjaga kesehatan agar anak tidak takut minum obat. Anak merasa bangga melihat orang tuanya hadir dalam dunia belajar mereka.",
        ],
      },
      {
        heading: "Pentas Seni Akhirussanah dan Wisuda TK B",
        paragraphs: [
          "Menjelang kelulusan, seluruh siswa tampil percaya diri di panggung Pentas Seni Akhirussanah membawakan tarian Islami, persembahan lagu untuk Ibu, hingga Wisuda Hafalan Juz 30. Momen ini menjadi kenangan berharga sekaligus bukti perkembangan keberanian anak.",
        ],
        photo: {
          src: "/images/activities/pentas-seni-wisuda.jpg",
          alt: "Siswa-siswi TK Latansa tampil ceria di panggung Pentas Seni Akhirussanah",
          caption:
            "Keberanian tampil di panggung Pentas Seni Akhirussanah bersama Ayah dan Bunda.",
        },
      },
      {
        heading: "Ingin Melihat Suasana Kelas? Ikuti Trial Class Setiap Sabtu",
        paragraphs: [
          "Bagi Ayah dan Bunda yang sedang mencari PG, TK, atau Daycare di area Kemang Pratama, Rawalumbu, dan Bekasi, Latansa membuka kesempatan Trial Class setiap hari Sabtu pukul 08.30 WIB.",
          "Si kecil cukup memakai baju muslim bebas yang nyaman (anak perempuan memakai jilbab) dan membawa botol minuman sendiri agar dapat merasakan langsung kehangatan belajar di kelas Latansa.",
        ],
      },
    ],
    keyTakeaways: [
      "Parents Day membangun kedekatan emosional antara anak, orang tua, dan lingkungan sekolah.",
      "Pentas Seni Akhirussanah dan Graduation Party menjadi panggung percaya diri bagi setiap anak.",
      "Trial Class dibuka setiap hari Sabtu pukul 08.30 WIB dengan pendaftaran mudah via WhatsApp.",
    ],
    relatedProgramHref: "/ppdb",
    relatedProgramLabel: "Daftar Trial Class & Info SPMB",
  },
];

export function getArticleBySlug(slug: string): ArticleItem | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
