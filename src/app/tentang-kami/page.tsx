import type { Metadata } from "next";
import Image from "next/image";
import {
  ShieldCheck,
  Award,
  BookOpen,
  HeartHandshake,
  CheckCircle2,
  Compass,
  MapPin,
} from "lucide-react";
import {
  SCHOOL_INFO,
  CORE_VALUES,
  VISION_MISSION,
} from "@/data/school";
import { SectionHeading } from "@/components/SectionHeading";
import { ScrollReveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { AdmissionCTA } from "@/components/AdmissionCTA";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SectionBackdrop } from "@/components/SectionBackdrop";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Mengenal profil, filosofi pendidikan, nilai inti Cerdas Kreatif Islamic Mandiri, serta informasi akreditasi PG-TK & Daycare Latansa Islamic School Kemang Pratama Bekasi.",
};

export default function AboutUsPage() {
  return (
    <>
      {/* 1. Hero with School Photograph */}
      <section className="relative bg-about-layered pt-10 pb-16 sm:pt-14 sm:pb-20 overflow-hidden">
        <SectionBackdrop variant="about" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="inline-flex items-center gap-2.5 text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.14em] text-emerald">
                <span aria-hidden="true" className="h-[2px] w-6 rounded-full bg-leaf" />
                <span>Tentang Latansa Islamic School</span>
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-deep leading-[1.15]">
                Menumbuhkan Anak Usia Dini dengan Cinta, Pengalaman, &amp; Nilai
                Islami
              </h1>
              <p className="text-base sm:text-lg text-charcoal/85 leading-relaxed">
                {SCHOOL_INFO.name} adalah rumah kedua bagi anak-anak di Kemang
                Pratama dan sekitarnya untuk mengasah potensi{" "}
                <strong className="text-forest">
                  Cerdas, Kreatif, Islamic, Mandiri
                </strong>{" "}
                sejak dini.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <WhatsAppButton
                  label="Konsultasi & Jadwalkan Kunjungan"
                  topic="visit"
                  size="md"
                />
              </div>
            </div>

            <ScrollReveal delay={0.1} className="lg:col-span-6">
              <div className="grid grid-cols-12 gap-4 items-center">
                <div className="col-span-7 relative aspect-[4/3] sm:aspect-[4/4] rounded-[28px] overflow-hidden border-4 border-white shadow-card bg-mint-tint">
                  <Image
                    src="/images/facilities/halaman-mural-latansa.jpg"
                    alt="Halaman PG-TK & Daycare Latansa Islamic School Kemang Pratama dengan mural edukatif dan siswa ceria"
                    fill
                    priority
                    sizes="(max-width: 768px) 60vw, 30vw"
                    className="object-cover"
                  />
                </div>
                <div className="col-span-5 relative aspect-[3/4] rounded-[24px] overflow-hidden border-4 border-white shadow-card bg-mint-tint">
                  <Image
                    src="/images/activities/pentas-seni-wisuda.jpg"
                    alt="Wisuda TK B dan Pentas Seni Akhirussanah PG-TK & Daycare Latansa Islamic School"
                    fill
                    priority
                    sizes="(max-width: 768px) 40vw, 20vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 2. School Introduction & 3. Philosophy */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <ScrollReveal className="lg:col-span-6 rounded-[28px] bg-mint-tint/70 border border-border-soft p-7 sm:p-9 space-y-4">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-lime text-forest">
                <MapPin className="h-6 w-6" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-deep">
                Profil Lembaga &amp; Naungan
              </h2>
              <p className="text-sm sm:text-base text-charcoal/85 leading-relaxed">
                Berlokasi di lingkungan asri Perumahan Kemang Pratama 1, Jl.
                Duta 4 Blok FF/07, Rawalumbu, Kota Bekasi,{" "}
                <strong>{SCHOOL_INFO.name}</strong> menaungi layanan pendidikan
                dan pengasuhan anak usia dini terpadu mulai dari{" "}
                <strong>Daycare, Playgroup, TK A, hingga TK B</strong>.
              </p>
              <p className="text-sm sm:text-base text-charcoal/85 leading-relaxed">
                Sekolah ini berada di bawah naungan{" "}
                <strong>{SCHOOL_INFO.foundation.name}</strong> dengan komitmen
                menghadirkan pendidikan anak usia dini yang aman, menyenangkan,
                dan bernilai Islami.
              </p>
            </ScrollReveal>

            <ScrollReveal
              delay={0.1}
              className="lg:col-span-6 rounded-[28px] bg-cream border border-border-soft p-7 sm:p-9 space-y-4"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-lime text-forest">
                <BookOpen className="h-6 w-6" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-deep">
                Filosofi Pendidikan
              </h2>
              <p className="text-sm sm:text-base text-charcoal/85 leading-relaxed">
                Anak usia dini belajar paling baik ketika mereka merasa aman,
                dicintai, dan diberi ruang untuk melihat, menyentuh, serta
                mencoba langsung dunia di sekitarnya.
              </p>
              <p className="text-sm sm:text-base text-charcoal/85 leading-relaxed">
                Karena itu, Latansa menggabungkan suasana bermain yang gembira,
                pembiasaan adab Islam sehari-hari, eksplorasi proyek nyata, dan
                keterlibatan hangat antara guru dengan orang tua.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 4. Official Vision and Mission */}
      <section className="relative py-16 sm:py-20 bg-sage-wash bg-botanical-dots overflow-hidden">
        <SectionBackdrop variant="about" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Arah Lembaga"
            title="Visi & Misi Latansa Islamic School"
            description="Komitmen kami dalam membentuk anak usia dini yang cerdas, kreatif, dan berkarakter mulia di lingkungan yang penuh kasih dan keceriaan."
            className="mb-10"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <ScrollReveal className="lg:col-span-5 rounded-[28px] bg-forest text-white p-7 sm:p-9 shadow-card flex flex-col justify-between gap-5">
              <div className="space-y-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold text-lime">
                  <Compass className="h-3.5 w-3.5" />
                  <span>Visi Sekolah</span>
                </span>
                <h3 className="text-2xl font-extrabold leading-snug">
                  Visi Kami
                </h3>
                <p className="text-base sm:text-lg text-lime/95 leading-relaxed font-medium">
                  &ldquo;{VISION_MISSION.vision}&rdquo;
                </p>
              </div>
              <div className="h-1 w-14 rounded-full bg-lime/70" />
            </ScrollReveal>

            <ScrollReveal
              delay={0.08}
              className="lg:col-span-7 rounded-[28px] bg-white border border-border-soft p-7 sm:p-9 shadow-card space-y-5"
            >
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-lime px-3.5 py-1 text-xs font-bold text-forest">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Misi Sekolah</span>
                </span>
              </div>
              <ol className="space-y-3.5">
                {VISION_MISSION.missions.map((mission, idx) => (
                  <li key={idx} className="flex items-start gap-3.5">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-mint-tint border border-sage/50 text-xs font-extrabold text-forest shrink-0 mt-0.5">
                      0{idx + 1}
                    </span>
                    <p className="text-sm sm:text-[15px] text-charcoal/85 leading-relaxed">
                      {mission}
                    </p>
                  </li>
                ))}
              </ol>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 5. Four Core Values */}
      <section className="relative py-16 sm:py-20 bg-cream-sunlit overflow-hidden">
        <SectionBackdrop variant="program" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Nilai Inti Latansa"
            title="Empat Pilar: Cerdas, Kreatif, Islamic, Mandiri"
            description="Nilai utama yang menjadi roh dari setiap kegiatan belajar, bermain, hingga pembiasaan karakter anak di Latansa."
            className="mb-12"
          />

          <StaggerGroup
            staggerDelay={0.08}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {CORE_VALUES.map((val, idx) => (
              <StaggerItem key={val.id}>
                <div className="relative overflow-hidden h-full rounded-[24px] bg-cream border border-border-soft border-t-[3px] border-t-forest p-6 sm:p-7 shadow-card flex flex-col justify-between">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute -top-2 right-4 text-[68px] font-black leading-none text-forest/[0.06]"
                  >
                    0{idx + 1}
                  </span>
                  <div className="relative z-10">
                    <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-emerald mb-1.5">
                      {val.subtitle}
                    </p>
                    <h3 className="text-2xl font-extrabold text-deep">
                      {val.title}
                    </h3>
                    <p className="mt-3 text-sm text-charcoal/85 leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 6. Educational Approach & Accreditation */}
      <section className="py-16 sm:py-20 bg-mint-tint/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="rounded-[28px] sm:rounded-[32px] bg-white border border-border-soft p-5 sm:p-10 shadow-card">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-lime px-3.5 py-1 text-xs font-bold text-forest">
                  <HeartHandshake className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pendekatan Pembelajaran</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-deep">
                  Kurikulum PAUD Merdeka Berbasis Eksplorasi &amp; Nilai Islami
                </h2>
                <p className="text-sm sm:text-base text-charcoal/85 leading-relaxed">
                  Kegiatan belajar di Latansa mengacu pada kerangka{" "}
                  <strong>{SCHOOL_INFO.curriculum}</strong>. Melalui konsep{" "}
                  <em>deep learning</em> usia dini, anak diajak mengamati
                  langsung (seperti membuat mini aquarium), bermain peran
                  (profesi petani &amp; praktik sahur Ramadhan), serta belajar di
                  dunia nyata (Market Day &amp; Edu Train LRT).
                </p>
              </div>
              <div className="lg:col-span-5 grid grid-cols-1 min-[420px]:grid-cols-2 gap-3.5 sm:gap-4">
                <div className="min-w-0 rounded-2xl bg-cream border border-border-soft p-4 sm:p-5 flex min-[420px]:block items-center gap-3.5">
                  <ShieldCheck className="h-7 w-7 text-emerald shrink-0 min-[420px]:mb-2.5" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-forest uppercase">
                      NPSN Resmi
                    </p>
                    <p className="text-xl sm:text-2xl font-extrabold text-deep mt-0.5 sm:mt-1 tabular-nums">
                      {SCHOOL_INFO.npsn}
                    </p>
                  </div>
                </div>
                <div className="min-w-0 rounded-2xl bg-cream border border-border-soft p-4 sm:p-5 flex min-[420px]:block items-center gap-3.5">
                  <Award className="h-7 w-7 text-emerald shrink-0 min-[420px]:mb-2.5" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-forest uppercase">
                      Akreditasi
                    </p>
                    <p className="text-xl sm:text-2xl font-extrabold text-deep mt-0.5 sm:mt-1">
                      Peringkat {SCHOOL_INFO.accreditation}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
