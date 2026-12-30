import type { Metadata } from "next";
import { SectionHeading } from "@/components/SectionHeading";
import { ActivitiesArchiveClient } from "@/components/ActivitiesArchiveClient";
import { AdmissionCTA } from "@/components/AdmissionCTA";
import { SectionBackdrop } from "@/components/SectionBackdrop";

export const metadata: Metadata = {
  title: "Kegiatan & Galeri",
  description:
    "Arsip lengkap kegiatan belajar tematik, outing class, kegiatan Islami, Parents Day, drumband, dan momen sekolah di PG-TK & Daycare Latansa Islamic School (@latansaschool).",
};

export default function ActivitiesPage() {
  return (
    <>
      <section className="relative bg-activities-bright pt-10 pb-10 sm:pt-14 sm:pb-12 overflow-hidden">
        <SectionBackdrop variant="activities" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Dokumentasi Resmi @latansaschool"
            title="Kegiatan & Galeri Pengalaman Belajar Anak"
            description="Menampilkan dokumentasi autentik kegiatan anak-anak PG-TK & Daycare Latansa Islamic School Kemang Pratama dari proyek tematik, outing class, hingga kolaborasi bersama orang tua."
            align="left"
          />
        </div>
      </section>

      <section className="relative pb-16 sm:pb-20 bg-cream-sunlit overflow-hidden">
        <SectionBackdrop variant="gallery" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6">
          <ActivitiesArchiveClient />
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
