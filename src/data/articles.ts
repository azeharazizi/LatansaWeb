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
    slug: "literasi-membaca-10-menit",
    title: "Program Literasi 10 Menit: Melatih Anak Membaca Tanpa Tekanan",
    category: "Pembelajaran",
    readTime: "3 menit baca",
    dateLabel: "Literasi Harian",
    excerpt:
      "Guru kelas mendampingi setiap siswa membaca selama 10 menit menggunakan Modul Baca Tulis Latansa dengan apresiasi bintang di tiap halaman.",
    coverImage: "/images/activities/literasi-membaca-4.jpg",
    coverAlt:
      "Siswi TK Latansa tersenyum ceria di depan buku Modul Baca Tulis Latansa",
    coverCaption:
      "Sesi literasi membaca individual di kelas PG-TK Latansa Islamic School.",
    intro:
      "Banyak orang tua khawatir anak usia TK akan merasa terbebani saat mulai mengenal huruf. Di PG-TK Latansa Islamic School, pengenalan literasi dilakukan bertahap, hangat, dan mengikuti kecepatan masing-masing anak.",
    sections: [
      {
        heading: "Pendampingan Satu per Satu Selama 10 Menit",
        paragraphs: [
          "Setiap pagi setelah kedatangan dan absen mandiri, anak mendapat giliran membaca secara individual bersama guru kelas selama 10 menit. Pendekatan personal ini menjaga anak tetap nyaman tanpa merasa dibandingkan dengan teman lain.",
          "Di buku Modul Baca Tulis, anak belajar dari huruf vokal, suku kata sederhana seperti na-ni dan pa-pi, hingga kalimat pendek. Setiap kemajuan langsung diapresiasi guru lewat cap bintang dan pujian hangat.",
        ],
        photo: {
          src: "/images/activities/literasi-membaca-2.jpg",
          alt: "Siswa Latansa berseragam profesi Polisi Sahabat Anak saat sesi membaca",
          caption: "Siswa antusias membaca suku kata di hari seragam profesi.",
        },
      },
      {
        heading: "Media Main Konkret untuk Mengenal Huruf",
        paragraphs: [
          "Selain modul cetak, guru memadukan literasi dengan permainan konkret seperti mencocokkan huruf vokal a, i, u, e, o pada tutup botol berwarna dan stik es krim, serta latihan menulis nama sendiri saat absen pagi.",
        ],
        photo: {
          src: "/images/activities/literasi-membaca-3.jpg",
          alt: "Siswi Latansa tersenyum setelah menyelesaikan latihan buku Mari Baca",
          caption:
            "Cap bintang dari guru menumbuhkan kepercayaan diri anak saat membaca.",
        },
      },
    ],
    keyTakeaways: [
      "Pendampingan individual 10 menit sesuai ritme belajar tiap anak.",
      "Modul Baca Tulis sudah termasuk dalam paket program TK A dan TK B.",
      "Dipadukan dengan permainan konkret agar belajar membaca terasa ringan.",
    ],
    relatedProgramHref: "/program#kindergarten",
    relatedProgramLabel: "Lihat Program Kindergarten TK A & TK B",
  },
  {
    slug: "kids-cooking-class-mini-pizza",
    title: "Kids Cooking Class: Belajar Mandiri Lewat Membuat Mini Pizza",
    category: "Pembelajaran",
    readTime: "3 menit baca",
    dateLabel: "Kreativitas & Motorik",
    excerpt:
      "Mengenakan celemek dan topi koki merah polkadot, anak-anak mengolah sendiri mini pizza untuk melatih motorik halus dan mengikuti instruksi bertahap.",
    coverImage: "/images/activities/cooking-class-hd.jpg",
    coverAlt:
      "Anak-anak Latansa mengenakan celemek merah polkadot saat Kids Cooking Class",
    coverCaption:
      "Siswa Latansa tampil ceria dengan celemek dan topi koki saat Kids Cooking Class.",
    intro:
      "Memasak bersama menjadi salah satu kegiatan favorit siswa Playgroup dan TK di Latansa. Melalui aktivitas mengolah makanan sederhana, anak belajar langsung dengan seluruh pancaindranya.",
    sections: [
      {
        heading: "Melatih Koordinasi Jari dan Urutan Langkah",
        paragraphs: [
          "Saat membuat mini pizza, anak belajar mengoles saus dengan sendok, menata potongan topping, dan menaburkan keju secara mandiri. Gerakan kecil ini melatih kelenturan jari (motorik halus) yang sangat membantu kesiapan menulis.",
          "Guru juga membimbing anak mengikuti urutan langkah dari awal hingga selesai, mencuci tangan sebelum memulai, serta menunggu giliran dengan sabar bersama teman satu meja.",
        ],
      },
      {
        heading: "Mengenal Bahan Makanan Sehat",
        paragraphs: [
          "Anak-anak diajak menyebutkan warna, tekstur, dan rasa dari bahan yang mereka gunakan. Pengalaman langsung ini sering membuat anak lebih antusias mencicipi makanan bergizi hasil karya tangannya sendiri.",
        ],
      },
    ],
    keyTakeaways: [
      "Kids Cooking Class sudah termasuk dalam program Playgroup, TK A, dan TK B.",
      "Mengasah motorik halus, kesabaran antre, dan kemandirian mengikuti instruksi.",
      "Menumbuhkan rasa bangga saat menikmati hasil olahan sendiri.",
    ],
    relatedProgramHref: "/program#playgroup",
    relatedProgramLabel: "Lihat Program Playgroup (KB)",
  },
  {
    slug: "market-day-pasar-cilik",
    title: "Market Day Latansa: Melatih Berhitung, Antre, dan Berani Berbicara",
    category: "Pembelajaran",
    readTime: "3 menit baca",
    dateLabel: "Numerasi & Sosial",
    excerpt:
      "Kelas berubah menjadi pasar cilik tempat anak bergantian menjadi penjual dan pembeli untuk belajar menyapa santun serta menghitung transaksi sederhana.",
    coverImage: "/images/activities/market-day.jpg",
    coverAlt:
      "Siswa-siswi Latansa berinteraksi sebagai penjual dan pembeli di Market Day",
    coverCaption:
      "Suasana seru transaksi jual beli anak-anak pada kegiatan Market Day Latansa.",
    intro:
      "Market Day memberi anak pengalaman nyata tentang bagaimana berinteraksi di lingkungan sosial sekaligus mempraktikkan konsep berhitung sederhana dengan cara yang menyenangkan.",
    sections: [
      {
        heading: "Belajar Berkomunikasi dan Mengantre Tertib",
        paragraphs: [
          "Dalam kegiatan Market Day, sebagian siswa bertugas di meja jualan menawarkan jajanan sehat, sementara teman lainnya datang sebagai pembeli. Anak dilatih mengucapkan salam, menyebutkan barang yang dipilih, dan mengucapkan terima kasih.",
          "Proses antre di depan meja jualan juga melatih kontrol diri serta menghargai giliran teman.",
        ],
      },
      {
        heading: "Pengenalan Konsep Angka dan Nilai Tukar",
        paragraphs: [
          "Dengan pendampingan guru, anak mulai mengenal konsep jumlah dan nilai uang secara sederhana. Belajar berhitung lewat praktik jual beli membuat angka terasa dekat dengan kehidupan sehari-hari.",
        ],
      },
    ],
    keyTakeaways: [
      "Melatih keberanian berbicara, menyapa dengan sopan, dan menunggu giliran.",
      "Mengenalkan konsep berhitung dan nilai tukar secara konkret.",
      "Menumbuhkan rasa percaya diri anak saat berinteraksi dengan teman sekelas.",
    ],
    relatedProgramHref: "/program#kindergarten",
    relatedProgramLabel: "Lihat Program Kindergarten TK A & TK B",
  },
  {
    slug: "roleplay-profesi-petani",
    title: "Roleplay Profesi Petani: Mengenal Alam dan Menghargai Makanan",
    category: "Pembelajaran",
    readTime: "3 menit baca",
    dateLabel: "Bermain Peran Tematik",
    excerpt:
      "Lengkap dengan caping petani, anak-anak mengenal proses menanam dan memanen hasil bumi agar tumbuh rasa syukur terhadap makanan sehari-hari.",
    coverImage: "/images/activities/petani-outdoor-hd.jpg",
    coverAlt:
      "Anak-anak Latansa mengenakan caping petani pada kegiatan Roleplay Profesi Petani",
    coverCaption:
      "Keceriaan siswa Latansa mengenakan caping dalam Roleplay Profesi Petani.",
    intro:
      "Bermain peran membantu anak memahami profesi di sekitar mereka secara utuh. Pada tema profesi petani, anak diajak merasakan langsung semangat bekerja di luar ruangan sambil mengenal asal bahan pangan.",
    sections: [
      {
        heading: "Mengenal Asal Makanan yang Kita Makan",
        paragraphs: [
          "Mengenakan caping di area outdoor sekolah, anak-anak belajar bahwa nasi, sayur, dan buah berasal dari kerja keras para petani. Guru mengajak anak bercerita tentang tanaman dan pentingnya merawat tumbuhan.",
          "Kegiatan ini selaras dengan pembiasaan harian di Latansa, di mana anak juga rutin menyiram tanaman sekolah sebelum pulang.",
        ],
      },
    ],
    keyTakeaways: [
      "Mengenalkan beragam profesi nyata dengan cara bermain peran yang berkesan.",
      "Menanamkan rasa syukur dan kebiasaan menghargai makanan sejak dini.",
      "Mengajak anak aktif bergerak di area outdoor sekolah yang aman.",
    ],
    relatedProgramHref: "/kegiatan",
    relatedProgramLabel: "Lihat Dokumentasi di Galeri",
  },
  {
    slug: "eksperimen-sains-dan-warna",
    title: "Eksperimen Sains dan Eksplorasi Warna di Kelas TK A",
    category: "Pembelajaran",
    readTime: "3 menit baca",
    dateLabel: "Sains Anak Usia Dini",
    excerpt:
      "Siswa TK A mengamati langsung sifat air, minyak, susu, dan pencampuran warna memakai pipet untuk melatih rasa ingin tahu ilmiah.",
    coverImage: "/images/activities/video-eksperimen-sains-tka.jpg",
    coverAlt:
      "Siswa kelas TK A Yusuf mengamati bahan eksperimen sains air, minyak, dan susu",
    coverCaption:
      "Antusiasme siswa kelas TK A Yusuf saat melakukan eksperimen sains di kelas.",
    intro:
      "Rasa ingin tahu adalah modal utama anak untuk mencintai proses belajar. Di kelas TK A Latansa, pengenalan sains dilakukan lewat percobaan sederhana dengan bahan aman yang ada di rumah.",
    sections: [
      {
        heading: "Mengamati Air, Minyak, Susu, dan Pewarna",
        paragraphs: [
          "Menggunakan pipet tetes, anak-anak mencampurkan tetesan warna ke dalam air, susu, dan minyak. Mereka mengamati sendiri mengapa minyak dan air tidak menyatu serta perubahan pola warna yang muncul.",
          "Selain melatih cara berpikir sebab-akibat, menekan dan melepas pipet juga sangat baik untuk memperkuat otot jari tangan.",
        ],
        photo: {
          src: "/images/activities/video-eksperimen-warna.jpg",
          alt: "Kegiatan Eksperimen Eksplorasi Warna siswa TK Latansa",
          caption:
            "Eksplorasi warna mengenalkan warna primer dan hasil pencampurannya.",
        },
      },
    ],
    keyTakeaways: [
      "Menumbuhkan keberanian bertanya, mengamati, dan menceritakan hasil percobaan.",
      "Menggunakan bahan aman sehari-hari dengan pendampingan penuh guru kelas.",
      "Melatih motorik halus melalui penggunaan pipet dan alat percobaan anak.",
    ],
    relatedProgramHref: "/program#kindergarten",
    relatedProgramLabel: "Lihat Program TK A",
  },
  {
    slug: "english-day-kosakata-ceria",
    title: "English Day: Mengenal Kosakata Bahasa Inggris Lewat Lagu Ceria",
    category: "Pembelajaran",
    readTime: "2 menit baca",
    dateLabel: "Bahasa Inggris Dini",
    excerpt:
      "Dalam jadwal rutin English Day, anak mengenal kosakata makanan, minuman, dan angka Bahasa Inggris lewat nyanyian serta gerak yang mudah diingat.",
    coverImage: "/images/activities/video-english-day-foods.jpg",
    coverAlt:
      "Siswa-siswi Latansa bernyanyi kosakata makanan dan minuman dalam kegiatan English Day",
    coverCaption:
      "Siswa Latansa menyanyikan kosakata Foods and Drinks pada sesi English Day.",
    intro:
      "Pengenalan Bahasa Inggris sejak usia TK di Latansa dirancang ringan dan akrab dengan telinga anak. Anak tidak diminta menghafal kamus, melainkan diajak bernyanyi dan berinteraksi bersama.",
    sections: [
      {
        heading: "Belajar Kosakata Sehari-hari Sambil Bernyanyi",
        paragraphs: [
          "Pada sesi English Day (terjadwal pukul 10.20 hingga 10.45 WIB bersama Komputer Kids di Parent's Handbook), guru mengenalkan kosakata dekat dengan keseharian anak seperti nama makanan (rice, noodle, fried rice, fried chicken), warna, dan berhitung 1 sampai 10.",
          "Metode lagu membuat pelafalan anak berkembang natural sekaligus melatih keberanian bersuara di depan teman sekelas.",
        ],
      },
    ],
    keyTakeaways: [
      "Bagian dari jadwal rutin mingguan siswa Kindergarten TK A dan TK B.",
      "Menggunakan lagu, gerak, dan modul Bahasa Inggris yang ramah anak.",
      "Membangun rasa akrab dan percaya diri mendengar serta melafalkan Bahasa Inggris.",
    ],
    relatedProgramHref: "/program#kindergarten",
    relatedProgramLabel: "Lihat Jadwal Harian TK A & TK B",
  },
  {
    slug: "manasik-haji-cilik",
    title: "Praktik Manasik Haji Cilik: Mengenal Rukun Islam Kelima Sejak Dini",
    category: "Karakter Islami",
    readTime: "3 menit baca",
    dateLabel: "Agenda Tahunan Islami",
    excerpt:
      "Mengenakan kain ihram putih di area miniatur Ka'bah, siswa Latansa mempraktikkan talbiyah, thawaf, dan sa'i secara langsung bersama guru.",
    coverImage: "/images/activities/manasik-haji.jpg",
    coverAlt:
      "Siswa-siswi TK Latansa mengenakan pakaian ihram saat Manasik Haji Cilik",
    coverCaption:
      "Praktik Manasik Haji Cilik PG-TK Latansa Islamic School di depan miniatur Ka'bah.",
    intro:
      "Agenda tahunan Manasik Haji Cilik menjadi momen yang selalu dinantikan siswa dan orang tua. Anak-anak mengenal rukun Islam kelima melalui pengalaman visual yang tertanam kuat dalam ingatan mereka.",
    sections: [
      {
        heading: "Mempraktikkan Rangkaian Ibadah Haji Secara Visual",
        paragraphs: [
          "Dengan mengenakan pakaian ihram putih, siswa-siswi Latansa mengikuti barisan tertib sambil melafalkan talbiyah, mengelilingi miniatur Ka'bah (thawaf), dan mempraktikkan sa'i bersama guru pendamping.",
          "Pengalaman nyata ini melatih kesabaran, kekompakan, serta menumbuhkan kecintaan terhadap syiar Islam sejak usia dini.",
        ],
      },
    ],
    keyTakeaways: [
      "Mengenalkan rukun Islam kelima dengan cara visual yang mudah dipahami anak.",
      "Melatih ketertiban barisan, kesabaran, dan kekompakan di ruang terbuka.",
      "Menjadi salah satu agenda unggulan tahunan PG-TK Latansa Islamic School.",
    ],
    relatedProgramHref: "/tentang-kami",
    relatedProgramLabel: "Kenali Visi & Misi Latansa",
  },
  {
    slug: "pembiasaan-sholat-dhuha-dan-dzuhur",
    title: "Pembiasaan Ibadah Harian: Iqro, Sholat Dhuha, dan Shalat Dzuhur",
    category: "Karakter Islami",
    readTime: "3 menit baca",
    dateLabel: "Karakter Islami Harian",
    excerpt:
      "Setiap hari di Latansa dimulai dengan Iqro, doa bersama, murojaah surat pendek, dan Sholat Dhuha, ditambah Shalat Dzuhur berjamaah bagi siswa TK B.",
    coverImage: "/images/activities/praktik-sholat.jpg",
    coverAlt:
      "Anak-anak Latansa mempraktikkan gerakan sholat berjamaah bersama guru",
    coverCaption:
      "Pembiasaan gerakan wudhu dan sholat berjamaah yang dibimbing dengan sabar.",
    intro:
      "Karakter Islami tumbuh paling kuat dari kebiasaan kecil yang dilakukan berulang setiap hari. Di Latansa, pembiasaan ibadah menjadi bagian utuh dari jadwal pagi hingga pulang sekolah.",
    sections: [
      {
        heading: "Alur Ibadah Pagi Sesuai Parent's Handbook",
        paragraphs: [
          "Pagi hari dimulai dari pengenalan huruf hijaiyah melalui Iqro atau Tilawati saat kedatangan siswa. Setelah bermain bebas dan ikrar pagi, seluruh kelas mengikuti Sholat Dhuha berjamaah dan murojaah surat pendek.",
          "Khusus hari Jum'at, kegiatan difokuskan pada murojaah hafalan hadits, doa harian, dan menulis huruf hijaiyah.",
        ],
      },
      {
        heading: "Pembiasaan Shalat Dzuhur Berjamaah di TK B",
        paragraphs: [
          "Memasuki Semester II di jenjang TK B, jam sekolah berlangsung hingga pukul 12.20 WIB agar anak terbiasa berwudhu dan melaksanakan Shalat Dzuhur berjamaah di sekolah sebagai bekal menuju Sekolah Dasar.",
        ],
      },
    ],
    keyTakeaways: [
      "Iqro/Tilawati, doa harian, murojaah, dan Sholat Dhuha dilakukan rutin setiap hari.",
      "Siswa TK B dibiasakan Shalat Dzuhur berjamaah di sekolah pada Semester II.",
      "Dibimbing guru dengan pendekatan lembut agar anak mencintai ibadah.",
    ],
    relatedProgramHref: "/program#kindergarten",
    relatedProgramLabel: "Lihat Jadwal Ibadah di Halaman Program",
  },
  {
    slug: "ramadhan-berkah-dan-sedekah-jumat",
    title: "Ramadhan Berkah dan Sedekah Jum'at: Menumbuhkan Empati Sejak Kecil",
    category: "Karakter Islami",
    readTime: "3 menit baca",
    dateLabel: "Kepedulian Sosial",
    excerpt:
      "Melalui Sedekah Jum'at mingguan dan kegiatan Ramadhan Berkah Lahir Batin, anak dibiasakan berbagi dan peduli terhadap sesama.",
    coverImage: "/images/activities/ramadhan-berkah-yatim.jpg",
    coverAlt:
      "Kegiatan Ramadhan Berkah Berbagi dan Santunan di Latansa Islamic School",
    coverCaption:
      "Kebersamaan siswa, guru, dan keluarga besar Latansa dalam Ramadhan Berkah.",
    intro:
      "Kecerdasan emosional dan kepedulian sosial perlu ditumbuhkan sejak usia dini. Latansa membiasakan anak untuk gemar berbagi melalui rutinitas mingguan maupun momen bulan suci Ramadhan.",
    sections: [
      {
        heading: "Sedekah Jum'at dan Semangat Berbagi di Ramadhan",
        paragraphs: [
          "Setiap hari Jum'at, anak-anak membawa infaq terbaik mereka untuk dimasukkan sendiri ke kotak Sedekah Jum'at. Kebiasaan sederhana ini mengajarkan bahwa berbagi adalah hal yang menggembirakan.",
          "Saat Ramadhan, sekolah menggelar Ramadhan Berkah Lahir Batin berupa kegiatan berbagi dan santunan sehingga anak merasakan langsung kebahagiaan membantu orang lain.",
        ],
      },
    ],
    keyTakeaways: [
      "Sedekah Jum'at melatih keikhlasan dan kepedulian anak setiap pekan.",
      "Ramadhan Berkah menghadirkan praktik berbagi dan santunan secara langsung.",
      "Memperkuat sinergi pendidikan akhlak antara sekolah dan orang tua.",
    ],
    relatedProgramHref: "/kegiatan",
    relatedProgramLabel: "Lihat Dokumentasi Kegiatan Islami",
  },
  {
    slug: "life-skill-memakai-sepatu-sendiri",
    title: "Life Skill Harian: Melatih Anak Memakai Sepatu Sendiri",
    category: "Kemandirian",
    readTime: "3 menit baca",
    dateLabel: "Kemandirian (Self-Help)",
    excerpt:
      "Di teras kelas Latansa, anak dibiasakan melepas, merapikan, dan memasang sepatu sendiri untuk membangun rasa percaya diri sejak dini.",
    coverImage: "/images/activities/video-life-skill-sepatu.jpg",
    coverAlt:
      "Siswa-siswi TK Latansa berlatih memakai sepatu sendiri di teras kelas",
    coverCaption:
      "Latihan life skill memakai sepatu sendiri bersama teman sekelas di teras sekolah.",
    intro:
      "Salah satu visi utama Latansa adalah membentuk anak yang mandiri. Kemandirian anak usia dini dimulai dari hal yang dekat dengan rutinitas harian mereka di sekolah.",
    sections: [
      {
        heading: "Langkah Kecil yang Membangun Rasa Percaya Diri",
        paragraphs: [
          "Saat datang dan pulang sekolah, guru memberi kesempatan kepada anak untuk duduk rapi di teras, mencari sepatunya sendiri di rak, lalu memasangnya perlahan tanpa terburu-buru.",
          "Selain memakai sepatu, rutinitas life skill lain yang dibiasakan setiap hari adalah mencuci tangan sebelum makan, gosok gigi setelah snack time, merapikan alat main, serta toilet training bertahap di Playgroup.",
        ],
      },
    ],
    keyTakeaways: [
      "Melatih kesabaran, koordinasi tangan, dan tanggung jawab terhadap barang pribadi.",
      "Anak merasa bangga dan percaya diri saat berhasil melakukannya sendiri.",
      "Mendukung penerapan 7 Kebiasaan Anak Indonesia Hebat sejak usia prasekolah.",
    ],
    relatedProgramHref: "/program",
    relatedProgramLabel: "Lihat Semua Jenjang Program",
  },
  {
    slug: "daycare-stimulasi-7-aspek",
    title: "Daycare Latansa: Pengasuhan Penuh Kasih dan Stimulasi 7 Aspek Anak",
    category: "Kemandirian",
    readTime: "3 menit baca",
    dateLabel: "Layanan Daycare",
    excerpt:
      "Melayani usia 18 bulan hingga 7 tahun pukul 06.20–17.30 WIB dengan menu makan bergizi, ruang tidur ber-CCTV, dan stimulasi 7 aspek tumbuh kembang.",
    coverImage: "/images/activities/daycare-pom-mini.jpg",
    coverAlt:
      "Anak-anak Daycare Latansa bermain peran aktif di area bermain sekolah",
    coverCaption:
      "Aktivitas bermain terarah di Daycare Latansa untuk stimulasi tumbuh kembang anak.",
    intro:
      "Bagi Ayah dan Bunda yang bekerja, memilih tempat pengasuhan yang aman, hangat, dan mendidik adalah prioritas utama. Daycare Latansa hadir dengan pilihan Paket Bulanan dan Mingguan.",
    sections: [
      {
        heading: "7 Aspek Stimulasi Tanpa Ketergantungan Gadget",
        paragraphs: [
          "Di Daycare Latansa, waktu anak diisi dengan kegiatan terarah yang merangsang 7 aspek perkembangan: motorik kasar, motorik halus, kognitif, bicara aktif dan bahasa, sosial emosional, kreativitas seni, serta kemandirian.",
          "Pembiasaan Islami seperti Iqro/Tilawati, Sholat Dhuha, Asmaul Husna, dan adab makan juga ditanamkan dengan suasana kekeluargaan.",
        ],
        photo: {
          src: "/images/activities/pemeriksaan-gigi.jpg",
          alt: "Kegiatan pemeriksaan kesehatan dan gigi berkala bagi siswa Latansa",
          caption:
            "Pemeriksaan kesehatan dan timbangan berat badan dilakukan rutin setiap bulan.",
        },
      },
      {
        heading: "Menu Makan Sehat dan Lingkungan Terpantau CCTV",
        paragraphs: [
          "Anak mendapatkan menu makan sehat dan bergizi terjadwal dari Senin hingga Jum'at (seperti sop ayam, semur telur tahu, capcay sayur, sop ikan, hingga bubur kacang hijau) serta ruang istirahat nyaman yang terpantau CCTV.",
        ],
      },
    ],
    keyTakeaways: [
      "Jam layanan Senin–Jum'at pukul 06.20–17.30 WIB (Paket Bulanan & Mingguan).",
      "Mencakup menu makan bergizi, ruang tidur nyaman, CCTV, dan pemeriksaan bulanan.",
      "Kontak konsultasi langsung bersama Bunda Ifa dan Bunda Anna.",
    ],
    relatedProgramHref: "/program#daycare",
    relatedProgramLabel: "Lihat Detail & Biaya Daycare",
  },
  {
    slug: "animals-walk-motorik-kasar",
    title: "Animal's Walk: Melatih Keseimbangan dan Motorik Kasar Anak",
    category: "Kemandirian",
    readTime: "2 menit baca",
    dateLabel: "Motorik Kasar",
    excerpt:
      "Melompat dan bergerak menirukan gerakan hewan melewati lintasan hula hoop untuk menyalurkan energi aktif sekaligus memperkuat otot anak.",
    coverImage: "/images/activities/video-animals-walk-motorik.jpg",
    coverAlt:
      "Siswa Latansa berseragam olahraga hijau melompat di lintasan hula hoop",
    coverCaption:
      "Keseruan kegiatan Animal's Walk untuk stimulasi motorik kasar anak.",
    intro:
      "Sebelum masuk ke kegiatan fokus di dalam kelas, anak usia dini perlu menyalurkan energi fisiknya secara terarah. Permainan gerak seperti Animal's Walk membuat olahraga terasa seperti petualangan seru.",
    sections: [
      {
        heading: "Bergerak Aktif Agar Lebih Fokus Saat Belajar",
        paragraphs: [
          "Dalam kegiatan Animal's Walk, anak-anak berseragam olahraga hijau merangkak dan melompat menirukan gerakan hewan melewati deretan lingkaran hula hoop. Aktivitas ini melatih keseimbangan tubuh, kekuatan kaki, serta koordinasi mata dan gerak.",
          "Setelah kebutuhan gerak terpenuhi, anak cenderung lebih tenang, ceria, dan siap menyimak kegiatan inti di kelas.",
        ],
      },
    ],
    keyTakeaways: [
      "Memperkuat otot kaki, kelincahan, dan keseimbangan tubuh anak.",
      "Menyalurkan energi aktif secara positif sebelum sesi belajar di kelas.",
      "Tersedia juga dokumentasi videonya di halaman Galeri Latansa.",
    ],
    relatedProgramHref: "/kegiatan",
    relatedProgramLabel: "Tonton Video Animal's Walk di Galeri",
  },
  {
    slug: "field-trip-kuntum-farmfield",
    title: "Field Trip Tahunan ke Kuntum Farmfield Bersama Keluarga Latansa",
    category: "Outing & Keluarga",
    readTime: "3 menit baca",
    dateLabel: "Field Trip Tahunan",
    excerpt:
      "Belajar langsung di alam terbuka, berinteraksi dengan hewan ternak, dan mempererat kebersamaan siswa, guru, serta orang tua di Kuntum Farmfield.",
    coverImage: "/images/activities/yt-field-trip-tahunan.jpg",
    coverAlt:
      "Foto bersama keluarga besar PG-TK dan Daycare Latansa di Kuntum Farmfield",
    coverCaption:
      "Keluarga besar PG-TK & Daycare Latansa Islamic School di Kuntum Farmfield.",
    intro:
      "Agenda Field Trip tahunan menjadi salah satu pengalaman paling berkesan bagi siswa Latansa. Anak-anak keluar dari rutinitas kelas untuk menjelajahi alam terbuka bersama teman dan keluarga.",
    sections: [
      {
        heading: "Eksplorasi Alam dan Kebersamaan Orang Tua",
        paragraphs: [
          "Di Kuntum Farmfield, siswa mengenal berbagai hewan ternak, tanaman, serta aktivitas luar ruang yang aman untuk anak usia dini. Kehadiran Ayah dan Bunda dalam perjalanan ini juga mempererat silaturahmi antar keluarga besar Latansa.",
          "Dokumentasi lengkap Field Trip ini juga dapat ditonton langsung melalui video YouTube resmi Latansa di Beranda maupun halaman Galeri.",
        ],
      },
    ],
    keyTakeaways: [
      "Memperluas wawasan anak tentang alam, hewan, dan lingkungan terbuka.",
      "Mempererat kedekatan antara siswa, guru, dan sesama orang tua murid.",
      "Tersedia dokumentasi video resmi di kanal YouTube @pg-tkdaycarelatansa.",
    ],
    relatedProgramHref: "/kegiatan",
    relatedProgramLabel: "Tonton Video Field Trip di Galeri",
  },
  {
    slug: "edu-train-lrt-transportasi-publik",
    title: "Edu Train LRT: Belajar Tertib dan Mengenal Transportasi Publik",
    category: "Outing & Keluarga",
    readTime: "2 menit baca",
    dateLabel: "Outing Class",
    excerpt:
      "Pengalaman seru siswa Latansa naik kereta LRT bersama guru untuk belajar antre tertib, menjaga barang bawaan, dan mengenal transportasi modern.",
    coverImage: "/images/activities/edu-train-lrt.jpg",
    coverAlt: "Siswa Latansa bersama guru dalam kegiatan Edu Train naik LRT",
    coverCaption:
      "Keceriaan siswa Latansa mengikuti kegiatan Outing Class Edu Train LRT.",
    intro:
      "Mengenalkan aturan di ruang publik akan jauh lebih mudah dipahami ketika anak mengalaminya langsung. Melalui Edu Train LRT, siswa Latansa merasakan serunya perjalanan dengan transportasi umum modern.",
    sections: [
      {
        heading: "Praktik Disiplin dan Keselamatan di Ruang Publik",
        paragraphs: [
          "Didampingi penuh oleh para guru, anak-anak belajar berjalan dalam barisan rapi di stasiun, menunggu kereta di belakang garis aman, duduk tertib di dalam gerbong, serta menikmati pemandangan kota dari jalur LRT.",
          "Pengalaman nyata ini melatih kemandirian sekaligus memperkaya kosakata anak tentang alat transportasi.",
        ],
      },
    ],
    keyTakeaways: [
      "Outing Class sudah termasuk dalam paket pendidikan Playgroup, TK A, dan TK B.",
      "Melatih ketertiban antre, kedisiplinan, dan keberanian anak di tempat umum.",
      "Selalu dilaksanakan dengan pendampingan ketat dari guru-guru Latansa.",
    ],
    relatedProgramHref: "/program#playgroup",
    relatedProgramLabel: "Lihat Program Outing Class",
  },
  {
    slug: "parents-day-guru-tamu",
    title: "Parents Day: Menghadirkan Ayah dan Bunda Sebagai Guru Tamu",
    category: "Outing & Keluarga",
    readTime: "3 menit baca",
    dateLabel: "Kolaborasi Orang Tua",
    excerpt:
      "Orang tua berbagi cerita profesi langsung di kelas, seperti pengenalan profesi Apoteker agar anak berani menjaga kesehatan dan tidak takut minum obat.",
    coverImage: "/images/activities/parents-day.jpg",
    coverAlt:
      "Kegiatan Parents Day belajar profesi Apoteker bersama orang tua murid di kelas Latansa",
    coverCaption:
      "Parents Day menghadirkan orang tua murid berbagi ilmu profesi di depan kelas.",
    intro:
      "Pendidikan anak usia dini berjalan optimal ketika orang tua dan sekolah saling mendukung. Melalui Parents Day, Latansa membuka ruang bagi Ayah dan Bunda untuk hadir langsung sebagai guru tamu.",
    sections: [
      {
        heading: "Belajar Profesi Nyata dari Orang Tua Sendiri",
        paragraphs: [
          "Salah satu sesi Parents Day yang berkesan adalah kehadiran Ayah Salsa yang memperkenalkan profesi Apoteker dengan alat peraga sederhana. Anak-anak jadi paham cara menjaga kesehatan dan tidak lagi takut saat harus minum obat.",
          "Anak juga merasa bangga melihat orang tuanya terlibat aktif di kelas bersama teman-temannya.",
        ],
      },
    ],
    keyTakeaways: [
      "Memperkuat kolaborasi hangat antara keluarga dan guru kelas.",
      "Memberi anak wawasan langsung tentang beragam profesi dari narasumber nyata.",
      "Meningkatkan rasa bangga dan kepercayaan diri anak di lingkungan sekolah.",
    ],
    relatedProgramHref: "/ppdb",
    relatedProgramLabel: "Info Trial Class Sabtu & Pendaftaran",
  },
  {
    slug: "pentas-seni-akhirussanah-tk-b",
    title: "Pentas Seni Akhirussanah dan Wisuda Hafalan Juz 30 TK B",
    category: "Outing & Keluarga",
    readTime: "3 menit baca",
    dateLabel: "Acara Kelulusan",
    excerpt:
      "Panggung perayaan kelulusan siswa TK B menampilkan Tarian Assalamu'alaikum, persembahan lagu untuk Ibu, hingga Wisuda Hafalan Juz 30.",
    coverImage: "/images/activities/pentas-seni-wisuda.jpg",
    coverAlt:
      "Siswa-siswi TK Latansa tampil ceria di panggung Pentas Seni Akhirussanah",
    coverCaption:
      "Keberanian siswa Latansa tampil di panggung Pentas Seni Akhirussanah.",
    intro:
      "Menjelang melangkah ke Sekolah Dasar, setiap siswa TK B merayakan pencapaiannya dalam Pentas Seni Akhirussanah dan Graduation Party bersama seluruh keluarga besar Latansa.",
    sections: [
      {
        heading: "Panggung Keberanian, Seni, dan Hafalan Al-Qur'an",
        paragraphs: [
          "Anak-anak tampil percaya diri membawakan beragam penampilan seperti Tarian Assalamu'alaikum, persembahan lagu untuk Ibu dengan kostum kreatif, hingga momen haru Wisuda Hafalan Juz 30.",
          "Acara ini menjadi kenangan berharga bagi Ayah dan Bunda sekaligus bukti nyata perkembangan kemandirian dan keberanian anak selama bersekolah di Latansa.",
        ],
        photo: {
          src: "/images/activities/yt-tarian-assalamualaikum.jpg",
          alt: "Siswi TK Latansa menampilkan Tarian Assalamu'alaikum di Graduation Party",
          caption:
            "Penampilan kompak Tarian Assalamu'alaikum oleh siswi TK Latansa.",
        },
      },
    ],
    keyTakeaways: [
      "Mengasah kepercayaan diri tampil di depan umum melalui seni tari, musik, dan puisi.",
      "Merayakan capaian hafalan surat pendek dalam Wisuda Juz 30.",
      "Tersedia dokumentasi videonya di halaman Galeri dan kanal YouTube resmi Latansa.",
    ],
    relatedProgramHref: "/ppdb",
    relatedProgramLabel: "Daftar SPMB TA 2027/2028",
  },
];

export function getArticleBySlug(slug: string): ArticleItem | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
