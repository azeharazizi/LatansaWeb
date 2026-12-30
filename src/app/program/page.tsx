import type { Metadata } from "next";
import { SectionHeading } from "@/components/SectionHeading";
import { ProgramsExperienceClient } from "@/components/ProgramsExperienceClient";
import { AdmissionCTA } from "@/components/AdmissionCTA";

export const metadata: Metadata = {
  title: "Program Pendidikan",
  description:
    "Detail program Daycare, Playgroup (KB), Kindergarten TK A dan TK B, jadwal kegiatan 1 hari, rasio guru, dan ekstrakurikuler di PG-TK & Daycare Latansa Islamic School Kemang Pratama Bekasi.",
};

export default function ProgramsPage() {
  return (
    <>
      {/* Clean Editorial Page Hero */}
      <section className="relative bg-cream-sunlit pt-10 pb-10 sm:pt-14 sm:pb-12 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-16 h-72 w-72 rounded-full bg-lime/70 blur-3xl animate-ambient-breathe"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading
            eyebrow="Layanan Pendidikan Terpadu"
            title="Program Tumbuh Kembang Sesuai Tahap Usia Si Kecil"
            description="Dari pengasuhan Daycare penuh kasih hingga kesiapan melangkah ke Sekolah Dasar — setiap jenjang dirancang dengan pembiasaan Islami, pendampingan hangat, dan pengalaman belajar nyata."
          />
        </div>
      </section>

      <ProgramsExperienceClient />

      <AdmissionCTA />
    </>
  );
}
