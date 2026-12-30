"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  FileDown,
  Clock,
  CheckCircle2,
  ArrowRight,
  Shirt,
} from "lucide-react";
import { BROCHURE_URL, SPMB_INFO, WhatsAppTopic } from "@/data/school";
import { type FeeJenjangSlug } from "@/lib/feeAccess";
import { WhatsAppButton } from "./WhatsAppButton";
import { FeeAccessButton } from "./FeeAccessButton";
import { ScrollReveal } from "./MotionPrimitives";
import { SectionBackdrop } from "./SectionBackdrop";

interface AgePreset {
  id: string;
  feeSlug: FeeJenjangSlug;
  navLabel: string;
  ageLabel: string;
  programTitle: string;
  programBadge: string;
  schedule: string;
  facilityNote: string;
  highlights: string[];
  topic: WhatsAppTopic;
  href: string;
  image: string;
  imageAlt: string;
}

const AGE_PRESETS: AgePreset[] = [
  {
    id: "daycare",
    feeSlug: "daycare",
    navLabel: "Daycare",
    ageLabel: "18 Bln – 3 Thn",
    programTitle: "Daycare Latansa (TPA)",
    programBadge: "Usia 18 Bulan – 7 Tahun",
    schedule: "Senin – Jum'at • 06.20 – 17.30 WIB",
    facilityNote: "Paket Bulanan & Mingguan • Terpantau CCTV",
    highlights: [
      "Makan sehat bergizi (menu harian & mingguan terjadwal)",
      "Ruang tidur nyaman, pemeriksaan kesehatan & timbangan BB bulanan",
      "Pembiasaan Iqro/Tilawati, Sholat Dhuha & kemandirian tanpa gadget",
    ],
    topic: "daycare",
    href: "/program#daycare",
    image: "/images/activities/daycare-pom-mini.jpg",
    imageAlt: "Anak-anak Daycare Latansa bermain aktif bersama",
  },
  {
    id: "playgroup",
    feeSlug: "playgroup",
    navLabel: "Playgroup",
    ageLabel: "3 – 4 Tahun",
    programTitle: "Playgroup (Kelompok Bermain)",
    programBadge: "SPMB TA 2027/2028",
    schedule: "Senin, Rabu & Jum'at • 07.30 – 10.30 WIB",
    facilityNote: "Termasuk Seragam 3 Stel & Modul Belajar 1 Tahun",
    highlights: [
      "Cooking Class, Outing Class & Ekstrakurikuler terjadwal",
      "Fokus sosialisasi, motorik, toilet training & pembiasaan ibadah",
      "Pendampingan hangat & ramah anak di ruang kelas ber-AC",
    ],
    topic: "playgroup",
    href: "/program#playgroup",
    image: "/images/activities/lingkaran-ceria.jpg",
    imageAlt: "Kegiatan belajar sambil bermain siswa Playgroup Latansa",
  },
  {
    id: "tka",
    feeSlug: "tk-a",
    navLabel: "TK A",
    ageLabel: "4 – 5 Tahun",
    programTitle: "Kindergarten TK A",
    programBadge: "SPMB TA 2027/2028",
    schedule: "Senin–Kamis 07.30 – 11.00 WIB • Jum'at 07.30 – 10.30 WIB",
    facilityNote: "Termasuk Seragam 5 Stel & Modul Baca Tulis",
    highlights: [
      "Modul Baca Tulis, Bahasa Inggris & Computer Kids",
      "Fun Cooking, Fun Creativity, Fun Music, Drumband & Angklung",
      "Outing Class & Outing Berenang (Kemang Pratama Regency)",
    ],
    topic: "tka",
    href: "/program#kindergarten",
    image: "/images/activities/seragam-muslim-balon.jpg",
    imageAlt: "Siswa Kindergarten TK A Latansa di halaman sekolah",
  },
  {
    id: "tkb",
    feeSlug: "tk-b",
    navLabel: "TK B",
    ageLabel: "5 – 6 Tahun",
    programTitle: "Kindergarten TK B",
    programBadge: "Siap Melangkah ke SD",
    schedule: "Senin–Kamis 07.30 – 12.20 WIB (Shalat Dzuhur) • Jum'at 07.30 – 10.00 WIB",
    facilityNote: "Termasuk Seragam 5 Stel & Persiapan Masuk SD",
    highlights: [
      "Pembiasaan Shalat Dzuhur berjamaah di sekolah & Wisuda Juz 30",
      "Computer Kids, Bahasa Inggris, Modul Baca Tulis & berhitung siap SD",
      "Outing Berenang, Manasik Haji & Pentas Seni Akhirussanah",
    ],
    topic: "tkb",
    href: "/program#kindergarten",
    image: "/images/activities/pentas-seni-wisuda.jpg",
    imageAlt: "Siswa Kindergarten TK B Latansa pada Pentas Seni Akhirussanah",
  },
];

export function AgeClassFinder() {
  const [selectedId, setSelectedId] = useState<string>("playgroup");
  const prefersReduced = useReducedMotion();
  const current =
    AGE_PRESETS.find((p) => p.id === selectedId) ?? AGE_PRESETS[1];

  return (
    <section className="relative py-14 sm:py-20 bg-ppdb-energetic bg-botanical-dots overflow-hidden">
      <SectionBackdrop variant="ppdb" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="rounded-[28px] sm:rounded-[32px] bg-white border border-border-soft shadow-card overflow-hidden">
            {/* Top Header Row */}
            <div className="px-6 pt-6 pb-5 sm:px-9 sm:pt-8 sm:pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5 max-w-2xl">
                <p className="inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-emerald">
                  <span aria-hidden="true" className="h-[2px] w-6 rounded-full bg-leaf" />
                  <span>Cek Jenjang &amp; Brosur SPMB {SPMB_INFO.academicYear}</span>
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-deep leading-tight">
                  Si Kecil Cocok di Kelas Mana?
                </h2>
              </div>

              <a
                href={BROCHURE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-lime hover:bg-sage/75 border border-sage/70 px-5 py-2.5 text-xs sm:text-sm font-extrabold text-deep transition-all duration-200 hover:-translate-y-0.5 shrink-0 w-full sm:w-auto"
              >
                <FileDown className="h-4 w-4 text-forest" aria-hidden="true" />
                <span>Lihat Brosur PDF</span>
              </a>
            </div>

            {/* Navbar-style Horizontal Tab Bar */}
            <div className="border-y border-border-soft bg-cream/70 px-4 sm:px-9">
              <div
                role="tablist"
                aria-label="Pilih jenjang kelas berdasarkan usia anak"
                className="no-scrollbar flex items-center gap-1 sm:gap-6 overflow-x-auto"
              >
                {AGE_PRESETS.map((preset) => {
                  const active = preset.id === selectedId;
                  return (
                    <button
                      key={preset.id}
                      id={`tab-${preset.id}`}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-controls={`panel-${preset.id}`}
                      onClick={() => setSelectedId(preset.id)}
                      className={`relative shrink-0 min-h-12 px-2.5 sm:px-2 py-2.5 sm:py-3.5 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-forest ${
                        active
                          ? "text-forest"
                          : "text-charcoal/70 hover:text-forest"
                      }`}
                    >
                      <span className="flex flex-col sm:flex-row sm:items-baseline sm:gap-2 leading-tight">
                        <span className="text-[13px] sm:text-[15px] font-extrabold">
                          {preset.navLabel}
                        </span>
                        <span
                          className={`text-[10.5px] sm:text-xs font-semibold mt-0.5 sm:mt-0 ${
                            active ? "text-emerald" : "text-charcoal/55"
                          }`}
                        >
                          {preset.ageLabel}
                        </span>
                      </span>
                      {active && (
                        <motion.span
                          layoutId="age-finder-active-tab"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 34,
                          }}
                          className="absolute bottom-0 left-0 right-0 h-[3px] rounded-t-full bg-forest"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Program Page Panel (Flat, Un-nested Editorial Layout) */}
            <div className="p-6 sm:p-9 lg:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  id={`panel-${current.id}`}
                  role="tabpanel"
                  aria-labelledby={`tab-${current.id}`}
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center"
                >
                  {/* Program Photo */}
                  <div className="lg:col-span-5">
                    <div className="relative aspect-[4/3] rounded-[22px] overflow-hidden bg-mint-tint border border-border-soft">
                      <Image
                        src={current.image}
                        alt={current.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover object-center"
                      />
                      <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 text-xs font-extrabold text-forest shadow-xs">
                        {current.ageLabel}
                      </span>
                    </div>
                  </div>

                  {/* Program Details */}
                  <div className="lg:col-span-7 space-y-5">
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-emerald">
                        {current.programBadge}
                      </p>
                      <h3 className="mt-1 text-2xl sm:text-[28px] font-extrabold text-deep leading-tight">
                        {current.programTitle}
                      </h3>
                    </div>

                    {/* Clean Inline Meta Rows (No Nested Boxes) */}
                    <div className="flex flex-col sm:flex-row sm:flex-wrap gap-y-2 gap-x-6 py-3 border-y border-border-soft text-xs sm:text-sm font-semibold text-deep">
                      <span className="inline-flex items-center gap-2">
                        <Clock className="h-4 w-4 text-emerald shrink-0" aria-hidden="true" />
                        <span>{current.schedule}</span>
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <Shirt className="h-4 w-4 text-emerald shrink-0" aria-hidden="true" />
                        <span>{current.facilityNote}</span>
                      </span>
                    </div>

                    <ul className="space-y-2.5 text-sm text-charcoal/90">
                      {current.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="h-4 w-4 text-emerald shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-1 flex flex-wrap items-center gap-3">
                      <WhatsAppButton
                        label={`Konsultasi ${current.navLabel}`}
                        topic={current.topic}
                        size="sm"
                      />
                      <FeeAccessButton
                        jenjang={current.feeSlug}
                        label="Rincian Biaya"
                        variant="forest-soft"
                        className="px-4 py-2.5 text-xs sm:text-sm"
                      />
                      <Link
                        href={current.href}
                        className="group inline-flex items-center gap-1.5 text-sm font-bold text-forest hover:text-emerald transition-colors px-2 py-2"
                      >
                        <span>Detail Program</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
