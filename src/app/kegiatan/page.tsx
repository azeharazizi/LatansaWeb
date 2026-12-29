import type { Metadata } from "next";
import { SectionHeading } from "@/components/SectionHeading";
import { ActivitiesArchiveClient } from "@/components/ActivitiesArchiveClient";
import { AdmissionCTA } from "@/components/AdmissionCTA";

export const metadata: Metadata = {
  title: "Kegiatan & Galeri",
  description:
    "Arsip lengkap kegiatan belajar tematik, outing class, kegiatan Islami, Parents Day, drumband, dan momen sekolah di PG-TK & Daycare Latansa Islamic School (@latansaschool).",
};

export default function ActivitiesPage() {
  return (
    <>
      <section className="relative bg-cream pt-10 pb-12 sm:pt-14 sm:pb-16 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-16 h-72 w-72 rounded-full bg-lime/70 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Dokumentasi Resmi @latansaschool"
            title="Kegiatan & Galeri Pengalaman Belajar Anak"
            description="Menampilkan dokumentasi autentik kegiatan anak-anak PG-TK & Daycare Latansa Islamic School Kemang Pratama dari proyek tematik, outing class, hingga kolaborasi bersama orang tua."
            align="left"
          />
        </div>
      </section>

      <section className="pb-16 sm:pb-20 bg-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ActivitiesArchiveClient />
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
