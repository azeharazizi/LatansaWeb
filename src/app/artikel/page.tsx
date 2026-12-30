import type { Metadata } from "next";
import { SectionHeading } from "@/components/SectionHeading";
import { ArticlesIndexClient } from "@/components/ArticlesIndexClient";
import { AdmissionCTA } from "@/components/AdmissionCTA";
import { SectionBackdrop } from "@/components/SectionBackdrop";

export const metadata: Metadata = {
  title: "Artikel & Cerita Kegiatan",
  description:
    "Artikel lengkap mengenai metode belajar, pembiasaan ibadah Islami, kemandirian anak, outing class, dan dokumentasi kegiatan PG-TK & Daycare Latansa Islamic School Kemang Pratama Bekasi.",
};

export default function ArticlesPage() {
  return (
    <>
      <section className="relative bg-cream-sunlit pt-8 pb-8 sm:pt-14 sm:pb-12 overflow-hidden">
        <SectionBackdrop variant="about" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            align="left"
            eyebrow="Artikel & Cerita Latansa"
            title="Mengenal Lebih Dekat Cara Belajar & Kegiatan Anak di Latansa"
            description="Baca penjelasan lengkap di balik setiap kegiatan harian, pembiasaan Islami, literasi membaca, hingga outing class PG-TK & Daycare Latansa lengkap dengan foto dokumentasi asli."
          />
        </div>
      </section>

      <section className="relative py-10 sm:py-16 bg-sage-wash overflow-hidden">
        <SectionBackdrop variant="facilities" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ArticlesIndexClient />
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
