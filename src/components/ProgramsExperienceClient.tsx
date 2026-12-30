"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  Users,
  Utensils,
  Shirt,
  ShieldCheck,
  Music,
  Waves,
  ChefHat,
  Monitor,
  Compass,
  BookOpen,
  Sparkles,
  Award,
  ArrowRight,
  FileDown,
} from "lucide-react";
import { PROGRAMS } from "@/data/programs";
import {
  BROCHURE_URL,
  DAYCARE_SAMPLE_MENUS,
  SCHOOL_EXTRACURRICULARS,
} from "@/data/school";
import { ScrollReveal } from "./MotionPrimitives";
import { InteractiveCard } from "./InteractiveCard";
import { WhatsAppButton } from "./WhatsAppButton";
import { FeeAccessButton } from "./FeeAccessButton";
import { SectionWave } from "./OrganicShapes";
import { SectionBackdrop } from "./SectionBackdrop";

const DAILY_TIMELINES = {
  playgroup: {
    label: "Playgroup (Sen, Rab, Jum)",
    steps: [
      { time: "07.10 – 08.00", title: "Kedatangan, Absen Pagi & Iqro", desc: "Motivasi menulis nama sendiri & mengenal huruf hijaiyah." },
      { time: "08.00 – 08.15", title: "Bermain Outdoor", desc: "Koordinasi motorik kasar & penyaluran energi agar fokus belajar." },
      { time: "08.15 – 08.35", title: "Doa Bersama, Ikrar & Bernyanyi", desc: "Membiasakan anak berdoa, berbaris rapi, dan bernyanyi ceria." },
      { time: "08.35 – 09.20", title: "Pembiasaan Ibadah", desc: "Sholat Dhuha berjamaah dan murojaah surat pendek." },
      { time: "09.20 – 10.00", title: "Kegiatan Inti & Toilet Training", desc: "Karya seni, berpikir imajinatif, dan melenturkan jari-jari tangan." },
      { time: "10.00 – 10.20", title: "Snack Time", desc: "Cuci tangan, berdoa sebelum dan sesudah makan, serta gosok gigi." },
      { time: "10.20 – 10.30", title: "Doa Pulang", desc: "Sharing kegiatan hari ini, berdoa, kuis ceria, dan menyiram tanaman." },
    ],
  },
  tka: {
    label: "Kindergarten TK A",
    steps: [
      { time: "07.10 – 08.00", title: "Kedatangan, Iqro & Literasi", desc: "Absen pagi menulis nama sendiri, huruf hijaiyah & literasi membaca." },
      { time: "08.00 – 08.20", title: "Bermain Bebas", desc: "Menyalurkan keinginan bermain agar lebih fokus saat belajar." },
      { time: "08.20 – 08.30", title: "Doa, Berbaris & Upacara", desc: "Doa bersama, ikrar, bernyanyi, dan Upacara Bendera setiap Senin." },
      { time: "08.30 – 09.00", title: "Pembiasaan Ibadah", desc: "Sholat Dhuha dan murojaah hafalan surat pendek." },
      { time: "09.00 – 10.00", title: "Kegiatan Inti I & Ekskul", desc: "Karya seni, alat peraga, praktik langsung, Drumband & Angklung." },
      { time: "10.00 – 10.20", title: "Snack Time", desc: "Cuci tangan, berdoa sebelum & sesudah makan, serta gosok gigi." },
      { time: "10.20 – 10.45", title: "Komputer Kids & English Day", desc: "Pengenalan komputer anak, modul baca, dan berhitung." },
      { time: "10.45 – 11.25", title: "Kegiatan Inti II & Doa Pulang", desc: "Literasi membaca, sharing kegiatan, kuis & menyiram tanaman." },
    ],
  },
  tkb: {
    label: "Kindergarten TK B",
    steps: [
      { time: "07.10 – 08.00", title: "Kedatangan, Iqro & Literasi", desc: "Absen pagi menulis nama sendiri, huruf hijaiyah & literasi membaca." },
      { time: "08.00 – 08.20", title: "Bermain Bebas", desc: "Menyalurkan keinginan bermain agar lebih fokus saat belajar." },
      { time: "08.20 – 08.30", title: "Doa, Berbaris & Upacara", desc: "Doa bersama, ikrar, bernyanyi, dan Upacara Bendera setiap Senin." },
      { time: "08.30 – 09.00", title: "Pembiasaan Ibadah", desc: "Sholat Dhuha dan murojaah surat pendek Juz 30." },
      { time: "09.00 – 10.00", title: "Kegiatan Inti I & Ekskul", desc: "Karya seni, lembar aktivitas, praktik langsung, Drumband & Angklung." },
      { time: "10.10 – 10.20", title: "Snack Time", desc: "Cuci tangan, berdoa sebelum & sesudah makan, serta gosok gigi." },
      { time: "10.20 – 10.45", title: "Komputer Kids & English Day", desc: "Pengenalan komputer anak, modul baca, dan berhitung siap SD." },
      { time: "10.45 – 11.45", title: "Kegiatan Inti II & Doa Pulang", desc: "Literasi membaca, sharing & doa pulang. Semester II pulang setelah Shalat Dzuhur." },
    ],
  },
} as const;

type TimelineKey = keyof typeof DAILY_TIMELINES;

const DAYCARE_7_ASPECTS = [
  "Motorik Kasar",
  "Motorik Halus",
  "Kognitif / Persepsi",
  "Bicara Aktif & Bahasa",
  "Sosial Emosional",
  "Seni (Creativity)",
  "Kemandirian (Self-Help)",
];

function getExculIcon(name: string) {
  const lower = name.toLowerCase();
  if (lower.includes("berenang")) return <Waves className="h-5 w-5" />;
  if (lower.includes("cooking")) return <ChefHat className="h-5 w-5" />;
  if (lower.includes("komputer")) return <Monitor className="h-5 w-5" />;
  if (lower.includes("prasiaga")) return <Compass className="h-5 w-5" />;
  if (lower.includes("juz 30") || lower.includes("manasik"))
    return <BookOpen className="h-5 w-5" />;
  if (lower.includes("menari")) return <Sparkles className="h-5 w-5" />;
  if (lower.includes("angklung")) return <Award className="h-5 w-5" />;
  return <Music className="h-5 w-5" />;
}

export function ProgramsExperienceClient() {
  const [timelineTab, setTimelineTab] = useState<TimelineKey>("playgroup");

  const daycare = PROGRAMS.find((p) => p.id === "daycare")!;
  const playgroup = PROGRAMS.find((p) => p.id === "playgroup")!;
  const kindergarten = PROGRAMS.find((p) => p.id === "kindergarten")!;

  return (
    <>
      {/* Quick comparison overview strip */}
      <section className="relative bg-sage-wash pb-14 sm:pb-16 overflow-hidden">
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                id: "daycare",
                num: "01",
                title: "Daycare (TPA)",
                age: "18 Bulan – 7 Tahun",
                hours: "Sen–Jum • 06.20 – 17.30 WIB",
                highlight: "Makan Bergizi • Ruang Tidur • CCTV",
                cardBg: "bg-forest text-white border-forest",
                subText: "text-lime/90",
                pillBg: "bg-white/15 text-lime",
              },
              {
                id: "playgroup",
                num: "02",
                title: "Playgroup (KB)",
                age: "Usia 3 – 4 Tahun",
                hours: "Sen, Rab, Jum • 07.30 – 10.30 WIB",
                highlight: "Cooking Class • Outing • Modul Belajar",
                cardBg: "bg-white text-deep border-sage/70",
                subText: "text-charcoal/80",
                pillBg: "bg-lime text-forest",
              },
              {
                id: "kindergarten",
                num: "03",
                title: "Kindergarten (TK A & B)",
                age: "Usia 4 – 6 Tahun",
                hours: "Sen–Jum • Mulai 07.30 WIB",
                highlight: "Baca Tulis • English • Computer Kids",
                cardBg: "bg-[#F3F8E8] text-deep border-sage/70",
                subText: "text-charcoal/80",
                pillBg: "bg-forest text-white",
              },
            ].map((item) => (
              <InteractiveCard
                key={item.id}
                className="rounded-[26px]"
                tiltMax={2.8}
              >
                <a
                  href={`#${item.id}`}
                  className={`group flex h-full flex-col justify-between gap-4 rounded-[26px] border p-6 shadow-card transition-shadow hover:shadow-card-hover ${item.cardBg}`}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-block rounded-full px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider ${item.pillBg}`}
                      >
                        {item.age}
                      </span>
                      <span className="text-xs font-extrabold opacity-55">
                        {item.num}
                      </span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-extrabold leading-tight">
                      {item.title}
                    </h2>
                    <p className={`text-xs sm:text-sm font-medium ${item.subText}`}>
                      {item.hours}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-current/15 flex items-center justify-between gap-2 text-xs font-bold">
                    <span className="opacity-90">{item.highlight}</span>
                    <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </a>
              </InteractiveCard>
            ))}
          </div>
        </div>
      </section>

      {/* Daycare section */}
      <section
        id="daycare"
        className="relative scroll-mt-20 bg-forest text-white overflow-hidden"
      >
        <SectionWave fill="#FFFDF4" flip className="-mt-0.5" />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 right-[5%] h-80 w-80 rounded-full bg-leaf/20 blur-3xl animate-ambient-breathe"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Editorial Photo + Floating Operational Chips */}
            <ScrollReveal className="lg:col-span-5 space-y-4">
              <div className="relative aspect-[4/3.6] rounded-[30px] overflow-hidden border-4 border-white/20 shadow-2xl bg-deep">
                <Image
                  src={daycare.image}
                  alt={daycare.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep/90 via-deep/35 to-transparent p-5">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-lime px-3 py-1 text-deep">
                      <Clock className="h-3.5 w-3.5" />
                      06.20 – 17.30 WIB
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 backdrop-blur-xs px-3 py-1 text-white">
                      <ShieldCheck className="h-3.5 w-3.5 text-lime" />
                      Terpantau CCTV
                    </span>
                  </div>
                </div>
              </div>

              {/* 7 Stimulation Aspects Chips */}
              <div className="rounded-[24px] bg-deep/65 border border-white/15 p-5 space-y-3">
                <p className="text-xs font-extrabold uppercase tracking-wider text-lime">
                  Stimulasi 7 Aspek Tumbuh Kembang
                </p>
                <div className="flex flex-wrap gap-2">
                  {DAYCARE_7_ASPECTS.map((aspect) => (
                    <span
                      key={aspect}
                      className="rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-semibold text-white/95"
                    >
                      {aspect}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Right Story, Key Pillars & Nutritious Menu */}
            <ScrollReveal delay={0.08} className="lg:col-span-7 space-y-6">
              <div>
                <p className="inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-lime mb-2">
                  <span className="h-[2px] w-6 rounded-full bg-lime/80" />
                  <span>Program 01 • Mulai Usia 18 Bulan – 7 Tahun</span>
                </p>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                  Daycare Latansa
                </h2>
                <p className="mt-3 text-sm sm:text-base text-lime/90 leading-relaxed">
                  {daycare.overview}
                </p>
              </div>

              {/* 2x2 Dark-Glass Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {daycare.highlights.map((h) => (
                  <div
                    key={h.title}
                    className="rounded-2xl bg-deep/55 border border-white/15 p-4 backdrop-blur-xs"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-lime shrink-0 mt-1" />
                      <div>
                        <h3 className="text-sm font-extrabold text-white">
                          {h.title}
                        </h3>
                        <p className="mt-1 text-xs text-lime/85 leading-relaxed">
                          {h.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Nutritious Weekly Menu Strip */}
              <div className="rounded-2xl bg-white text-deep p-5 shadow-lg space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-forest">
                    <Utensils className="h-4 w-4 text-emerald" />
                    <span>Contoh Menu Makan Sehat &amp; Bergizi (Senin–Jum&apos;at)</span>
                  </div>
                  <span className="text-[11px] font-bold text-emerald bg-lime px-2.5 py-0.5 rounded-full">
                    Paket Bulanan &amp; Mingguan
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs">
                  {DAYCARE_SAMPLE_MENUS.map((m) => (
                    <div
                      key={m.day}
                      className="rounded-xl bg-mint-tint border border-border-soft px-3 py-2"
                    >
                      <span className="font-extrabold text-forest block">
                        {m.day}
                      </span>
                      <span className="text-charcoal/85">{m.menu}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <WhatsAppButton
                  label="Konsultasi Daycare (Bunda Ifa)"
                  topic="daycare"
                  variant="light"
                  size="md"
                  showArrow
                />
                <FeeAccessButton
                  jenjang="daycare"
                  label="Rincian Biaya"
                  variant="sunshine"
                />
                <Link
                  href="/fasilitas"
                  className="rounded-full border border-lime/55 px-5 py-3 text-sm font-semibold text-white hover:bg-lime hover:text-deep transition-colors"
                >
                  Lihat Fasilitas &amp; CCTV
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>

        <SectionWave fill="#FFFDF4" />
      </section>

      {/* Playgroup section */}
      <section
        id="playgroup"
        className="relative scroll-mt-20 py-16 sm:py-22 bg-cream-sunlit bg-botanical-dots overflow-hidden"
      >
        <SectionBackdrop variant="program" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy & Numbered Editorial List */}
            <ScrollReveal className="lg:col-span-6 order-2 lg:order-1 space-y-6">
              <div>
                <p className="inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-emerald mb-2">
                  <span className="h-[2px] w-6 rounded-full bg-leaf" />
                  <span>Program 02 • Kelompok Usia 3 – 4 Tahun</span>
                </p>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-deep tracking-tight leading-tight">
                  Playgroup (Kelompok Bermain)
                </h2>
                <p className="mt-3 text-sm sm:text-base text-charcoal/85 leading-relaxed">
                  {playgroup.overview}
                </p>
              </div>

              {/* High-impact Key Metrics Row */}
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-2xl bg-white border border-border-soft p-4 shadow-xs text-center">
                  <span className="block text-xl sm:text-2xl font-extrabold text-forest">
                    3–4 Thn
                  </span>
                  <span className="block text-[11px] font-semibold text-charcoal/75 mt-0.5">
                    Kelompok Usia
                  </span>
                </div>
                <div className="rounded-2xl bg-lime/80 border border-sage/60 p-4 text-center">
                  <span className="block text-sm sm:text-base font-extrabold text-deep leading-tight">
                    Sen • Rab • Jum
                  </span>
                  <span className="block text-[11px] font-semibold text-forest mt-1">
                    07.30 – 10.30 WIB
                  </span>
                </div>
                <div className="rounded-2xl bg-white border border-border-soft p-4 shadow-xs text-center">
                  <span className="block text-lg sm:text-xl font-extrabold text-emerald">
                    3 Stel
                  </span>
                  <span className="block text-[11px] font-semibold text-charcoal/75 mt-0.5">
                    Seragam + Modul
                  </span>
                </div>
              </div>

              {/* Numbered Editorial Highlights */}
              <div className="space-y-3">
                {playgroup.highlights.map((item, i) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 rounded-2xl bg-white/90 border border-border-soft p-4 shadow-2xs"
                  >
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-forest text-lime text-xs font-extrabold shrink-0 mt-0.5">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="text-sm sm:text-[15px] font-extrabold text-deep">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs sm:text-sm text-charcoal/80 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Uniform Strip */}
              {playgroup.uniformSchedule && (
                <div className="flex items-center gap-2.5 rounded-2xl bg-sage/25 border border-sage/50 px-4 py-3 text-xs sm:text-sm text-deep">
                  <Shirt className="h-4 w-4 text-forest shrink-0" />
                  <span>
                    <strong>Seragam:</strong> {playgroup.uniformSchedule}
                  </span>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <WhatsAppButton
                  label="Konsultasi Playgroup"
                  topic="playgroup"
                  size="md"
                />
                <FeeAccessButton
                  jenjang="playgroup"
                  label="Rincian Biaya"
                  variant="forest-soft"
                />
              </div>
            </ScrollReveal>

            {/* Right Rich Stacked Photo Composition */}
            <ScrollReveal
              delay={0.08}
              className="lg:col-span-6 order-1 lg:order-2"
            >
              <div className="relative">
                <div className="relative aspect-[4/3] rounded-[32px] overflow-hidden border-[5px] border-white shadow-card-hover bg-mint-tint">
                  <Image
                    src={playgroup.image}
                    alt={playgroup.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover object-center"
                  />
                </div>
                {/* Accent Secondary Photo Overlapping Bottom-Left */}
                <div className="hidden sm:block absolute -bottom-7 -left-6 w-48 aspect-[4/3] rounded-[22px] overflow-hidden border-4 border-white shadow-floating bg-mint-tint">
                  <Image
                    src="/images/activities/cooking-class-hd.jpg"
                    alt="Kids Cooking Class Playgroup Latansa"
                    fill
                    sizes="200px"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Kindergarten TK A & TK B section */}
      <section
        id="kindergarten"
        className="relative scroll-mt-20 py-16 sm:py-22 bg-sage-wash overflow-hidden"
      >
        <SectionBackdrop variant="facilities" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header + Feature Photo Banner */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <ScrollReveal className="lg:col-span-5">
              <div className="relative aspect-[4/3.6] rounded-[30px] overflow-hidden border-[5px] border-white shadow-card-hover bg-mint-tint">
                <Image
                  src={kindergarten.image}
                  alt={kindergarten.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
                />
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.08} className="lg:col-span-7 space-y-5">
              <p className="inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-emerald">
                <span className="h-[2px] w-6 rounded-full bg-leaf" />
                <span>Program 03 • Kelompok Usia 4 – 6 Tahun</span>
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-deep tracking-tight leading-tight">
                Kindergarten (TK A &amp; TK B)
              </h2>
              <p className="text-sm sm:text-base text-charcoal/85 leading-relaxed">
                {kindergarten.overview}
              </p>

              <div className="flex flex-wrap gap-2.5 text-xs font-bold">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-border-soft px-3.5 py-1.5 text-deep">
                  <Users className="h-3.5 w-3.5 text-emerald" />
                  Kurikulum Merdeka &amp; Pembiasaan Islami
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-lime px-3.5 py-1.5 text-forest">
                  <Shirt className="h-3.5 w-3.5" />
                  Seragam 5 Stel + Modul Baca Tulis
                </span>
              </div>

              {kindergarten.uniformSchedule && (
                <p className="text-xs sm:text-sm text-charcoal/80 bg-white/80 rounded-2xl border border-border-soft px-4 py-3">
                  <strong className="text-forest">Jadwal Seragam:</strong>{" "}
                  {kindergarten.uniformSchedule}
                </p>
              )}
            </ScrollReveal>
          </div>

          {/* Contrasting TK A vs TK B Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {kindergarten.subLevels?.map((sub, idx) => {
              const isTkB = idx === 1;
              return (
                <InteractiveCard
                  key={sub.name}
                  className="rounded-[28px]"
                  tiltMax={2.5}
                >
                  <div
                    className={`h-full rounded-[28px] p-7 sm:p-8 shadow-card flex flex-col justify-between gap-6 border ${
                      isTkB
                        ? "bg-deep text-white border-deep"
                        : "bg-white text-deep border-border-soft"
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-extrabold ${
                            isTkB
                              ? "bg-lime text-deep"
                              : "bg-lime text-forest"
                          }`}
                        >
                          {sub.ageRange}
                        </span>
                        <span
                          className={`text-xs font-bold ${
                            isTkB ? "text-lime/80" : "text-emerald"
                          }`}
                        >
                          {isTkB ? "Siap Masuk SD" : "Fondasi Awal TK"}
                        </span>
                      </div>

                      <h3 className="text-2xl font-extrabold">{sub.name}</h3>

                      <div
                        className={`flex items-start gap-2 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-semibold ${
                          isTkB
                            ? "bg-white/10 text-lime"
                            : "bg-mint-tint text-forest"
                        }`}
                      >
                        <Clock className="h-4 w-4 shrink-0 mt-0.5" />
                        <span>{sub.schedule}</span>
                      </div>

                      <p
                        className={`text-sm leading-relaxed ${
                          isTkB ? "text-white/90" : "text-charcoal/85"
                        }`}
                      >
                        {sub.focus}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <WhatsAppButton
                        label={`Konsultasi ${sub.name}`}
                        topic={sub.whatsappTopic}
                        variant={isTkB ? "light" : "primary"}
                        size="sm"
                      />
                      <FeeAccessButton
                        jenjang={isTkB ? "tk-b" : "tk-a"}
                        label="Rincian Biaya"
                        variant={isTkB ? "sunshine" : "forest-soft"}
                        className="px-4 py-2.5 text-xs sm:text-sm"
                      />
                    </div>
                  </div>
                </InteractiveCard>
              );
            })}
          </div>

          {/* Interactive "Sehari di Latansa" Daily Schedule Timeline (from Parent's Handbook) */}
          <ScrollReveal>
            <div className="rounded-[30px] bg-white border border-border-soft p-6 sm:p-9 shadow-card space-y-6">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <p className="inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-emerald mb-1.5">
                    <span className="h-[2px] w-6 rounded-full bg-leaf" />
                    <span>Parent&apos;s Handbook</span>
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-deep">
                    Alur Kegiatan 1 Hari di Latansa
                  </h3>
                </div>

                {/* Interactive Program Tabs */}
                <div
                  role="tablist"
                  aria-label="Pilih jadwal harian jenjang"
                  className="inline-flex flex-wrap gap-2 bg-mint-tint p-1.5 rounded-2xl border border-border-soft"
                >
                  {(Object.keys(DAILY_TIMELINES) as TimelineKey[]).map((key) => {
                    const active = timelineTab === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setTimelineTab(key)}
                        className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                          active
                            ? "bg-forest text-white shadow-xs"
                            : "text-deep hover:bg-lime/70"
                        }`}
                      >
                        {DAILY_TIMELINES[key].label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {DAILY_TIMELINES[timelineTab].steps.map((step, i) => (
                  <div
                    key={step.time}
                    className="rounded-2xl bg-cream border border-border-soft p-4 flex flex-col justify-between gap-2"
                  >
                    <div>
                      <span className="inline-block rounded-full bg-lime px-2.5 py-0.5 text-[11px] font-extrabold text-forest mb-2">
                        {step.time}
                      </span>
                      <h4 className="text-sm font-extrabold text-deep leading-snug">
                        {step.title}
                      </h4>
                      <p className="mt-1.5 text-xs text-charcoal/80 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                    <span className="text-[11px] font-extrabold text-sage">
                      Sesi 0{i + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Extracurriculars and enrichment */}
      <section className="relative py-16 sm:py-20 bg-activities-bright overflow-hidden">
        <SectionBackdrop variant="activities" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-emerald mb-2">
                <span className="h-[2px] w-6 rounded-full bg-leaf" />
                <span>Ekstrakurikuler &amp; Pengayaan</span>
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-deep leading-tight">
                Mengasah Bakat, Musikalitas &amp; Hafalan Anak
              </h2>
            </div>

            <a
              href={BROCHURE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-forest hover:bg-deep px-5 py-3 text-sm font-bold text-white shadow-soft transition-all duration-200 hover:-translate-y-0.5 shrink-0"
            >
              <FileDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              <span>Lihat Brosur Lengkap (PDF)</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SCHOOL_EXTRACURRICULARS.map((ex, idx) => {
              const isHighlighted = idx === 0 || idx === 7;
              return (
                <InteractiveCard
                  key={ex.name}
                  className="rounded-2xl h-full"
                  tiltMax={2.5}
                >
                  <div
                    className={`h-full rounded-2xl border p-5 shadow-xs transition-shadow hover:shadow-card flex flex-col justify-between gap-3 ${
                      isHighlighted
                        ? "bg-forest text-white border-forest"
                        : idx % 2 === 1
                        ? "bg-white text-deep border-border-soft"
                        : "bg-lime/55 text-deep border-sage/60"
                    }`}
                  >
                    <div
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${
                        isHighlighted
                          ? "bg-white/15 text-lime"
                          : "bg-white text-forest shadow-2xs"
                      }`}
                    >
                      {getExculIcon(ex.name)}
                    </div>
                    <div>
                      <h3 className="text-base font-extrabold leading-snug">
                        {ex.name}
                      </h3>
                      <p
                        className={`mt-1 text-xs sm:text-[13px] leading-relaxed ${
                          isHighlighted ? "text-lime/90" : "text-charcoal/80"
                        }`}
                      >
                        {ex.schedule}
                      </p>
                    </div>
                  </div>
                </InteractiveCard>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
