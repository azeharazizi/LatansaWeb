import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { ISLAMIC_HIGHLIGHTS } from "@/data/school";
import { SectionHeading } from "./SectionHeading";
import { ScrollReveal, StaggerGroup, StaggerItem } from "./MotionPrimitives";
import { BotanicalLeaf, LeafBranchDoodle, SectionWave } from "./OrganicShapes";

export function IslamicCharacterSection() {
  return (
    <section className="relative bg-forest text-white overflow-hidden">
      <SectionWave fill="#FFFDF4" flip className="-mt-0.5" />

      {/* Soft botanical corner foliage (no logo silhouette) */}
      <BotanicalLeaf className="pointer-events-none absolute top-16 -right-6 h-32 w-32 text-leaf/25 animate-slow-sway" />
      <LeafBranchDoodle className="pointer-events-none absolute bottom-16 -left-4 h-36 w-36 text-lime/20 animate-slow-sway" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 left-[12%] h-64 w-64 rounded-full bg-leaf/15 blur-3xl animate-ambient-breathe"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Heading + 6 Islamic Character Pillars */}
          <div className="lg:col-span-7 space-y-8">
            <SectionHeading
              align="left"
              theme="dark"
              eyebrow="Islamic Character Building"
              title="Tumbuh dengan Ilmu, Berakhlak dengan Nilai Islami"
              description="Nilai-nilai Islam dikenalkan melalui pembiasaan, keteladanan, cerita, dan aktivitas yang menyenangkan."
            />

            <StaggerGroup
              staggerDelay={0.07}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {ISLAMIC_HIGHLIGHTS.map((item) => (
                <StaggerItem key={item.title}>
                  <div className="h-full rounded-2xl bg-deep/55 border border-white/15 p-4 sm:p-5 backdrop-blur-xs transition-colors duration-200 hover:bg-deep/75">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-lime shrink-0 mt-0.5" />
                      <div>
                        <h3 className="text-base font-bold text-white">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm text-lime/85 leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>

          {/* Right: Rounded Authentic School Documentation */}
          <ScrollReveal delay={0.12} className="lg:col-span-5">
            <div className="grid grid-cols-12 gap-3.5 sm:gap-4 items-center">
              <div className="col-span-7 relative rounded-[28px] overflow-hidden border-4 border-white/20 shadow-2xl aspect-[3/4] bg-deep">
                <Image
                  src="/images/activities/manasik-haji.jpg"
                  alt="Kegiatan Manasik Haji siswa-siswi TK Latansa Islamic School Kemang Pratama di miniatur Ka'bah"
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 60vw, 28vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep/90 to-transparent p-3.5">
                  <span className="text-[11px] font-bold text-lime">
                    Program Islami
                  </span>
                  <p className="text-xs sm:text-sm font-bold text-white">
                    Praktik Manasik Haji Cilik
                  </p>
                </div>
              </div>

              <div className="col-span-5 space-y-3.5 sm:space-y-4">
                <div className="relative rounded-[24px] overflow-hidden border-4 border-white/20 shadow-xl aspect-[3/4] bg-deep">
                  <Image
                    src="/images/activities/praktik-sholat.jpg"
                    alt="Pembiasaan sholat berjamaah siswa PG-TK & Daycare Latansa"
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 40vw, 18vw"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep/90 to-transparent p-3">
                    <p className="text-xs font-bold text-white leading-snug">
                      Sholat Berjamaah &amp; Iqro
                    </p>
                  </div>
                </div>

                <div className="rounded-[22px] bg-lime text-deep p-4 shadow-lg">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-forest">
                    Pendekatan Lembut
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-semibold leading-snug">
                    Cinta Allah &amp; Rasul-Nya tumbuh alami lewat teladan dan keceriaan.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      <SectionWave fill="#FFFDF4" />
    </section>
  );
}
