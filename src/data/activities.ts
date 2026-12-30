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
  videoEmbedUrl?: string;
  videoUrl?: string;
  isHighlightVideo?: boolean;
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
    title: "Kids Cooking Class: Membuat Mini Pizza",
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
    title: "Ramadhan Berkah Lahir Batin: Berbagi & Santunan",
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
      "Perayaan kelulusan siswa TK B yang meriah bersama Ayah, Bunda, dan guru, menampilkan keberanian anak tampil di panggung Pentas Seni.",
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
    title: "Parents Day: Belajar Bersama Ayah (Profesi Apoteker)",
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
    title: "Outdoor Fun Math: Melatih Fokus dengan Penjumlahan",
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
    title: "Peringatan Isra Mi'raj: Dongeng Dakwah Ceria",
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
  {
    id: "literasi-membaca-modul",
    title: "Program Literasi Membaca 10 Menit (Modul Baca Tulis)",
    dateLabel: "Pembiasaan Harian TK A & TK B",
    sortOrder: 16,
    category: "Thematic Learning",
    shortDescription:
      "Siswa berlatih membaca suku kata dan kalimat sederhana secara individual bersama guru menggunakan Modul Baca Tulis Latansa.",
    fullCaption:
      "Setiap hari anak-anak mengikuti sesi literasi membaca selama 10 menit dengan pendampingan satu per satu oleh guru kelas. Melalui pendekatan positif dan apresiasi bintang di setiap halaman, anak tumbuh percaya diri dan senang membaca.",
    highlights: [
      "Mengenal suku kata dan kalimat sederhana secara bertahap tanpa tekanan",
      "Pendampingan individual oleh guru dengan apresiasi positif",
      "Membangun kebiasaan gemar membaca sebagai bekal kesiapan masuk SD",
    ],
    image: "/images/activities/literasi-membaca-4.jpg",
    imageAlt:
      "Siswi TK Latansa tersenyum ceria saat mengikuti sesi literasi membaca Modul Baca Tulis",
    aspectHint: "portrait",
    instagramUrl: "https://www.instagram.com/latansaschool/",
    featuredOnHome: false,
  },
  {
    id: "life-skill-memakai-sepatu",
    title: "Life Skill: Memakai Sepatu Sendiri",
    dateLabel: "Video Pembiasaan Kemandirian",
    sortOrder: 17,
    category: "Outing Class & Life Skills",
    shortDescription:
      "Latihan kemandirian harian (self-help skills) di teras sekolah agar anak terbiasa memasang dan merapikan sepatunya sendiri.",
    fullCaption:
      "Melalui kegiatan Life Skill memakai sepatu sendiri, siswa-siswi Latansa dilatih untuk mandiri, sabar, dan bertanggung jawab terhadap perlengkapan pribadinya sejak usia dini dalam suasana seru bersama teman sekelas.",
    highlights: [
      "Melatih kemandirian (self-help skills) dan rasa percaya diri anak",
      "Mengasah koordinasi tangan, jari, dan kesabaran saat memasang sepatu",
      "Membiasakan kerapian menaruh sepatu pada tempatnya",
    ],
    image: "/images/activities/video-life-skill-sepatu.jpg",
    imageAlt:
      "Siswa-siswi TK Latansa berseragam kotak ungu berlatih memakai sepatu sendiri di teras kelas",
    aspectHint: "landscape",
    instagramUrl: "https://www.instagram.com/latansaschool/",
    videoEmbedUrl:
      "https://drive.google.com/file/d/1JnbdKonUPsM8kiLUXdmDU1Alxrvuan6W/preview",
    videoUrl:
      "https://drive.google.com/file/d/1JnbdKonUPsM8kiLUXdmDU1Alxrvuan6W/view?usp=sharing",
    featuredOnHome: false,
  },
  {
    id: "english-day-foods-drinks",
    title: "English Day: Bernyanyi Kosakata Makanan & Minuman",
    dateLabel: "Video English Day",
    sortOrder: 18,
    category: "Thematic Learning",
    shortDescription:
      "Mengenal kosakata makanan dan minuman dalam Bahasa Inggris (Rice, Noodle, Fried Rice, Fried Chicken) lewat lagu ceria bersama.",
    fullCaption:
      "Dalam sesi English Day, anak-anak belajar kosakata Bahasa Inggris sehari-hari dengan metode bernyanyi dan gerak sehingga mudah diingat dan menumbuhkan keberanian berbicara di depan teman-teman.",
    highlights: [
      "Pengenalan kosakata Bahasa Inggris sehari-hari lewat lagu yang mudah diingat",
      "Melatih pelafalan dan keberanian tampil di depan kelas",
      "Belajar bahasa asing dalam suasana bermain yang menyenangkan",
    ],
    image: "/images/activities/video-english-day-foods.jpg",
    imageAlt:
      "Siswa-siswi Latansa bernyanyi kosakata makanan dan minuman dalam kegiatan English Day",
    aspectHint: "portrait",
    instagramUrl: "https://www.instagram.com/latansaschool/",
    videoEmbedUrl:
      "https://drive.google.com/file/d/1t7atvFxXHqRF1rhm9IGC-L0w3tUmweZJ/preview",
    videoUrl:
      "https://drive.google.com/file/d/1t7atvFxXHqRF1rhm9IGC-L0w3tUmweZJ/view?usp=sharing",
    featuredOnHome: false,
  },
  {
    id: "animals-walk-motorik-kasar",
    title: "Animal's Walk: Stimulasi Motorik Kasar",
    dateLabel: "Video Motorik Kasar",
    sortOrder: 19,
    category: "Outing Class & Life Skills",
    shortDescription:
      "Melompat dan bergerak menirukan gerakan hewan melewati lintasan hula hoop untuk melatih keseimbangan dan kekuatan otot anak.",
    fullCaption:
      "Kegiatan Animal's Walk mengajak anak bergerak aktif menirukan langkah dan lompatan hewan melalui lingkaran hula hoop. Permainan fisik terarah ini membantu menyalurkan energi sekaligus memperkuat motorik kasar.",
    highlights: [
      "Melatih keseimbangan tubuh, kelincahan, dan kekuatan otot kaki",
      "Menyalurkan energi aktif anak secara positif dan terarah",
      "Mengasah koordinasi mata dan gerak seluruh tubuh",
    ],
    image: "/images/activities/video-animals-walk-motorik.jpg",
    imageAlt:
      "Siswa Latansa berseragam olahraga hijau melompat di lintasan hula hoop pada kegiatan Animal's Walk",
    aspectHint: "portrait",
    instagramUrl: "https://www.instagram.com/latansaschool/",
    videoEmbedUrl:
      "https://drive.google.com/file/d/1lrrqh6_XjOn8X0Fme7OyqHvkCKyLy0p0/preview",
    videoUrl:
      "https://drive.google.com/file/d/1lrrqh6_XjOn8X0Fme7OyqHvkCKyLy0p0/view?usp=sharing",
    featuredOnHome: false,
  },
  {
    id: "eksperimen-sains-tka-yusuf",
    title: "Eksperimen Sains TK A (Yusuf): Air, Minyak & Susu",
    dateLabel: "Video Eksperimen Sains",
    sortOrder: 20,
    category: "Thematic Learning",
    shortDescription:
      "Mengamati reaksi sederhana antara air, minyak, susu, dan tetesan pewarna menggunakan pipet untuk menumbuhkan rasa ingin tahu ilmiah.",
    fullCaption:
      "Siswa kelas TK A (Yusuf) melakukan eksperimen sains sederhana di kelas dengan mengamati sifat cairan air, minyak, dan susu menggunakan pipet. Anak belajar mengamati, bertanya, dan menceritakan hasil percobaan dengan antusias.",
    highlights: [
      "Menumbuhkan rasa ingin tahu dan berpikir kritis lewat pengamatan langsung",
      "Melatih motorik halus saat menggunakan pipet tetes",
      "Belajar konsep sains dasar melalui percobaan yang aman untuk anak",
    ],
    image: "/images/activities/video-eksperimen-sains-tka.jpg",
    imageAlt:
      "Siswa kelas TK A Yusuf mengamati bahan eksperimen sains air, minyak, dan susu di kelas",
    aspectHint: "portrait",
    instagramUrl: "https://www.instagram.com/latansaschool/",
    videoEmbedUrl:
      "https://drive.google.com/file/d/1yaTIO5_qe1NQEZ04L24RvpP2mAnVn5zM/preview",
    videoUrl:
      "https://drive.google.com/file/d/1yaTIO5_qe1NQEZ04L24RvpP2mAnVn5zM/view?usp=sharing",
    featuredOnHome: false,
  },
  {
    id: "motorik-halus-menjepit-gambar",
    title: "Stimulasi Motorik Halus: Menjepit Gambar Makanan",
    dateLabel: "Video Motorik Halus",
    sortOrder: 21,
    category: "Creativity & Talent",
    shortDescription:
      "Melatih kekuatan jari-jari tangan, koordinasi mata, dan fokus anak dengan menjepit kartu gambar makanan secara rapi.",
    fullCaption:
      "Latihan menjepit gambar makanan dengan penjepit kertas merupakan stimulasi motorik halus yang penting untuk melenturkan otot jari sebelum anak terampil memegang pensil dan menulis.",
    highlights: [
      "Menguatkan otot jari tangan sebagai persiapan menulis",
      "Melatih konsentrasi dan koordinasi mata dengan tangan",
      "Mengenal ragam gambar makanan sehat sambil bermain",
    ],
    image: "/images/activities/video-motorik-halus-jepit.jpg",
    imageAlt:
      "Siswi Latansa fokus menjepit kartu gambar makanan dalam latihan stimulasi motorik halus",
    aspectHint: "portrait",
    instagramUrl: "https://www.instagram.com/latansaschool/",
    videoEmbedUrl:
      "https://drive.google.com/file/d/1zpjwo46759inavt_u4MAl0t0xHDb6kCk/preview",
    videoUrl:
      "https://drive.google.com/file/d/1zpjwo46759inavt_u4MAl0t0xHDb6kCk/view?usp=sharing",
    featuredOnHome: false,
  },
  {
    id: "mengenal-huruf-vokal-tutup-botol",
    title: "Bermain Huruf Vokal & Stik Warna (Motorik Halus)",
    dateLabel: "Video Literasi & Motorik",
    sortOrder: 22,
    category: "Thematic Learning",
    shortDescription:
      "Mencocokkan huruf vokal a, i, u, e, o dan warna menggunakan tutup botol serta stik es krim sebagai media belajar konkret.",
    fullCaption:
      "Anak-anak belajar mengenal huruf vokal (a, i, u, e, o) dan mengelompokkan warna melalui permainan menyusun stik di atas tutup botol. Metode belajar konkret membuat konsep literasi terasa seru seperti bermain.",
    highlights: [
      "Pengenalan huruf vokal a, i, u, e, o lewat media main konkret",
      "Melatih ketelitian mencocokkan warna dan bentuk huruf",
      "Mengasah koordinasi jari saat mengambil dan menempatkan stik",
    ],
    image: "/images/activities/video-huruf-vokal-tutup-botol.jpg",
    imageAlt:
      "Siswa Latansa menyusun stik warna dan tutup botol bertuliskan huruf vokal di meja kelas",
    aspectHint: "landscape",
    instagramUrl: "https://www.instagram.com/latansaschool/",
    videoEmbedUrl:
      "https://drive.google.com/file/d/1wMWVwJEY5-ehyvJBPMGLP08nMIEy4YoH/preview",
    videoUrl:
      "https://drive.google.com/file/d/1wMWVwJEY5-ehyvJBPMGLP08nMIEy4YoH/view?usp=sharing",
    featuredOnHome: false,
  },
  {
    id: "eksperimen-eksplorasi-warna",
    title: "Eksperimen Eksplorasi Warna",
    dateLabel: "Video Kreativitas & Sains",
    sortOrder: 23,
    category: "Creativity & Talent",
    shortDescription:
      "Kegiatan eksplorasi mencampur dan mengamati perubahan warna secara langsung bersama teman sekelas.",
    fullCaption:
      "Melalui eksperimen eksplorasi warna, anak-anak mengenal warna primer dan melihat secara langsung bagaimana pencampuran warna menghasilkan warna baru yang menarik.",
    highlights: [
      "Mengenal warna dasar dan hasil pencampuran warna baru",
      "Mendorong daya imajinasi dan ekspresi visual anak",
      "Belajar bekerja sama dan bergantian dengan teman sekelas",
    ],
    image: "/images/activities/video-eksperimen-warna.jpg",
    imageAlt:
      "Cuplikan kegiatan Eksperimen Eksplorasi Warna siswa TK Latansa",
    aspectHint: "portrait",
    instagramUrl: "https://www.instagram.com/latansaschool/",
    videoEmbedUrl:
      "https://drive.google.com/file/d/1FVUhvkzVkpA2y6sExva5EuU6x1zBC-IX/preview",
    videoUrl:
      "https://drive.google.com/file/d/1FVUhvkzVkpA2y6sExva5EuU6x1zBC-IX/view?usp=sharing",
    featuredOnHome: false,
  },
  {
    id: "literasi-membaca-profesi",
    title: "Belajar Membaca Ceria di Hari Seragam Profesi",
    dateLabel: "Literasi Harian",
    sortOrder: 24,
    category: "Thematic Learning",
    shortDescription:
      "Semangat membaca suku kata dengan seragam Polisi Sahabat Anak yang menambah antusiasme belajar di kelas.",
    fullCaption:
      "Setiap Selasa anak-anak mengenakan seragam profesi cita-cita mereka, termasuk saat sesi membaca Modul Baca Tulis. Suasana belajar terasa lebih dekat dengan imajinasi anak.",
    image: "/images/activities/literasi-membaca-2.jpg",
    imageAlt:
      "Siswa Latansa berseragam Polisi Sahabat Anak berpose ceria di depan buku bacaan suku kata",
    aspectHint: "portrait",
    instagramUrl: "https://www.instagram.com/latansaschool/",
    featuredOnHome: false,
  },
  {
    id: "literasi-membaca-batik",
    title: "Sesi Mari Baca & Apresiasi Bintang Guru",
    dateLabel: "Literasi Harian",
    sortOrder: 25,
    category: "Thematic Learning",
    shortDescription:
      "Ekspresi ceria siswa setelah menyelesaikan bacaan suku kata dan kalimat sederhana dengan apresiasi bintang dari guru.",
    fullCaption:
      "Setiap kali anak menyelesaikan latihan membaca di buku Mari Baca, guru memberikan umpan balik hangat dan cap bintang sebagai bentuk motivasi agar anak semakin percaya diri.",
    image: "/images/activities/literasi-membaca-3.jpg",
    imageAlt:
      "Siswi Latansa berseragam batik biru tersenyum gemas setelah menyelesaikan latihan buku Mari Baca",
    aspectHint: "portrait",
    instagramUrl: "https://www.instagram.com/latansaschool/",
    featuredOnHome: false,
  },
  {
    id: "literasi-membaca-olahraga",
    title: "Literasi Pagi Sebelum Aktivitas Olahraga",
    dateLabel: "Literasi Harian",
    sortOrder: 26,
    category: "Thematic Learning",
    shortDescription:
      "Membiasakan fokus membaca pagi sebelum kegiatan fisik di hari Rabu berseragam olahraga hijau Latansa.",
    fullCaption:
      "Sebelum memulai permainan motorik dan olahraga hari Rabu, anak-anak tetap konsisten melatih kelancaran membaca suku kata bersama guru di kelas.",
    image: "/images/activities/literasi-membaca-1.jpg",
    imageAlt:
      "Siswa Latansa berseragam olahraga hijau tersenyum saat sesi literasi membaca pagi",
    aspectHint: "portrait",
    instagramUrl: "https://www.instagram.com/latansaschool/",
    featuredOnHome: false,
  },
  {
    id: "literasi-membaca-fokus",
    title: "Latihan Membaca Suku Kata Individual",
    dateLabel: "Literasi Harian",
    sortOrder: 27,
    category: "Thematic Learning",
    shortDescription:
      "Pendampingan membaca secara personal sesuai ritme belajar masing-masing anak di kelas PG-TK Latansa.",
    fullCaption:
      "Setiap anak memiliki kecepatan belajar yang unik. Guru mendampingi sesi membaca secara personal agar setiap siswa berkembang sesuai tahap usianya dengan nyaman.",
    image: "/images/activities/literasi-membaca-5.jpg",
    imageAlt:
      "Siswa Latansa berseragam batik biru tersenyum di depan buku latihan membaca suku kata",
    aspectHint: "portrait",
    instagramUrl: "https://www.instagram.com/latansaschool/",
    featuredOnHome: false,
  },
  {
    id: "yt-field-trip-kuntum-farmfield",
    title: "Field Trip Tahunan ke Kuntum Farmfield",
    dateLabel: "Video YouTube Resmi",
    sortOrder: 28,
    category: "Outing Class & Life Skills",
    shortDescription:
      "Dokumentasi keseruan Field Trip tahunan PG-TK & Daycare Latansa Islamic School bersama keluarga besar ke Kuntum Farmfield.",
    fullCaption:
      "Kegiatan tahunan Field Trip PG-TK & Daycare Latansa Islamic School Kemang Pratama Bekasi ke Kuntum Farmfield menghadirkan pengalaman belajar langsung di alam terbuka, berinteraksi dengan hewan ternak, dan mempererat kebersamaan siswa, guru, serta orang tua.",
    highlights: [
      "Belajar langsung di alam terbuka dan mengenal hewan serta tanaman",
      "Mempererat kebersamaan siswa, guru, dan keluarga besar Latansa",
      "Melatih kemandirian dan keberanian anak di lingkungan baru",
    ],
    image: "/images/activities/yt-field-trip-tahunan.jpg",
    imageAlt:
      "Foto bersama keluarga besar PG-TK dan Daycare Latansa Islamic School di Kuntum Farmfield",
    aspectHint: "landscape",
    instagramUrl: "https://www.youtube.com/@pg-tkdaycarelatansa",
    videoEmbedUrl: "https://www.youtube.com/embed/vtIoTlyJUL0?rel=0",
    videoUrl: "https://www.youtube.com/watch?v=vtIoTlyJUL0",
    featuredOnHome: false,
  },
  {
    id: "yt-keseruan-ayah-bunda",
    title: "Keseruan Bersama Ayah & Bunda Latansa",
    dateLabel: "Video YouTube Resmi",
    sortOrder: 29,
    category: "Parent Involvement",
    shortDescription:
      "Momen kebersamaan hangat penuh tawa antara Ayah, Bunda, guru, dan siswa PG-TK & Daycare Latansa Islamic School.",
    fullCaption:
      "Dokumentasi kebersamaan hangat Ayah dan Bunda bersama putra-putri di PG-TK & Daycare Latansa Islamic School Kemang Pratama Bekasi. Sinergi keluarga dan sekolah menciptakan lingkungan tumbuh kembang yang penuh dukungan.",
    highlights: [
      "Membangun kedekatan emosional antara anak, orang tua, dan sekolah",
      "Suasana kekeluargaan yang hangat dan suportif",
      "Kolaborasi aktif orang tua dalam momen spesial sekolah",
    ],
    image: "/images/activities/yt-keseruan-ayah-bunda.jpg",
    imageAlt:
      "Ayah, Bunda, dan siswa PG-TK serta Daycare Latansa melambaikan tangan ceria bersama",
    aspectHint: "landscape",
    instagramUrl: "https://www.youtube.com/@pg-tkdaycarelatansa",
    videoEmbedUrl: "https://www.youtube.com/embed/vTnZFyB79Xg?rel=0",
    videoUrl: "https://www.youtube.com/watch?v=vTnZFyB79Xg",
    featuredOnHome: false,
  },
  {
    id: "yt-mpls-day-1-2",
    title: "MPLS Day 1 & Day 2: Pengenalan Lingkungan Sekolah",
    dateLabel: "Video YouTube Resmi",
    sortOrder: 30,
    category: "School Events",
    shortDescription:
      "Keceriaan hari pertama dan kedua Masa Pengenalan Lingkungan Sekolah (MPLS) agar anak cepat nyaman dan akrab dengan guru serta teman baru.",
    fullCaption:
      "Masa Pengenalan Lingkungan Sekolah (MPLS) hari pertama dan kedua di Latansa dirancang ceria lewat permainan bola, perkenalan teman baru, dan pendekatan hangat dari para guru agar anak senang berangkat ke sekolah.",
    highlights: [
      "Adaptasi lingkungan sekolah yang ramah anak dan penuh keceriaan",
      "Berkenalan dengan guru kelas serta teman-teman baru lewat bermain",
      "Menumbuhkan rasa aman dan semangat berangkat ke sekolah",
    ],
    image: "/images/activities/yt-mpls-day-1-2.jpg",
    imageAlt:
      "Siswa baru Latansa tersenyum ceria memegang bola saat kegiatan MPLS Day 1 dan Day 2",
    aspectHint: "portrait",
    instagramUrl: "https://www.youtube.com/@pg-tkdaycarelatansa",
    videoEmbedUrl: "https://www.youtube.com/embed/b76oabfeJcc?rel=0",
    videoUrl: "https://youtu.be/b76oabfeJcc",
    featuredOnHome: false,
  },
  {
    id: "yt-sensory-problem-solving",
    title: "Bermain Sensori Air & Melatih Problem Solving",
    dateLabel: "1 Agustus 2025",
    sortOrder: 31,
    category: "Thematic Learning",
    shortDescription:
      "Eksplorasi bermain sensori air di halaman sekolah untuk melatih keberanian mengambil keputusan dan kemampuan problem solving anak.",
    fullCaption:
      "Melalui aktivitas bermain sensori bersama di halaman sekolah, anak-anak belajar mengeksplorasi tekstur, berbagi mainan, mencoba solusi sendiri, serta melatih keberanian dalam menyelesaikan tantangan sederhana.",
    highlights: [
      "Stimulasi sensori dan koordinasi motorik halus di luar kelas",
      "Melatih keberanian berpikir dan keterampilan problem solving anak",
      "Belajar berbagi dan berinteraksi sosial bersama teman sekelas",
    ],
    image: "/images/activities/yt-1-agustus-2025.jpg",
    imageAlt:
      "Anak-anak Latansa bermain sensori air bersama di halaman sekolah",
    aspectHint: "portrait",
    instagramUrl: "https://www.youtube.com/@pg-tkdaycarelatansa",
    videoEmbedUrl: "https://www.youtube.com/embed/G97u1NdIqKs?rel=0",
    videoUrl: "https://www.youtube.com/watch?v=G97u1NdIqKs",
    featuredOnHome: false,
  },
  {
    id: "yt-tarian-assalamualaikum",
    title: "Pentas Seni: Tarian Assalamu'alaikum",
    dateLabel: "Video YouTube Resmi",
    sortOrder: 32,
    category: "Creativity & Talent",
    shortDescription:
      "Penampilan anggun dan kompak siswi TK Latansa membawakan Tarian Assalamu'alaikum di panggung Graduation Party.",
    fullCaption:
      "Siswi TK Latansa tampil percaya diri di atas panggung Graduation Party membawakan Tarian Assalamu'alaikum dengan gerak kompak, busana muslim putih, dan senyum ceria di hadapan orang tua.",
    highlights: [
      "Melatih keberanian tampil di depan umum dan rasa percaya diri",
      "Mengasah kekompakan gerak, irama, dan ekspresi seni Islami",
      "Momen membanggakan bagi orang tua di acara kelulusan",
    ],
    image: "/images/activities/yt-tarian-assalamualaikum.jpg",
    imageAlt:
      "Siswi TK Latansa menampilkan Tarian Assalamu'alaikum di panggung Graduation Party",
    aspectHint: "landscape",
    instagramUrl: "https://www.youtube.com/@pg-tkdaycarelatansa",
    videoEmbedUrl: "https://www.youtube.com/embed/n11nPoWXgjg?rel=0",
    videoUrl: "https://www.youtube.com/watch?v=n11nPoWXgjg",
    featuredOnHome: false,
  },
  {
    id: "yt-penampilan-ibu",
    title: "Pentas Seni: Persembahan Lagu Ibu",
    dateLabel: "Video YouTube Resmi",
    sortOrder: 33,
    category: "School Events",
    shortDescription:
      "Persembahan menyentuh dan ceria dari siswa-siswi Latansa di panggung Graduation Party sebagai ungkapan sayang untuk Ibu.",
    fullCaption:
      "Siswa-siswi PG-TK Latansa tampil bersama di atas panggung Graduation Party membawakan persembahan khusus bertema Ibu dengan berbagai kostum kreatif yang mengharukan sekaligus membanggakan orang tua.",
    highlights: [
      "Menumbuhkan rasa cinta dan syukur anak kepada orang tua",
      "Melatih keberanian tampil bersama di panggung acara sekolah",
      "Momen haru dan kebanggaan bersama keluarga besar Latansa",
    ],
    image: "/images/activities/yt-penampilan-ibu.jpg",
    imageAlt:
      "Siswa-siswi Latansa tampil dengan kostum kreatif pada persembahan lagu Ibu di panggung Graduation Party",
    aspectHint: "landscape",
    instagramUrl: "https://www.youtube.com/@pg-tkdaycarelatansa",
    videoEmbedUrl: "https://www.youtube.com/embed/Q7JPhtm_1XA?rel=0",
    videoUrl: "https://www.youtube.com/watch?v=Q7JPhtm_1XA",
    featuredOnHome: false,
  },
  {
    id: "yt-short-mengaji-alquran",
    title: "Pembiasaan Mengaji & Cinta Al-Qur'an Sejak Dini",
    dateLabel: "Video YouTube Shorts",
    sortOrder: 34,
    category: "Islamic Activities",
    shortDescription:
      "Siswa Latansa berseragam kotak ungu khusyuk membaca Al-Qur'an untuk menumbuhkan kecintaan kepada Al-Qur'an sejak usia prasekolah.",
    fullCaption:
      "Melalui pembiasaan mengaji Iqro, Tilawati, dan membaca Al-Qur'an setiap hari, PG-TK & Daycare Latansa Islamic School menumbuhkan rasa cinta anak kepada Al-Qur'an dalam suasana belajar yang tenang dan hangat.",
    highlights: [
      "Pembiasaan membaca Al-Qur'an dan Iqro secara rutin di kelas",
      "Menumbuhkan rasa cinta kepada Al-Qur'an dan ketenangan fokus anak",
      "Dibimbing guru dengan pendekatan lembut dan sabar",
    ],
    image: "/images/activities/yt-short-vwLPmmiyJOA.jpg",
    imageAlt:
      "Siswa TK Latansa berseragam kotak ungu membaca Al-Qur'an dengan khusyuk di kelas",
    aspectHint: "portrait",
    instagramUrl: "https://www.youtube.com/shorts/vwLPmmiyJOA",
    videoEmbedUrl: "https://www.youtube.com/embed/vwLPmmiyJOA?rel=0",
    videoUrl: "https://youtube.com/shorts/vwLPmmiyJOA",
    featuredOnHome: false,
  },
  {
    id: "yt-short-roleplay-makan-sahur",
    title: "Bermain Peran Ramadhan: Praktik Makan Sahur",
    dateLabel: "Video YouTube Shorts",
    sortOrder: 35,
    category: "Islamic Activities",
    shortDescription:
      "Siswi Latansa mempraktikkan kegiatan makan sahur lewat bermain peran agar mengenal suasana ibadah puasa Ramadhan dengan gembira.",
    fullCaption:
      "Mengenalkan ibadah bulan suci Ramadhan kepada anak usia dini dilakukan lewat bermain peran seperti praktik makan sahur bersama teman sekelas sehingga anak memahami rutinitas Ramadhan secara menyenangkan.",
    highlights: [
      "Pengenalan ibadah dan suasana bulan suci Ramadhan lewat bermain peran",
      "Melatih adab makan dan berdoa sebelum makan sahur",
      "Menumbuhkan semangat menyambut Ramadhan sejak usia dini",
    ],
    image: "/images/activities/yt-short-OOt_bIDHopI.jpg",
    imageAlt:
      "Siswi Latansa bermain peran praktik makan sahur di ruang kelas",
    aspectHint: "portrait",
    instagramUrl: "https://www.youtube.com/shorts/OOt_bIDHopI",
    videoEmbedUrl: "https://www.youtube.com/embed/OOt_bIDHopI?rel=0",
    videoUrl: "https://youtube.com/shorts/OOt_bIDHopI",
    featuredOnHome: false,
  },
  {
    id: "yt-short-praktik-eksperimen-kelas",
    title: "Praktik Meracik & Eksperimen Sederhana di Kelas",
    dateLabel: "Video YouTube Shorts",
    sortOrder: 36,
    category: "Thematic Learning",
    shortDescription:
      "Siswi Latansa berseragam olahraga hijau antusias mencoba praktik mencampur bahan dan bereksperimen bersama di meja kelas.",
    fullCaption:
      "Kegiatan praktik langsung di meja kelas mengajak anak mengamati, menuang, mengaduk, dan bekerja sama bersama teman sekelompok untuk melatih rasa ingin tahu serta koordinasi tangan.",
    highlights: [
      "Belajar lewat praktik langsung dan pengamatan bersama teman sekelompok",
      "Melatih koordinasi tangan saat menuang dan mengaduk bahan",
      "Menumbuhkan rasa ingin tahu dan keberanian mencoba hal baru",
    ],
    image: "/images/activities/yt-short-RdZ1GMP6KTI.jpg",
    imageAlt:
      "Siswi Latansa berseragam olahraga hijau melakukan praktik eksperimen sederhana bersama di meja kelas",
    aspectHint: "portrait",
    instagramUrl: "https://www.youtube.com/shorts/RdZ1GMP6KTI",
    videoEmbedUrl: "https://www.youtube.com/embed/RdZ1GMP6KTI?rel=0",
    videoUrl: "https://youtube.com/shorts/RdZ1GMP6KTI",
    featuredOnHome: false,
  },
  {
    id: "vid-terbaru-bluplaza-bersama",
    title: "Keluarga Besar Latansa di Pentas Seni & Pelepasan TK B Blu Plaza",
    dateLabel: "Video Terbaru • Highlight",
    sortOrder: 37,
    category: "School Events",
    shortDescription:
      "Kemeriahan kebersamaan seluruh siswa, guru, dan orang tua di panggung Pentas Seni & Pelepasan TK B PG-TK & Daycare Latansa di Blu Plaza.",
    fullCaption:
      "Dokumentasi momen puncak Pentas Seni & Pelepasan TK B PG-TK & Daycare Latansa Islamic School di Blu Plaza. Seluruh keluarga besar Latansa berkumpul merayakan keberanian dan pencapaian putra-putri tercinta.",
    highlights: [
      "Momen kebersamaan siswa, guru, dan orang tua di panggung utama Blu Plaza",
      "Perayaan kelulusan TK B yang meriah, hangat, dan berkesan",
      "Menumbuhkan rasa bangga dan kenangan indah masa prasekolah",
    ],
    image: "/images/activities/vid-terbaru-bluplaza-bersama.jpg",
    imageAlt:
      "Foto dan yel-yel bersama keluarga besar PG-TK dan Daycare Latansa di panggung Pentas Seni Blu Plaza",
    aspectHint: "landscape",
    instagramUrl: "https://www.instagram.com/latansaschool/",
    videoEmbedUrl:
      "https://drive.google.com/file/d/1_OfiH3ooDQ5huSnoOjOpyzyAZBxaAvnB/preview",
    videoUrl:
      "https://drive.google.com/file/d/1_OfiH3ooDQ5huSnoOjOpyzyAZBxaAvnB/view?usp=sharing",
    isHighlightVideo: true,
    featuredOnHome: false,
  },
  {
    id: "vid-terbaru-edu-train-lrt",
    title: "Edu Train LRT: Anak TK Naik Kereta Api Belajar Apa?",
    dateLabel: "Video Terbaru • Highlight",
    sortOrder: 38,
    category: "Outing Class & Life Skills",
    shortDescription:
      "Keceriaan siswa Latansa berseragam olahraga hijau naik LRT bersama guru untuk belajar antre tertib dan mengenal transportasi publik.",
    fullCaption:
      "Melalui perjalanan Edu Train naik LRT bersama teman sekelas, anak-anak belajar disiplin antre, menjaga ketertiban di dalam gerbong kereta, serta mengenal transportasi publik modern secara langsung.",
    highlights: [
      "Belajar antre tertib dan aturan keselamatan di ruang publik",
      "Pengalaman naik kereta LRT penuh keceriaan bersama teman dan guru",
      "Melatih kemandirian dan keberanian anak di luar lingkungan kelas",
    ],
    image: "/images/activities/vid-terbaru-edu-train-lrt.jpg",
    imageAlt:
      "Siswa-siswi TK Latansa tersenyum ceria duduk bersama di dalam gerbong kereta LRT",
    aspectHint: "portrait",
    instagramUrl: "https://www.instagram.com/latansaschool/",
    videoEmbedUrl:
      "https://drive.google.com/file/d/1nbmdx9a9FSSXi5IMMRuOuM77MnJY7KO4/preview",
    videoUrl:
      "https://drive.google.com/file/d/1nbmdx9a9FSSXi5IMMRuOuM77MnJY7KO4/view?usp=sharing",
    isHighlightVideo: true,
    featuredOnHome: false,
  },
  {
    id: "vid-terbaru-bluplaza-pentas",
    title: "Pentas Seni & Pelepasan TK B Tema Bawah Laut di Blu Plaza",
    dateLabel: "Video Terbaru • Highlight",
    sortOrder: 39,
    category: "Creativity & Talent",
    shortDescription:
      "Penampilan menggemaskan siswa-siswi Latansa berkostum tema bawah laut di atas panggung megah Event at Blu Plaza.",
    fullCaption:
      "Siswa-siswi PG-TK Latansa tampil berani dan kompak membawakan pertunjukan seni bertema bawah laut di panggung Blu Plaza di hadapan ratusan tamu dan orang tua.",
    highlights: [
      "Keberanian tampil di panggung besar dengan kostum kreatif",
      "Melatih kekompakan gerak, irama, dan kepercayaan diri anak",
      "Apresiasi langsung dari Ayah, Bunda, dan keluarga besar",
    ],
    image: "/images/activities/vid-terbaru-bluplaza-pentas.jpg",
    imageAlt:
      "Siswa Latansa tampil dengan kostum tema bawah laut di panggung Pentas Seni Blu Plaza",
    aspectHint: "portrait",
    instagramUrl: "https://www.instagram.com/latansaschool/",
    videoEmbedUrl:
      "https://drive.google.com/file/d/14fNyOG8P8WS6Ch2ThylKoelJZ8ymthPn/preview",
    videoUrl:
      "https://drive.google.com/file/d/14fNyOG8P8WS6Ch2ThylKoelJZ8ymthPn/view?usp=sharing",
    isHighlightVideo: true,
    featuredOnHome: false,
  },
  {
    id: "vid-terbaru-manasik-haji",
    title: "Manasik Haji Cilik: Semangat Praktik Ibadah di Lapangan Terbuka",
    dateLabel: "Video Terbaru • Highlight",
    sortOrder: 40,
    category: "Islamic Activities",
    shortDescription:
      "Dokumentasi terbaru kegiatan Manasik Haji Cilik PG-TK Latansa mengenakan pakaian ihram dengan penuh semangat dan kekompakan.",
    fullCaption:
      "Mengenakan pakaian ihram putih dan payung pelindung, anak-anak Latansa mengikuti rangkaian praktik Manasik Haji Cilik secara visual untuk menanamkan cinta ibadah sejak usia dini.",
    highlights: [
      "Mengenal rangkaian ibadah haji melalui praktik langsung",
      "Melatih ketertiban barisan, kesabaran, dan kebersamaan",
      "Menumbuhkan kecintaan anak pada rukun Islam kelima",
    ],
    image: "/images/activities/vid-terbaru-manasik.jpg",
    imageAlt:
      "Siswa Latansa mengenakan pakaian ihram putih saat kegiatan Manasik Haji Cilik",
    aspectHint: "portrait",
    instagramUrl: "https://www.instagram.com/latansaschool/",
    videoEmbedUrl:
      "https://drive.google.com/file/d/17vK_nFZo78BAdx42Zx2OKHdXOWHsEuon/preview",
    videoUrl:
      "https://drive.google.com/file/d/17vK_nFZo78BAdx42Zx2OKHdXOWHsEuon/view?usp=sharing",
    isHighlightVideo: true,
    featuredOnHome: false,
  },
  {
    id: "vid-terbaru-market-day-nusantara-1",
    title: "Market Day Nusantara: Jajanan Tradisional & Budaya Daerah",
    dateLabel: "Video Terbaru • Highlight",
    sortOrder: 41,
    category: "Thematic Learning",
    shortDescription:
      "Mengenakan busana daerah Nusantara, siswa mengenalkan jajanan tradisional seperti Kue Lupis, Bika Ambon, dan Pempek di Market Day.",
    fullCaption:
      "Market Day bertema Nusantara memadukan pengenalan budaya daerah (busana adat & dekorasi Ondel-ondel) dengan latihan kewirausahaan dini lewat stan jajanan tradisional Nusantara.",
    highlights: [
      "Mengenal kekayaan budaya dan kuliner tradisional Nusantara",
      "Melatih keberanian berbicara dan berhitung transaksi sederhana",
      "Membangun rasa bangga terhadap warisan budaya Indonesia",
    ],
    image: "/images/activities/vid-terbaru-market-nusantara-1.jpg",
    imageAlt:
      "Suasana Market Day Nusantara Latansa dengan busana adat dan dekorasi Ondel-ondel",
    aspectHint: "portrait",
    instagramUrl: "https://www.instagram.com/latansaschool/",
    videoEmbedUrl:
      "https://drive.google.com/file/d/1BoNQ-w1m5tdqhTfQswTT7ldu8BM7h0mn/preview",
    videoUrl:
      "https://drive.google.com/file/d/1BoNQ-w1m5tdqhTfQswTT7ldu8BM7h0mn/view?usp=sharing",
    isHighlightVideo: true,
    featuredOnHome: false,
  },
  {
    id: "vid-terbaru-market-day-nusantara-2",
    title: "Market Day Nusantara: Aksi Penjual & Pembeli Cilik",
    dateLabel: "Video Terbaru • Highlight",
    sortOrder: 42,
    category: "Thematic Learning",
    shortDescription:
      "Keseruan siswa Latansa melayani pembeli di stan Market Day Nusantara dengan percaya diri dan santun.",
    fullCaption:
      "Anak-anak bergantian menjaga stan jualan, menyapa teman yang datang membeli, serta menghitung harga jajanan dengan pendampingan hangat dari guru.",
    highlights: [
      "Melatih komunikasi santun dan interaksi sosial antar siswa",
      "Praktik berhitung konkret lewat permainan jual beli",
      "Menumbuhkan jiwa mandiri dan kerja sama tim",
    ],
    image: "/images/activities/vid-terbaru-market-nusantara-2.jpg",
    imageAlt:
      "Siswa Latansa berbusana tradisional melayani transaksi di stan Market Day Nusantara",
    aspectHint: "portrait",
    instagramUrl: "https://www.instagram.com/latansaschool/",
    videoEmbedUrl:
      "https://drive.google.com/file/d/1qLTusJEmQvW1ZAOLtBnIRdfVumACatxj/preview",
    videoUrl:
      "https://drive.google.com/file/d/1qLTusJEmQvW1ZAOLtBnIRdfVumACatxj/view?usp=sharing",
    isHighlightVideo: true,
    featuredOnHome: false,
  },
  {
    id: "vid-terbaru-bluplaza-bunga",
    title: "Momen Haru Memberikan Bunga untuk Orang Tua di Blu Plaza",
    dateLabel: "Video Terbaru • Highlight",
    sortOrder: 43,
    category: "Parent Involvement",
    shortDescription:
      "Momen hangat saat siswa-siswi Latansa berlari memeluk dan menyerahkan bunga kepada Ayah dan Bunda di acara Pentas Seni Blu Plaza.",
    fullCaption:
      "Salah satu momen paling menyentuh pada acara Pelepasan TK B di Blu Plaza adalah saat anak-anak menghampiri Ayah dan Bunda untuk memberikan bunga sebagai ungkapan terima kasih dan kasih sayang.",
    highlights: [
      "Menanamkan adab berbakti dan rasa sayang kepada orang tua",
      "Momen emosional penuh kehangatan bersama keluarga",
      "Mempererat kedekatan antara rumah dan sekolah",
    ],
    image: "/images/activities/vid-terbaru-bluplaza-bunga.jpg",
    imageAlt:
      "Siswa Latansa memberikan bunga kepada orang tua pada acara Pentas Seni di Blu Plaza",
    aspectHint: "portrait",
    instagramUrl: "https://www.instagram.com/latansaschool/",
    videoEmbedUrl:
      "https://drive.google.com/file/d/1QjR4sf_2g3JKwa5MMxP7acMHPOdQymn5/preview",
    videoUrl:
      "https://drive.google.com/file/d/1QjR4sf_2g3JKwa5MMxP7acMHPOdQymn5/view?usp=sharing",
    isHighlightVideo: true,
    featuredOnHome: false,
  },
  {
    id: "vid-terbaru-pentas-tari",
    title: "Pentas Seni: Penampilan Tari & Gerak Kompak Siswa Latansa",
    dateLabel: "Video Terbaru • Highlight",
    sortOrder: 44,
    category: "Creativity & Talent",
    shortDescription:
      "Siswa-siswi Latansa tampil kompak menari bersama di atas panggung dengan kostum merah, hitam, dan putih yang ceria.",
    fullCaption:
      "Melalui latihan ekstrakurikuler menari dan seni gerak, siswa Latansa tampil penuh semangat dan kompak di atas panggung acara sekolah.",
    highlights: [
      "Mengasah koordinasi gerak, irama musik, dan kekompakan tim",
      "Melatih keberanian tampil di depan orang banyak",
      "Menyalurkan bakat seni sejak usia prasekolah",
    ],
    image: "/images/activities/vid-terbaru-pentas-tari.jpg",
    imageAlt:
      "Siswa-siswi Latansa tampil menari kompak di atas panggung dengan kostum warna-warni",
    aspectHint: "portrait",
    instagramUrl: "https://www.instagram.com/latansaschool/",
    videoEmbedUrl:
      "https://drive.google.com/file/d/18x36rdVccVVQ8emGOndvOAFSfeOSU34i/preview",
    videoUrl:
      "https://drive.google.com/file/d/18x36rdVccVVQ8emGOndvOAFSfeOSU34i/view?usp=sharing",
    isHighlightVideo: true,
    featuredOnHome: false,
  },
];

export const HOME_FEATURED_ACTIVITIES = ACTIVITIES.filter((a) => a.featuredOnHome);
