"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FileDown,
  Clock,
  Users,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { SPMB_INFO, WhatsAppTopic } from "@/data/school";
import { WhatsAppButton } from "./WhatsAppButton";
import { ScrollReveal } from "./MotionPrimitives";

interface AgePreset {
  id: string;
  ageLabel: string;
  programTitle: string;
  programBadge: string;
  schedule: string;
  ratio: string;
  feeHighlight: string;
  feeSub: string;
  highlights: string[];
  topic: WhatsAppTopic;
  href: string;
}

const AGE_PRESETS: AgePreset[] = [
  {
    id: "daycare",
    ageLabel: "18 Bln – 3 Thn",
    programTitle: "Daycare Latansa (TPA)",
    programBadge: "Usia 18 Bulan – 7 Tahun",
    schedule: "Senin – Jum'at • 06.20 – 17.30 WIB (Paket Bulanan & Mingguan)",
    ratio: "Pengasuhan terpantau CCTV & Cek Kesehatan rutin",
    feeHighlight: "Paket Bulanan & Mingguan",
    feeSub: "Termasuk ruang tidur, makan sehat bergizi & stimulasi 7 aspek",
    highlights: [
      "Makan sehat bergizi (menu harian & mingguan terjadwal)",
      "Timbangan berat badan 1 bulan sekali & pemeriksaan kesehatan",
      "Pembiasaan Iqro/Tilawati, Sholat Dhuha & kemandirian tanpa gadget",
    ],
    topic: "daycare",
    href: "/program#daycare",
  },
  {
    id: "playgroup",
    ageLabel: "3 – 4 Tahun",
    programTitle: "Playgroup (Kelompok Bermain)",
    programBadge: "SPMB TA 2027/2028",
    schedule: "Senin, Rabu & Jum'at • 07.30 – 10.30 WIB",
    ratio: "Rasio Ideal 1 Guru : 7 Anak",
    feeHighlight: "SPP Rp 480.000 / bulan",
    feeSub: "Infaq Pendidikan Rp 6.200.000 (dapat dibayar bertahap) • Formulir Rp 300.000",
    highlights: [
      "Termasuk Seragam 3 Stel, perlengkapan & modul belajar 1 tahun",
      "Cooking Class, Outing Class & Ekstrakurikuler",
      "Fokus sosialisasi, motorik, toilet training & pembiasaan ibadah",
    ],
    topic: "playgroup",
    href: "/program#playgroup",
  },
  {
    id: "tka",
    ageLabel: "4 – 5 Tahun",
    programTitle: "Kindergarten TK A",
    programBadge: "SPMB TA 2027/2028",
    schedule: "Senin–Kamis 07.30 – 11.00 WIB • Jum'at 07.30 – 10.30 WIB",
    ratio: "Rasio Ideal 1 Guru : 15 Anak",
    feeHighlight: "SPP Rp 550.000 / bulan",
    feeSub: "Infaq Pendidikan 2 Tahun Rp 5.400.000 + Kegiatan Rp 2.000.000/thn",
    highlights: [
      "Termasuk Seragam 5 Stel, Modul Baca Tulis & Bahasa Inggris",
      "Computer Kids, Fun Cooking, Fun Music, Drumband & Angklung",
      "Outing Class & Outing Berenang (Kemang Pratama Regency)",
    ],
    topic: "tka",
    href: "/program#kindergarten",
  },
  {
    id: "tkb",
    ageLabel: "5 – 6 Tahun",
    programTitle: "Kindergarten TK B",
    programBadge: "Siap Melangkah ke SD",
    schedule: "Senin–Kamis 07.30 – 12.20 WIB (Shalat Dzuhur) • Jum'at 07.30 – 10.00 WIB",
    ratio: "Rasio Ideal 1 Guru : 15 Anak",
    feeHighlight: "SPP Rp 510.000 / bulan",
    feeSub: "Infaq Pendidikan 1 Tahun Rp 4.300.000 + Kegiatan Rp 2.000.000/thn",
    highlights: [
      "Pembiasaan Shalat Dzuhur berjamaah di sekolah & Wisuda Juz 30",
      "Computer Kids, Bahasa Inggris, Modul Baca Tulis & berhitung siap SD",
      "Outing Berenang, Manasik Haji & Pentas Seni Akhirussanah",
    ],
    topic: "tkb",
    href: "/program#kindergarten",
  },
];

export function AgeClassFinder() {
  const [selectedId, setSelectedId] = useState<string>("playgroup");
  const current =
    AGE_PRESETS.find((p) => p.id === selectedId) ?? AGE_PRESETS[1];

  return (
    <section className="relative py-16 sm:py-20 bg-sage-wash bg-botanical-dots overflow-hidden">
      {/* Soft decorative glowing accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-16 h-72 w-72 rounded-full bg-lime/80 blur-3xl animate-ambient-breathe"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-sage/30 blur-3xl animate-ambient-breathe"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="rounded-[32px] bg-white/95 backdrop-blur-xs border border-border-soft shadow-card p-6 sm:p-9 lg:p-11">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left: Interactive Age Selector + Brochure Download */}
              <div className="lg:col-span-5 space-y-5">
                <p className="inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-emerald">
                  <span aria-hidden="true" className="h-[2px] w-6 rounded-full bg-leaf" />
                  <span>Cek Jenjang &amp; Brosur SPMB {SPMB_INFO.academicYear}</span>
                </p>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-deep leading-tight">
                  Si Kecil Cocok di Kelas Mana?
                </h2>

                <p className="text-sm sm:text-[15px] text-charcoal/85 leading-relaxed">
                  Pilih rentang usia ananda untuk melihat rekomendasi kelas,
                  jadwal belajar, rasio guru, dan ringkasan biaya resmi — atau
                  langsung unduh brosur lengkap dalam format PDF.
                </p>

                {/* Age Pills */}
                <div className="grid grid-cols-2 gap-2.5 pt-1" role="tablist" aria-label="Pilih usia anak">
                  {AGE_PRESETS.map((preset) => {
                    const active = preset.id === selectedId;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedId(preset.id)}
                        className={`rounded-2xl border px-4 py-3 text-left transition-all duration-200 cursor-pointer ${
                          active
                            ? "bg-forest text-white border-forest shadow-soft -translate-y-0.5"
                            : "bg-cream text-deep border-border-soft hover:bg-lime/70 hover:border-sage"
                        }`}
                      >
                        <span className="block text-[11px] font-semibold opacity-80">
                          Usia Anak
                        </span>
                        <span className="block text-sm sm:text-[15px] font-extrabold">
                          {preset.ageLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Direct PDF Brochure Download Button */}
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href="/downloads/Brosur-SPMB-Latansa-2027-2028.pdf"
                    download="Brosur-SPMB-Latansa-2027-2028.pdf"
                    className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-lime hover:bg-sage/75 border border-sage/70 px-5 py-3 text-sm font-extrabold text-deep transition-all duration-200 hover:-translate-y-0.5 shadow-xs w-full sm:w-auto"
                  >
                    <FileDown className="h-4 w-4 text-forest transition-transform duration-200 group-hover:translate-y-0.5" />
                    <span>Unduh Brosur &amp; Biaya (PDF)</span>
                  </a>
                </div>
              </div>

              {/* Right: Live Recommendation Card */}
              <div className="lg:col-span-7">
                <div
                  key={current.id}
                  className="rounded-[26px] bg-cream-sunlit border border-sage/60 p-6 sm:p-7 space-y-5 shadow-xs transition-all duration-300"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <span className="inline-block rounded-full bg-lime px-3 py-0.5 text-[11px] font-bold text-forest mb-1.5">
                        {current.programBadge}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-deep">
                        {current.programTitle}
                      </h3>
                    </div>
                    <div className="rounded-2xl bg-white border border-border-soft px-4 py-2 text-right shadow-2xs">
                      <span className="block text-[11px] font-semibold text-charcoal/70">
                        Estimasi Biaya
                      </span>
                      <span className="block text-sm sm:text-base font-extrabold text-forest">
                        {current.feeHighlight}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs font-medium text-forest/90 bg-white/80 rounded-xl px-3.5 py-2 border border-border-soft">
                    {current.feeSub}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-[13px]">
                    <div className="flex items-start gap-2 rounded-xl bg-white/90 border border-border-soft p-3">
                      <Clock className="h-4 w-4 text-emerald shrink-0 mt-0.5" />
                      <span className="font-semibold text-deep leading-snug">
                        {current.schedule}
                      </span>
                    </div>
                    <div className="flex items-start gap-2 rounded-xl bg-white/90 border border-border-soft p-3">
                      <Users className="h-4 w-4 text-emerald shrink-0 mt-0.5" />
                      <span className="font-semibold text-deep leading-snug">
                        {current.ratio}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-2 text-xs sm:text-sm text-charcoal/90">
                    {current.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-1 flex flex-wrap items-center gap-3">
                    <WhatsAppButton
                      label={`Konsultasi ${current.programTitle.split(" ")[0]}`}
                      topic={current.topic}
                      size="sm"
                    />
                    <Link
                      href={current.href}
                      className="group inline-flex items-center gap-1.5 text-sm font-bold text-forest hover:text-emerald transition-colors px-2 py-1"
                    >
                      <span>Lihat Detail Program</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
