"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Lock,
  Phone,
  Shirt,
} from "lucide-react";
import { type FeeJenjangSlug, hasFeePageAccess } from "@/lib/feeAccess";
import { SPMB_INFO, type SpmbFeePackage } from "@/data/school";
import { WhatsAppButton } from "./WhatsAppButton";
import { SectionBackdrop } from "./SectionBackdrop";

export interface IsolatedFeePageData {
  slug: FeeJenjangSlug;
  programAnchor: "daycare" | "playgroup" | "kindergarten";
  heroImage: string;
  heroAlt: string;
  uniformInfo?: string;
  feePackage: SpmbFeePackage;
  extraNotes: string[];
}

function subscribeNoop() {
  return () => {};
}

export function LevelFeeDetailClient({ data }: { data: IsolatedFeePageData }) {
  const accessState = useSyncExternalStore(
    subscribeNoop,
    () => (hasFeePageAccess(data.slug) ? "allowed" : "blocked"),
    () => "checking"
  );

  if (accessState === "checking") {
    return (
      <section
        role="status"
        aria-live="polite"
        className="min-h-[65vh] flex flex-col items-center justify-center gap-3 bg-cream-sunlit px-4 py-20 text-center"
      >
        <div
          aria-hidden="true"
          className="h-9 w-9 rounded-full border-4 border-sage border-t-forest animate-spin"
        />
        <p className="text-sm font-semibold text-deep">
          Memeriksa akses rincian biaya...
        </p>
      </section>
    );
  }

  if (accessState === "blocked") {
    return (
      <section className="relative min-h-[70vh] flex items-center justify-center bg-cream-sunlit py-20 px-4 overflow-hidden">
        <SectionBackdrop variant="program" />
        <div className="relative z-10 max-w-lg w-full rounded-[30px] bg-white border border-border-soft p-8 sm:p-10 shadow-card text-center space-y-5">
          <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-lime text-forest">
            <Lock className="h-6 w-6" />
          </div>
          <div className="space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-emerald">
              Akses Khusus Per Jenjang
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-deep leading-tight">
              Buka Rincian Biaya Melalui Halaman Program
            </h1>
            <p className="text-sm text-charcoal/80 leading-relaxed">
              Halaman rincian biaya setiap jenjang hanya dapat dibuka melalui
              tombol <strong>Rincian Biaya</strong> pada program yang sesuai agar
              informasi tetap fokus dan akurat untuk kebutuhan putra-putri Anda.
            </p>
          </div>
          <div className="pt-2">
            <Link
              href={`/program#${data.programAnchor}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-forest hover:bg-deep px-6 py-3.5 text-sm font-bold text-white shadow-soft transition-all hover:-translate-y-0.5"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Kembali ke Halaman Program</span>
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const { feePackage } = data;
  const isDaycare = data.slug === "daycare";

  return (
    <section className="relative bg-ppdb-energetic py-10 sm:py-16 overflow-hidden">
      <SectionBackdrop variant="ppdb" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Back link strictly to Program page (no links to other jenjang fee pages) */}
        <div>
          <Link
            href={`/program#${data.programAnchor}`}
            className="inline-flex items-center gap-2 rounded-full bg-white/90 hover:bg-white border border-border-soft px-4 py-2 text-xs sm:text-sm font-bold text-forest shadow-2xs transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Halaman Program</span>
          </Link>
        </div>

        {/* Program Header Card */}
        <div className="rounded-[32px] bg-white border border-border-soft p-6 sm:p-9 shadow-card grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full bg-lime px-3.5 py-1 text-xs font-extrabold text-forest">
                SPMB TA {SPMB_INFO.academicYear}
              </span>
              <span className="inline-flex items-center rounded-full bg-sunshine/35 px-3.5 py-1 text-xs font-extrabold text-deep">
                {feePackage.ageRange}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-deep tracking-tight leading-tight text-balance">
              Rincian Biaya {feePackage.programName}
            </h1>

            <div className="flex items-start gap-2.5 rounded-2xl bg-mint-tint border border-border-soft px-4 py-3 text-xs sm:text-sm font-semibold text-forest">
              <Clock className="h-4 w-4 shrink-0 mt-0.5 text-emerald" />
              <span>{feePackage.scheduleSummary}</span>
            </div>

            {data.uniformInfo && (
              <div className="flex items-start gap-2.5 text-xs sm:text-sm text-charcoal/85">
                <Shirt className="h-4 w-4 shrink-0 mt-0.5 text-forest" />
                <span>
                  <strong>Jadwal Seragam:</strong> {data.uniformInfo}
                </span>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] rounded-[24px] overflow-hidden border-4 border-cream shadow-soft bg-mint-tint">
              <Image
                src={data.heroImage}
                alt={data.heroAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* Main Fee Breakdown + Inclusions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Forest Fee Breakdown */}
          <div className="lg:col-span-7 rounded-[30px] bg-forest text-white p-7 sm:p-9 shadow-card flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-sunshine">
                  Komponen Biaya Pendidikan
                </p>
                {feePackage.highlightBadge && (
                  <span className="rounded-full bg-sunshine px-3 py-1 text-xs font-extrabold text-deep">
                    {feePackage.highlightBadge}
                  </span>
                )}
              </div>

              <div className="divide-y divide-white/15">
                {feePackage.registrationFormFee && (
                  <div className="flex items-center justify-between gap-4 py-3.5 text-sm sm:text-base">
                    <span className="text-white/90">Formulir Pendaftaran</span>
                    <span className="font-extrabold text-white">
                      {feePackage.registrationFormFee}
                    </span>
                  </div>
                )}

                <div className="flex items-start justify-between gap-4 py-3.5 text-sm sm:text-base">
                  <div>
                    <span className="text-white/90 block">
                      {feePackage.educationFeeLabel}
                    </span>
                    {feePackage.educationFeeNote && (
                      <span className="text-xs text-lime/90 block mt-0.5">
                        {feePackage.educationFeeNote}
                      </span>
                    )}
                  </div>
                  <span className="font-extrabold text-sunshine text-right shrink-0">
                    {feePackage.educationFeeAmount}
                  </span>
                </div>

                {feePackage.activityFeeAmount && (
                  <div className="flex items-center justify-between gap-4 py-3.5 text-sm sm:text-base">
                    <span className="text-white/90">Uang Kegiatan (1 Tahun)</span>
                    <span className="font-extrabold text-white">
                      {feePackage.activityFeeAmount}
                    </span>
                  </div>
                )}
              </div>

              {feePackage.monthlySpp ? (
                <div className="rounded-2xl bg-white text-deep px-5 py-4 flex flex-wrap items-center justify-between gap-2 shadow-sm">
                  <span className="text-sm font-bold text-charcoal">
                    SPP Bulanan Reguler
                  </span>
                  <span className="text-xl sm:text-2xl font-extrabold text-forest">
                    {feePackage.monthlySpp}
                  </span>
                </div>
              ) : (
                <div className="rounded-2xl bg-white/12 border border-white/20 p-4 space-y-2 text-xs sm:text-sm text-lime/95">
                  <p className="font-extrabold text-sunshine flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    <span>Pilihan Paket Bulanan &amp; Mingguan Daycare</span>
                  </p>
                  <p className="text-white/90 leading-relaxed">
                    Biaya Daycare disesuaikan dengan pilihan paket Bulanan atau
                    Mingguan serta kebutuhan jam pengasuhan si kecil. Silakan
                    hubungi admin Daycare untuk rincian tarif terbaru.
                  </p>
                </div>
              )}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <WhatsAppButton
                label={
                  isDaycare
                    ? "Tanya Paket Daycare (Bunda Ifa)"
                    : `Daftar / Konsultasi ${feePackage.programName}`
                }
                topic={feePackage.whatsappTopic}
                variant="light"
                size="md"
                showArrow
              />
            </div>
          </div>

          {/* Right: Included Items & Notes */}
          <div className="lg:col-span-5 rounded-[30px] bg-white border border-border-soft p-7 sm:p-8 shadow-card flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <h2 className="text-xl font-extrabold text-deep">
                Sudah Termasuk dalam Program
              </h2>
              <ul className="space-y-2.5 text-sm text-charcoal/90">
                {feePackage.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-cream-sunlit border border-sunshine/60 p-4 space-y-2">
              <p className="text-xs font-extrabold uppercase tracking-wider text-forest flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                <span>Catatan Pendaftaran</span>
              </p>
              <ul className="space-y-1.5 text-xs text-charcoal/85 leading-relaxed">
                {data.extraNotes.map((note) => (
                  <li key={note}>• {note}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
