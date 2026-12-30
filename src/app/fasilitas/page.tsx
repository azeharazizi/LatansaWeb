import type { Metadata } from "next";
import Image from "next/image";
import { Camera, CheckCircle2, Info, MapPin, ShieldCheck } from "lucide-react";
import {
  CONFIRMED_FACILITIES,
  DAYCARE_CONFIRMED_AMENITIES,
  PENDING_FACILITY_SLOTS,
} from "@/data/facilities";
import { SCHOOL_INFO, SAFETY_AND_PARENT_POLICIES } from "@/data/school";
import { SectionHeading } from "@/components/SectionHeading";
import { ScrollReveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { AdmissionCTA } from "@/components/AdmissionCTA";
import { SectionBackdrop } from "@/components/SectionBackdrop";

export const metadata: Metadata = {
  title: "Fasilitas Sekolah",
  description:
    "Lingkungan belajar, ruang kelas, area bermain indoor dan outdoor PG-TK & Daycare Latansa Islamic School di Perumahan Kemang Pratama 1 Bekasi.",
};

export default function FacilitiesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-facilities-botanical pt-10 pb-14 sm:pt-14 sm:pb-18 overflow-hidden">
        <SectionBackdrop variant="facilities" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <SectionHeading
              align="left"
              eyebrow="Lingkungan Sekolah Nyata"
              title="Ruang Aman untuk Tumbuh, Bermain, dan Bereksplorasi"
              description="Kami hanya menampilkan dokumentasi lingkungan dan fasilitas yang benar-benar telah terkonfirmasi dan terdokumentasi di kampus PG-TK & Daycare Latansa Kemang Pratama 1."
            />

            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-border-soft px-4 py-2 text-xs sm:text-sm font-medium text-charcoal/85 shadow-xs">
              <MapPin className="h-4 w-4 text-emerald shrink-0" />
              <span>{SCHOOL_INFO.contact.shortAddress}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Confirmed & Photographed Facilities */}
      <section className="relative py-12 sm:py-16 bg-cream-sunlit overflow-hidden">
        <SectionBackdrop variant="gallery" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-14">
          {CONFIRMED_FACILITIES.map((facility, idx) => {
            const reverse = idx % 2 === 1;

            return (
              <ScrollReveal key={facility.id}>
                <article className="group rounded-[32px] bg-cream border border-border-soft overflow-hidden shadow-card grid grid-cols-1 lg:grid-cols-12 items-center">
                  {/* Large Editorial Photograph */}
                  <div
                    className={`lg:col-span-6 relative aspect-[16/11] sm:aspect-[4/3] w-full overflow-hidden bg-mint-tint ${
                      reverse ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    {facility.image && (
                      <Image
                        src={facility.image}
                        alt={facility.imageAlt ?? facility.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    )}
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1 text-xs font-bold text-forest shadow-xs">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald" />
                        <span>{facility.category}</span>
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <div
                    className={`lg:col-span-6 p-6 sm:p-9 lg:p-11 space-y-4 ${
                      reverse ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-deep leading-snug">
                      {facility.title}
                    </h2>
                    <p className="text-sm sm:text-base text-charcoal/85 leading-relaxed">
                      {facility.description}
                    </p>
                    <div className="inline-flex items-center gap-2 rounded-xl bg-mint-tint border border-border-soft px-3.5 py-2 text-xs font-semibold text-forest">
                      <Camera className="h-3.5 w-3.5 text-emerald shrink-0" />
                      <span>{facility.evidenceNote}</span>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* Confirmed Daycare Amenities & School Visit */}
      <section className="relative py-14 sm:py-18 bg-sage-wash bg-botanical-dots overflow-hidden">
        <SectionBackdrop variant="facilities" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading
            eyebrow="Standar Kenyamanan & Keamanan"
            title="Fasilitas Pendukung Daycare & Sekolah"
            description="Dirancang agar buah hati merasa senang dan Ayah Bunda merasa tenang selama menitipkan ananda."
            className="mb-8"
          />

          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {DAYCARE_CONFIRMED_AMENITIES.map((amenity) => (
              <StaggerItem key={amenity}>
                <div className="flex items-center gap-3 rounded-2xl bg-white border border-border-soft px-5 py-4 shadow-xs">
                  <CheckCircle2 className="h-5 w-5 text-emerald shrink-0" />
                  <span className="text-sm sm:text-[15px] font-bold text-deep">
                    {amenity}
                  </span>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>

          {/* Official Safety, Pickup & Health SOPs from Parent's Handbook */}
          <div className="pt-4 space-y-6">
            <SectionHeading
              eyebrow="Prosedur Resmi Parent's Handbook"
              title="Keamanan, Kesehatan & Komunikasi Orang Tua"
              description="Standar operasional yang jelas agar buah hati terlindungi dan Ayah Bunda senantiasa tenang."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {SAFETY_AND_PARENT_POLICIES.map((pol) => (
                <ScrollReveal key={pol.title}>
                  <div className="h-full rounded-[24px] bg-white border border-border-soft p-6 shadow-xs flex items-start gap-3.5">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-lime text-forest shrink-0">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-extrabold text-deep">
                        {pol.title}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-charcoal/85 leading-relaxed">
                        {pol.detail}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {PENDING_FACILITY_SLOTS.map((slot) => (
              <ScrollReveal key={slot.id}>
                <div className="rounded-[26px] bg-white border border-sage/70 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-xs">
                  <div className="space-y-2 max-w-2xl">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-lime px-3 py-1 text-xs font-bold text-forest">
                      <Info className="h-3.5 w-3.5" />
                      <span>{slot.evidenceNote}</span>
                    </span>
                    <h3 className="text-xl font-extrabold text-deep">
                      {slot.title}
                    </h3>
                    <p className="text-sm text-charcoal/80 leading-relaxed">
                      {slot.description}
                    </p>
                  </div>
                  <div className="shrink-0">
                    <WhatsAppButton
                      label="Jadwalkan Tur Sekolah Langsung"
                      topic="visit"
                      variant="primary"
                      size="md"
                    />
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
