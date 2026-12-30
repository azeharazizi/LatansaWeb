import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WHY_LATANSA_ITEMS } from "@/data/school";
import { ACTIVITIES } from "@/data/activities";
import { HeroSection } from "@/components/HeroSection";
import { ActivitiesStripSection } from "@/components/ActivitiesStripSection";
import { SectionHeading } from "@/components/SectionHeading";
import { FeatureCard } from "@/components/FeatureCard";
import { LearningExperienceSection } from "@/components/LearningExperienceSection";
import { IslamicCharacterSection } from "@/components/IslamicCharacterSection";
import { ParentInvolvementSection } from "@/components/ParentInvolvementSection";
import { GalleryGrid } from "@/components/GalleryGrid";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";
import { AgeClassFinder } from "@/components/AgeClassFinder";
import { AdmissionCTA } from "@/components/AdmissionCTA";
import { StaggerGroup, StaggerItem, ScrollReveal } from "@/components/MotionPrimitives";
import {
  LeafBranchDoodle,
  PaperPlaneDoodle,
  FlowerDoodle,
  CloudDoodle,
} from "@/components/OrganicShapes";

export default function HomePage() {
  const galleryPreviewItems = ACTIVITIES.slice(0, 6);

  return (
    <>
      {/* SECTION 1 & 2 — HERO + OVERLAPPING PROGRAM CARDS (Exact Mockup Composition) */}
      <HeroSection />

      {/* SECTION 2B — KEGIATAN SERU DI LATANSA STRIP + SOFT LIME TRUST BAR (Exact Mockup Middle) */}
      <ActivitiesStripSection />

      {/* SECTION 3 — WHY LATANSA? (Soft Layered Botanical Surface with Playful Accents) */}
      <section className="relative py-16 sm:py-20 lg:py-24 bg-sage-wash overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-[8%] h-64 w-64 rounded-full bg-lime/70 blur-3xl animate-ambient-breathe"
        />
        <LeafBranchDoodle className="pointer-events-none hidden md:block absolute top-8 right-6 h-28 w-28 text-sage/65 animate-slow-sway" />
        <FlowerDoodle className="pointer-events-none hidden md:block absolute bottom-10 left-8 h-12 w-12 text-amber-400/70 animate-slow-sway" />
        <PaperPlaneDoodle className="pointer-events-none hidden lg:block absolute top-14 left-[14%] w-28 h-16 text-emerald/30 animate-cloud-drift" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Mengapa Latansa?"
            title="Lebih dari Sekadar Tempat Belajar"
            description="Kami menghadirkan ekosistem tumbuh kembang yang seimbang antara nilai agama, eksplorasi aktif, kreativitas, dan kedekatan keluarga."
            className="mb-10 sm:mb-14"
          />

          <StaggerGroup
            staggerDelay={0.09}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6"
          >
            {WHY_LATANSA_ITEMS.map((item, idx) => (
              <StaggerItem key={item.id}>
                <FeatureCard
                  title={item.title}
                  description={item.description}
                  iconName={item.iconName}
                  index={idx}
                />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* SECTION 4 — LEARNING EXPERIENCE (8 Featured Activities Bento) */}
      <LearningExperienceSection />

      {/* SECTION 5 — ISLAMIC CHARACTER BUILDING */}
      <IslamicCharacterSection />

      {/* SECTION 6 — PARENT INVOLVEMENT */}
      <ParentInvolvementSection />

      {/* SECTION 7 — SCHOOL GALLERY */}
      <section className="relative py-16 sm:py-20 lg:py-24 bg-cream-sunlit overflow-hidden">
        <CloudDoodle className="pointer-events-none hidden md:block absolute top-10 right-[18%] w-32 h-14 text-white/80 animate-cloud-drift" />
        <LeafBranchDoodle className="pointer-events-none hidden lg:block absolute bottom-8 -left-4 h-28 w-28 text-sage/55 animate-slow-sway" />
        <FlowerDoodle className="pointer-events-none hidden md:block absolute top-14 right-8 h-11 w-11 text-amber-400/70" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <SectionHeading
              align="left"
              eyebrow="Galeri Sekolah"
              title="Momen Kecil, Kenangan Besar"
              description="Dokumentasi autentik dari ruang kelas, area bermain luar ruang, perayaan hari besar Islam, hingga kolaborasi seru bersama orang tua."
            />

            <ScrollReveal delay={0.1}>
              <Link
                href="/kegiatan"
                className="group inline-flex items-center gap-2 rounded-full bg-lime px-5 py-3 text-sm sm:text-base font-bold text-deep hover:bg-sage/70 transition-colors shrink-0"
              >
                <span>Buka Arsip Lengkap</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </ScrollReveal>
          </div>

          <GalleryGrid items={galleryPreviewItems} variant="home-editorial" />
        </div>
      </section>

      {/* SECTION 8 — TESTIMONIALS (Hidden until verified parent testimonials are available) */}
      <TestimonialCarousel />

      {/* SECTION 8B — INTERACTIVE AGE-TO-CLASS FINDER & BROSUR PDF */}
      <AgeClassFinder />

      {/* SECTION 9 — ADMISSION CTA (Curved Forest Green Banner matching Mockup) */}
      <AdmissionCTA />
    </>
  );
}
