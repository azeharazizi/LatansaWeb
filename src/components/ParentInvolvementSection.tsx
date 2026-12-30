import Image from "next/image";
import Link from "next/link";
import { Users, Sparkles, HandHeart, ArrowRight } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { ScrollReveal } from "./MotionPrimitives";
import { FlowerDoodle, LeafBranchDoodle } from "./OrganicShapes";

export function ParentInvolvementSection() {
  const collaborationHighlights = [
    {
      title: "Parents Day",
      desc: "Momen khusus menghadirkan Ayah dan Bunda dalam suasana belajar yang hangat bersama teman sekelas.",
      icon: Users,
    },
    {
      title: "Guest Teacher",
      desc: "Orang tua berbagi ilmu profesi secara langsung — seperti Ayah Salsa yang memperkenalkan profesi Apoteker sehingga anak-anak tak lagi takut minum obat.",
      icon: Sparkles,
    },
    {
      title: "Parent-Child Creative Workshops",
      desc: "Kegiatan berkreasi bersama seperti Kolaborasi Clay Orang Tua dan Anak di tingkat kecamatan IGTKI-PGRI Rawalumbu.",
      icon: HandHeart,
    },
  ];

  return (
    <section className="relative py-16 sm:py-20 lg:py-24 bg-cream-sunlit overflow-hidden">
      <LeafBranchDoodle className="pointer-events-none hidden md:block absolute top-10 -right-4 h-32 w-32 text-sage/55 animate-slow-sway" />
      <FlowerDoodle className="pointer-events-none hidden lg:block absolute bottom-12 left-10 h-12 w-12 text-amber-400/70 animate-slow-sway" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Authentic Parent-School Collaboration Photos */}
          <ScrollReveal className="lg:col-span-6 order-2 lg:order-1">
            <div className="grid grid-cols-12 gap-4 items-center">
              <div className="col-span-7 relative rounded-[30px] overflow-hidden border-4 border-white shadow-card aspect-[4/5] bg-mint-tint">
                <Image
                  src="/images/activities/parents-day.jpg"
                  alt="Parents Day Belajar Bersama Ayah mengenalkan profesi Apoteker di PG-TK Latansa"
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 60vw, 30vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep/85 via-deep/30 to-transparent p-4 text-white">
                  <span className="inline-block rounded-full bg-lime px-2.5 py-0.5 text-[11px] font-bold text-deep">
                    Parents Day • Mei 2026
                  </span>
                  <p className="mt-1.5 text-sm font-bold leading-snug">
                    Belajar Bersama Ayah: Profesi Apoteker
                  </p>
                </div>
              </div>

              <div className="col-span-5 space-y-4">
                <div className="relative rounded-[26px] overflow-hidden border-4 border-white shadow-card aspect-[3/4] bg-mint-tint">
                  <Image
                    src="/images/activities/clay-collaboration.jpg"
                    alt="Kolaborasi Clay 2026 bersama Orangtua dan Anak IGTKI-PGRI Rawalumbu"
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 40vw, 20vw"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep/85 to-transparent p-3 text-white">
                    <p className="text-xs font-bold leading-snug">
                      Kolaborasi Clay Orang Tua &amp; Anak
                    </p>
                  </div>
                </div>

                <div className="rounded-[24px] bg-mint-tint border border-border-soft p-4">
                  <p className="text-xs font-extrabold text-forest">
                    Kolaborasi Keluarga
                  </p>
                  <p className="mt-1 text-xs text-charcoal/80 leading-relaxed">
                    Sinergi sekolah dan rumah membuat anak merasa didukung penuh.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right: Story & Highlights */}
          <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <SectionHeading
              align="left"
              eyebrow="Keterlibatan Orang Tua"
              title="Karena Tumbuh Kembang Anak Adalah Perjalanan Bersama"
              description="Di Latansa, Ayah dan Bunda bukan sekadar pengantar di gerbang sekolah, melainkan mitra sejati guru dalam mendampingi pengalaman belajar si kecil."
            />

            <div className="space-y-4">
              {collaborationHighlights.map((item) => {
                const Icon = item.icon;
                return (
                  <ScrollReveal key={item.title} delay={0.08}>
                    <div className="flex items-start gap-4 rounded-2xl bg-white border border-border-soft p-4 sm:p-5 shadow-xs transition-all duration-200 hover:shadow-card">
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-lime text-forest shrink-0">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-extrabold text-deep">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm text-charcoal/80 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>

            <ScrollReveal delay={0.2}>
              <Link
                href="/kegiatan"
                className="group inline-flex items-center gap-2 text-sm sm:text-base font-bold text-emerald hover:text-forest transition-colors"
              >
                <span>Jelajahi Dokumentasi Kolaborasi Lainnya</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
