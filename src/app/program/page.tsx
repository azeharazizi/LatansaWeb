import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Clock, Sparkles, Users, Utensils, Shirt, Music } from "lucide-react";
import { PROGRAMS } from "@/data/programs";
import { DAYCARE_SAMPLE_MENUS, SCHOOL_EXTRACURRICULARS } from "@/data/school";
import { SectionHeading } from "@/components/SectionHeading";
import { ScrollReveal } from "@/components/MotionPrimitives";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { AdmissionCTA } from "@/components/AdmissionCTA";

export const metadata: Metadata = {
  title: "Program Pendidikan",
  description:
    "Detail program Daycare, Playgroup (KB), Kindergarten TK A dan TK B di PG-TK & Daycare Latansa Islamic School Kemang Pratama Bekasi.",
};

export default function ProgramsPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="relative bg-cream pt-10 pb-14 sm:pt-14 sm:pb-18 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-16 h-72 w-72 rounded-full bg-lime/70 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading
            eyebrow="Layanan Pendidikan Terpadu"
            title="Program Tumbuh Kembang Sesuai Tahap Usia Si Kecil"
            description="Setiap program di Latansa Islamic School memiliki pendekatan pembelajaran, stimulasi, dan target kemandirian yang dirancang khusus — tidak disamaratakan."
          />

          {/* Quick Jump Pills */}
          <ScrollReveal delay={0.12} className="mt-8 flex flex-wrap justify-center gap-3">
            {PROGRAMS.map((prog) => (
              <a
                key={prog.id}
                href={`#${prog.id}`}
                className="rounded-full bg-white border border-border-soft px-5 py-2.5 text-sm font-bold text-forest shadow-xs hover:bg-lime hover:border-emerald transition-all"
              >
                {prog.shortTitle}
              </a>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* Dedicated Sections for Each Program */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-24">
          {PROGRAMS.map((program, idx) => {
            const isReversed = idx % 2 === 1;

            return (
              <div
                key={program.id}
                id={program.id}
                className="scroll-mt-24 rounded-[34px] bg-cream/75 border border-border-soft p-6 sm:p-9 lg:p-12 shadow-card"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  {/* Image Column */}
                  <ScrollReveal
                    className={`lg:col-span-5 ${
                      isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="relative aspect-[4/5] sm:aspect-[4/4] rounded-[28px] overflow-hidden border-4 border-white shadow-card bg-mint-tint">
                      <Image
                        src={program.image}
                        alt={program.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="object-cover object-center"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold text-forest shadow-xs">
                          <Sparkles className="h-3.5 w-3.5 text-emerald" />
                          <span>{program.badge}</span>
                        </span>
                      </div>
                    </div>
                  </ScrollReveal>

                  {/* Details Column */}
                  <ScrollReveal
                    delay={0.08}
                    className={`lg:col-span-7 space-y-6 ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div>
                      <span className="text-xs font-extrabold uppercase tracking-wider text-emerald">
                        Program 0{idx + 1}
                      </span>
                      <h2 className="mt-1 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-deep">
                        {program.name}
                      </h2>
                      <p className="mt-3 text-base text-charcoal/85 leading-relaxed">
                        {program.overview}
                      </p>
                    </div>

                    {/* Verified Target Age, Schedule & Teacher Ratio */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="flex items-start gap-2.5 rounded-2xl bg-lime/70 border border-sage/60 px-4 py-3 text-xs sm:text-sm text-deep">
                        <Users className="h-4 w-4 text-forest shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold block">Kelompok Usia</span>
                          <span>{program.targetAgeLabel}</span>
                          {program.teacherRatio && (
                            <span className="block text-xs font-semibold text-forest mt-0.5">
                              Rasio Guru: {program.teacherRatio}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-start gap-2.5 rounded-2xl bg-white border border-border-soft px-4 py-3 text-xs sm:text-sm text-deep">
                        <Clock className="h-4 w-4 text-emerald shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold block">Hari &amp; Jam Belajar</span>
                          <span>{program.scheduleLabel}</span>
                        </div>
                      </div>
                    </div>

                    {program.uniformSchedule && (
                      <div className="flex items-start gap-2.5 rounded-2xl bg-mint-tint border border-border-soft px-4 py-3 text-xs sm:text-sm text-deep">
                        <Shirt className="h-4 w-4 text-forest shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold">Jadwal Seragam: </span>
                          <span className="text-charcoal/85">{program.uniformSchedule}</span>
                        </div>
                      </div>
                    )}

                    {/* Focus / Highlights */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {program.highlights.map((item) => (
                        <div
                          key={item.title}
                          className="rounded-2xl bg-white border border-border-soft p-4 sm:p-5"
                        >
                          <div className="flex items-start gap-2.5">
                            <CheckCircle2 className="h-5 w-5 text-emerald shrink-0 mt-0.5" />
                            <div>
                              <h3 className="text-sm sm:text-base font-bold text-deep">
                                {item.title}
                              </h3>
                              <p className="mt-1 text-xs sm:text-sm text-charcoal/80 leading-relaxed">
                                {item.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Separate TK A & TK B Sub-Levels for Kindergarten */}
                    {program.subLevels && (
                      <div className="space-y-3 pt-2">
                        <h3 className="text-sm font-extrabold uppercase tracking-wider text-forest">
                          Jenjang Kindergarten
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {program.subLevels.map((sub) => (
                            <div
                              key={sub.name}
                              className="rounded-2xl bg-mint-tint border border-sage/50 p-5 flex flex-col justify-between gap-4"
                            >
                              <div className="space-y-1.5">
                                <div className="flex items-center justify-between gap-2">
                                  <h4 className="text-lg font-extrabold text-deep">
                                    {sub.name}
                                  </h4>
                                  <span className="rounded-full bg-lime px-2.5 py-0.5 text-[11px] font-bold text-forest">
                                    {sub.ageRange}
                                  </span>
                                </div>
                                <p className="text-xs font-semibold text-emerald">
                                  {sub.schedule}
                                </p>
                                <p className="pt-1 text-sm text-charcoal/85 leading-relaxed">
                                  {sub.focus}
                                </p>
                              </div>
                              <WhatsAppButton
                                label={`Tanya ${sub.name}`}
                                topic={sub.whatsappTopic}
                                variant="soft"
                                size="sm"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Sample Nutritious Menu for Daycare */}
                    {program.id === "daycare" && (
                      <div className="rounded-2xl bg-white border border-border-soft p-5 space-y-3">
                        <div className="flex items-center gap-2 text-sm font-extrabold text-deep">
                          <Utensils className="h-4 w-4 text-emerald" />
                          <span>Contoh Menu Makan Sehat &amp; Bergizi Daycare</span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-[13px]">
                          {DAYCARE_SAMPLE_MENUS.map((m) => (
                            <div
                              key={m.day}
                              className="rounded-xl bg-mint-tint/70 border border-border-soft/70 px-3.5 py-2.5"
                            >
                              <span className="font-bold text-forest">{m.day}: </span>
                              <span className="text-charcoal/85">{m.menu}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Extra Note if applicable */}
                    {program.extraNote && (
                      <div className="rounded-2xl border border-sage/60 bg-lime/45 p-4 text-xs sm:text-sm text-deep">
                        {program.extraNote}
                      </div>
                    )}

                    {/* Program-Specific CTAs */}
                    <div className="pt-2 flex flex-wrap items-center gap-3.5">
                      <WhatsAppButton
                        label={`Konsultasi ${program.shortTitle} via WhatsApp`}
                        topic={program.whatsappTopic}
                        size="md"
                      />
                      <Link
                        href="/fasilitas"
                        className="rounded-full border border-border-soft bg-white px-5 py-3 text-sm font-semibold text-deep hover:bg-lime transition-colors"
                      >
                        Lihat Fasilitas Terkait
                      </Link>
                    </div>
                  </ScrollReveal>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Official Extracurriculars & Enrichment Programs */}
      <section className="py-14 sm:py-18 bg-mint-tint/65">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Ekstrakurikuler & Pengayaan"
            title="Aktivitas Penunjang Bakat & Karakter Anak"
            description="Terjadwal rutin sesuai Parent's Handbook Latansa untuk mengasah musikalitas, motorik, keberanian, teknologi, dan hafalan Al-Qur'an."
            className="mb-10"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SCHOOL_EXTRACURRICULARS.map((ex) => (
              <ScrollReveal key={ex.name}>
                <div className="h-full rounded-2xl bg-white border border-border-soft p-5 shadow-xs space-y-1.5">
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-lime text-forest mb-1">
                    <Music className="h-4 w-4" />
                  </div>
                  <h3 className="text-base font-extrabold text-deep">{ex.name}</h3>
                  <p className="text-xs sm:text-sm text-charcoal/80 leading-relaxed">
                    {ex.schedule}
                  </p>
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
