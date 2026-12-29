export type ActivityCategory =
  | "Thematic Learning"
  | "Outing Class & Life Skills"
  | "Islamic Activities"
  | "Parent Involvement"
  | "Creativity & Talent"
  | "School Events";

export const ACTIVITY_CATEGORIES: ("Semua" | ActivityCategory)[] = [
  "Semua",
  "Thematic Learning",
  "Outing Class & Life Skills",
  "Islamic Activities",
  "Parent Involvement",
  "Creativity & Talent",
  "School Events",
];

export interface ActivityItem {
  id: string;
  title: string;
  dateLabel: string;
  sortOrder: number;
  category: ActivityCategory;
  shortDescription: string;
  fullCaption: string;
  highlights?: string[];
  image: string;
  imageAlt: string;
  aspectHint: "portrait" | "landscape";
  instagramUrl: string;
  featuredOnHome?: boolean;
}

export const ACTIVITIES: ActivityItem[] = [
  {
    id: "manasik-haji",
    title: "Praktik Manasik Haji Cilik",
    dateLabel: "Program Tahunan Islami",
    sortOrder: 1,
    category: "Islamic Activities",
    shortDescription:
      "Anak-anak mengenakan pakaian ihram putih mempraktikkan rangkaian ibadah haji secara langsung bersama teman dan guru pendamping.",
    fullCaption:
      "Kegiatan Manasik Haji PG-TK & Daycare Latansa Islamic School Kemang Pratama mengajak anak mengenal rukun Islam kelima secara visual dan penuh semangat. Dengan mengenakan pakaian ihram di area miniatur Ka'bah, anak belajar talbiyah, thawaf, sa'i, serta kekompakan bersama teman sekelas.",
    highlights: [
      "Mengenal rukun Islam ke-5 secara visual dan menyenangkan",
      "Melatih ketertiban, kesabaran, dan kebersamaan di ruang terbuka",
      "Menumbuhkan kecintaan anak terhadap ibadah sejak dini",
    ],
    image: "/images/activities/manasik-haji.jpg",
    imageAlt:
      "Siswa-siswi dan guru TK Latansa Kemang Pratama mengenakan pakaian ihram pada kegiatan Manasik Haji di depan miniatur Ka'bah",
    aspectHint: "landscape",
    instagramUrl: "https://www.instagram.com/latansaschool/",
    featuredOnHome: true,
  },
  {
    id: "kids-cooking-class",
    title: "Kids Cooking Class — Membuat Mini Pizza",
    dateLabel: "28 Agustus 2026",
    sortOrder: 2,
    category: "Creativity & Talent",
    shortDescription:
      "Mengenakan celemek dan topi koki merah polkadot, anak-anak belajar mengolah bahan makanan sendiri untuk melatih motorik halus dan kemandirian.",
    fullCaption:
      "Melalui program rutin Kids Cooking Class (seperti membuat Mini Pizza), anak-anak PG, TK, dan Daycare Latansa belajar mengenal bahan pangan bergizi, mencuci tangan sebelum memasak, mengasah koordinasi tangan-mata, serta menikmati hasil kreasi buatan sendiri dengan penuh bangga.",
    highlights: [
      "Melatih motorik halus, tekstur sensorik, dan mengikuti instruksi bertahap",
      "Menumbuhkan kebiasaan makan sehat serta kemandirian",
      "Sudah termasuk dalam program belajar Playgroup & Kindergarten",
    ],
    image: "/images/activities/cooking-class-hd.jpg",
    imageAlt:
      "Siswa-siswi Latansa mengenakan celemek dan topi koki merah polkadot tersenyum ceria saat Kids Cooking Class",
    aspectHint: "landscape",
    instagramUrl: "https://www.instagram.com/latansaschool/",
    featuredOnHome: true,
  },
  {
    id: "praktik-sholat-ibadah",
    title: "Pembiasaan Sholat Berjamaah & Iqro/Tilawati",
    dateLabel: "Kegiatan Harian Islami",
    sortOrder: 3,
    category: "Islamic Activities",
    shortDescription:
      "Anak-anak membiasakan praktek berwudhu, Sholat Dhuha, Asmaul Husna, membaca Iqro/Tilawati, hingga Shalat Dzuhur berjamaah (TK B).",
    fullCaption:
      "Nilai keislaman di PG-TK & Daycare Latansa ditanamkan lewat pembiasaan harian yang hangat: anak-anak mengenakan busana muslim rapi, menggelar sajadah, belajar gerakan dan bacaan sholat berjamaah, membaca Iqro/Tilawati, serta murojaah hadits dan surat pendek.",
    highlights: [
      "Praktek berwudhu dan Sholat Dhuha rutin",
      "Pembiasaan Shalat Dzuhur di sekolah bagi siswa TK B",
      "Membaca Iqro/Tilawati, Asmaul Husna, serta murojaah surat pendek & hadits",
    ],
    image: "/images/activities/praktik-sholat.jpg",
    imageAlt:
      "Siswa Latansa berseragam muslim putih berbaris rapi di atas sajadah saat praktik sholat berjamaah di kelas",
    aspectHint: "landscape",
    instagramUrl: "https://www.instagram.com/latansaschool/",
    featuredOnHome: true,
  },
  {
    id: "ramadhan-berkah-yatim",
    title: "Ramadhan Berkah Lahir Batin — Berbagi & Santunan",
    dateLabel: "Program Pesantren Ramadhan",
    sortOrder: 4,
    category: "Islamic Activities",
    shortDescription:
      "Kegiatan bakti sosial keagamaan, berbagi takjil, dan santunan bersama anak yatim untuk menumbuhkan empati dan kepedulian sosial sejak dini.",
    fullCaption:
      "Dalam rangkaian Pesantren Ramadhan dan kegiatan Ramadhan Berkah Lahir Batin bersama PYI, siswa-siswi dan guru PG-TK & Daycare Latansa belajar berbagi kebahagiaan dengan sesama melalui santunan dan bakti sosial keagamaan.",
    image: "/images/activities/ramadhan-berkah-yatim.jpg",
    imageAlt:
      "Siswa-siswi dan guru PG-TK & Daycare Latansa Islamic School dalam kegiatan Ramadhan Berkah Lahir Batin dan santunan anak yatim",
    aspectHint: "landscape",
    instagramUrl: "https://www.instagram.com/latansaschool/",
    featuredOnHome: false,
  },
  {
    id: "pentas-seni-wisuda",
    title: "Pentas Seni Akhirussanah & Pelepasan TK B",
    dateLabel: "25 Juni 2026",
    sortOrder: 4,
    category: "School Events",
    shortDescription:
      "Perayaan kelulusan siswa TK B yang meriah bersama Ayah, Bunda, dan guru — menampilkan keberanian anak tampil di panggung Pentas Seni.",
    fullCaption:
      "Rangkaian acara Pelepasan TK B dan Pentas Seni Akhirussanah PG-TK & Daycare Latansa Islamic School yang dihadiri langsung oleh orang tua. Menjadi momen haru dan bangga merayakan pertumbuhan keberanian, bakat seni, serta kesiapan anak melangkah ke Sekolah Dasar.",
    image: "/images/activities/pentas-seni-wisuda.jpg",
    imageAlt:
      "Wisudawan TK B PG-TK & Daycare Latansa Islamic School berfoto di panggung Pentas Seni Akhirussanah bersama orang tua dan guru",
    aspectHint: "landscape",
    instagramUrl: "https://www.instagram.com/latansaschool/reel/DaCZzvYTTRm/",
    featuredOnHome: true,
  },
  {
    id: "mini-aquarium",
    title: 'Projek P5 Tema "Hewan": Membuat Mini Aquarium',
    dateLabel: "30 September – 3 November 2026",
    sortOrder: 5,
    category: "Thematic Learning",
    shortDescription:
      "Anak-anak menyusun batu, tanaman, air, dan ikan ke dalam mini aquarium sambil mengobservasi habitat dan perilaku ikan secara langsung.",
    fullCaption:
      "Pada kegiatan Projek P5 Puncak Tema Hewan, anak-anak PG, TK, dan Daycare Latansa membuat mini aquarium dengan mempelajari komposisi ekosistem air mulai dari batu, tumbuhan, air, hingga ikan. Anak-anak melakukan observasi langsung untuk mengenal hewan laut, melatih motorik halus, kemampuan bercerita, sekaligus menanamkan kepedulian terhadap makhluk ciptaan Allah SWT.",
    highlights: [
      "Mengenal hewan laut (ikan, gurita, kepiting, ubur-ubur, bintang laut)",
      "Melatih motorik halus: menggunting, menempel, mewarnai, menyusun benda",
      "Mengembangkan bahasa saat menceritakan hasil karya mini aquarium",
    ],
    image: "/images/hero/latansa-aquarium-clean.jpg",
    imageAlt:
      "Anak-anak Latansa membuat mini aquarium dengan kerikil warna-warni dan ikan hias pada Projek P5 Tema Hewan",
    aspectHint: "landscape",
    instagramUrl: "https://www.instagram.com/latansaschool/reel/DfT4ZTRzboL/",
    featuredOnHome: true,
  },
  {
    id: "market-day",
    title: "Market Day at Daily Supermarket Kemang Pratama",
    dateLabel: "2 Oktober 2026",
    sortOrder: 6,
    category: "Outing Class & Life Skills",
    shortDescription:
      "Bertepatan dengan Hari Batik Nasional, anak-anak belajar berbelanja langsung di Daily Supermarket untuk melatih adab, matematika awal, dan kemandirian.",
    fullCaption:
      "Kegiatan Market Day di Daily Supermarket Kemang Pratama melatih anak-anak mengenal matematika awal, keberanian berkomunikasi, sosial emosional, kemandirian, pengambilan keputusan, serta pengelolaan uang. Anak-anak juga mempraktikkan adab berbelanja seperti mengantre dengan sabar serta mengucapkan tolong dan terima kasih.",
    highlights: [
      "Matematika awal & pengenalan nilai mata uang",
      "Adab berbelanja: antre bersabar, ucap tolong dan terima kasih",
      "Belajar mengambil keputusan serta mengenal kebutuhan vs keinginan",
    ],
    image: "/images/activities/market-day.jpg",
    imageAlt:
      "Siswa-siswi Latansa mengenakan busana batik saat kegiatan Market Day di Daily Supermarket Kemang Pratama",
    aspectHint: "portrait",
    instagramUrl: "https://www.instagram.com/latansaschool/reel/DeAyEW3zMHL/",
    featuredOnHome: true,
  },
  {
    id: "edu-train-lrt",
    title: "Edu Train Bersama LRT Jabodebek",
    dateLabel: "20 Mei 2026",
    sortOrder: 7,
    category: "Outing Class & Life Skills",
    shortDescription:
      "Pengalaman seru menaiki kereta LRT Jabodebek bersama teman-teman sekolah dan guru pendamping untuk mengenal transportasi publik modern.",
    fullCaption:
      "Perjalanan edukatif Edu Train @latansaschool bersama @lrt_jabodebek. Anak-anak belajar mengenal transportasi publik modern secara langsung, melatih ketertiban di ruang publik, serta membangun kemandirian bersama teman-teman sekelas.",
    image: "/images/hero/latansa-edutrain-strip.jpg",
    imageAlt:
      "Anak-anak Latansa tersenyum ceria mengenakan seragam hijau saat naik kereta LRT Jabodebek dalam program Edu Train",
    aspectHint: "landscape",
    instagramUrl: "https://www.instagram.com/latansaschool/reel/DYlX-Hyzmeq/",
    featuredOnHome: true,
  },
  {
    id: "parents-day",
    title: "Parents Day — Belajar Bersama Ayah (Profesi Apoteker)",
    dateLabel: "21 Mei 2026",
    sortOrder: 8,
    category: "Parent Involvement",
    shortDescription:
      "Ayah dari salah satu murid hadir sebagai guru tamu di kelas untuk mengenalkan profesi Apoteker dan edukasi berani minum obat.",
    fullCaption:
      "Dalam rangka Parents Day, sekolah mengadakan kegiatan Belajar Bersama Ayah di mana Ayah Salsa hadir menjadi guru kelas dan memperkenalkan profesinya sebagai Apoteker. Anak-anak mendapatkan pemahaman baru yang menyenangkan sehingga tidak lagi takut minum obat saat sakit.",
    highlights: [
      "Keterlibatan langsung orang tua sebagai guru tamu di kelas",
      "Edukasi kesehatan ramah anak agar tidak takut minum obat",
      "Mempererat kedekatan keluarga dengan lingkungan sekolah",
    ],
    image: "/images/hero/latansa-parents-day-clean.jpg",
    imageAlt:
      "Kegiatan Parents Day Belajar Bersama Ayah memperkenalkan profesi Apoteker di ruang kelas Latansa",
    aspectHint: "landscape",
    instagramUrl: "https://www.instagram.com/latansaschool/reel/DYoK5Z4T44E/",
    featuredOnHome: true,
  },
  {
    id: "daycare-pom-mini",
    title: "Bermain Peran Pom Mini & Motorik Daycare",
    dateLabel: "Kegiatan Harian Daycare",
    sortOrder: 9,
    category: "Thematic Learning",
    shortDescription:
      "Anak-anak Daycare berinteraksi ceria mengendarai sepeda anak dan bermain peran mengisi bahan bakar di area bermain sekolah.",
    fullCaption:
      "Salah satu contoh stimulasi motorik kasar, sosialisasi, dan imajinasi di Daycare Latansa. Anak diajak bermain peran Pom Mini secara bergantian sehingga melatih kemampuan antre, komunikasi, dan keseimbangan tubuh tanpa ketergantungan gadget.",
    image: "/images/activities/daycare-pom-mini.jpg",
    imageAlt:
      "Anak-anak Daycare Latansa bermain sepeda dan bermain peran Pom Mini di area bermain sekolah",
    aspectHint: "landscape",
    instagramUrl: "https://www.instagram.com/latansaschool/",
    featuredOnHome: false,
  },
  {
    id: "pemeriksaan-gigi",
    title: "Pemeriksaan Kesehatan Gigi & Semarak Kemerdekaan",
    dateLabel: "Agustus 2026",
    sortOrder: 10,
    category: "School Events",
    shortDescription:
      "Pemeriksaan gigi ramah anak secara berkala di sekolah untuk menjaga kesehatan gigi sekaligus melatih keberanian anak.",
    fullCaption:
      "Sebagai bagian dari layanan perhatian kesehatan anak, PG-TK & Daycare Latansa rutin mengadakan pemeriksaan kesehatan dan pemeriksaan gigi dengan suasana hangat dan ramah anak sehingga si kecil berani merawat kebersihan giginya.",
    image: "/images/activities/pemeriksaan-gigi.jpg",
    imageAlt:
      "Siswa Latansa mengikuti pemeriksaan kesehatan gigi ramah anak di halaman sekolah",
    aspectHint: "portrait",
    instagramUrl: "https://www.instagram.com/latansaschool/",
    featuredOnHome: false,
  },
  {
    id: "farmer-roleplay",
    title: "Roleplay Profesi Petani di Halaman Sekolah",
    dateLabel: "7 Februari 2026",
    sortOrder: 11,
    category: "Thematic Learning",
    shortDescription:
      "Mengenakan caping petani di halaman outdoor sekolah, anak-anak bermain peran menanam padi untuk mengenal asal-usul makanan dan rasa syukur.",
    fullCaption:
      "Kegiatan bermain peran menjadi petani bagi siswa TK, PG, dan Daycare Latansa. Menggunakan caping dan media sawah buatan di halaman sekolah, anak-anak belajar proses menanam padi sambil melatih koordinasi gerak dan rasa syukur atas makanan.",
    image: "/images/activities/petani-outdoor-hd.jpg",
    imageAlt:
      "Siswa Latansa mengenakan topi caping petani tersenyum ceria saat bermain peran profesi petani di halaman sekolah",
    aspectHint: "portrait",
    instagramUrl: "https://www.instagram.com/latansaschool/reel/DUc1hymE5Ri/",
    featuredOnHome: false,
  },
  {
    id: "drumband",
    title: "Ekstrakurikuler Drumband & Fun Music",
    dateLabel: "11 Februari 2026",
    sortOrder: 12,
    category: "Creativity & Talent",
    shortDescription:
      "Latihan perkusi drumband untuk mengasah ritme musik, motorik kasar, konsentrasi, dan kekompakan tim.",
    fullCaption:
      "Kegiatan ekstrakurikuler Drumband di Latansa Islamic School melatih anak memegang stik perkusi, mengikuti ketukan irama secara serempak, memperhatikan arahan pelatih, serta membangun kerja sama tim sejak dini.",
    image: "/images/hero/latansa-drumband-clean.jpg",
    imageAlt:
      "Siswa-siswi Latansa berseragam olahraga hijau mengikuti latihan ekstrakurikuler drumband di dalam ruangan",
    aspectHint: "landscape",
    instagramUrl: "https://www.instagram.com/latansaschool/reel/DUnZeQ3E71c/",
    featuredOnHome: false,
  },
  {
    id: "outdoor-fun-math",
    title: "Outdoor Fun Math — Melatih Fokus dengan Penjumlahan",
    dateLabel: "11 Februari 2026",
    sortOrder: 13,
    category: "Thematic Learning",
    shortDescription:
      "Belajar berhitung dan penjumlahan lewat permainan aktif di halaman bermain outdoor sekolah untuk mengasah fokus anak.",
    fullCaption:
      "Kegiatan pembelajaran numerasi dini di halaman bermain outdoor sekolah yang dikemas dalam permainan gerak aktif penuh keceriaan untuk melatih fokus pendengaran, kontrol diri, dan penjumlahan dasar.",
    image: "/images/hero/latansa-outdoor-play.jpg",
    imageAlt:
      "Anak-anak Latansa bermain dan belajar penjumlahan di halaman playground outdoor sekolah",
    aspectHint: "landscape",
    instagramUrl: "https://www.instagram.com/latansaschool/reel/DUnY64Ck7Jf/",
    featuredOnHome: false,
  },
  {
    id: "clay-collaboration",
    title: "Kolaborasi Clay Bersama Orang Tua & Anak",
    dateLabel: "25 Januari 2026",
    sortOrder: 14,
    category: "Parent Involvement",
    shortDescription:
      "Partisipasi keluarga Latansa dalam ajang Kolaborasi Clay 2026 bersama Orangtua dan Anak IGTKI-PGRI Kec. Rawalumbu.",
    fullCaption:
      "Kegiatan Kolaborasi Clay 2026 bersama Orangtua dan Anak yang diselenggarakan oleh IGTKI - PGRI Kec. Rawalumbu pada 25 Januari 2026. Menjadi ruang kreasi 3 dimensi sekaligus mempererat ikatan emosional antara orang tua dan anak.",
    image: "/images/activities/clay-collaboration.jpg",
    imageAlt:
      "Spanduk panggung acara Kolaborasi Clay 2026 bersama Orangtua dan Anak IGTKI-PGRI Kec. Rawalumbu",
    aspectHint: "portrait",
    instagramUrl: "https://www.instagram.com/latansaschool/reel/DT7xV5Ok49k/",
    featuredOnHome: false,
  },
  {
    id: "isra-miraj",
    title: "Peringatan Isra Mi'raj — Dongeng Dakwah Ceria",
    dateLabel: "12 Januari 2026",
    sortOrder: 15,
    category: "Islamic Activities",
    shortDescription:
      "Memperingati Isra Mi'raj Nabi Muhammad SAW dengan dongeng dakwah ceria dan sulap edukatif bersama Kak Nono.",
    fullCaption:
      "Kegiatan peringatan Isra Mi'raj Nabi Muhammad SAW di PG-TK & Daycare Latansa Islamic School Kemang Pratama menghadirkan dongeng dakwah ceria, boneka interaktif, serta sulap edukatif bersama @pendongeng.dakwah_kaknono pada Senin, 12 Januari 2026.",
    image: "/images/activities/isra-miraj.jpg",
    imageAlt:
      "Poster resmi peringatan Isra Miraj Nabi Muhammad SAW Dongeng Dakwah Ceria bersama Kak Nono di Latansa Islamic School",
    aspectHint: "portrait",
    instagramUrl: "https://www.instagram.com/latansaschool/reel/DTjrXMkkyub/",
    featuredOnHome: false,
  },
];

export const HOME_FEATURED_ACTIVITIES = ACTIVITIES.filter((a) => a.featuredOnHome);
