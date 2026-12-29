"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";
import { PROGRAMS } from "@/data/programs";
import {
  TeddyBearIllustration,
  AbcBlocksIllustration,
  GraduationCapIllustration,
} from "./ProgramIllustrations";
import { SoftFloat } from "./MotionPrimitives";

const EASE = [0.22, 1, 0.36, 1] as const;

function SunDoodle({ className = "h-12 w-12" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      <circle cx="32" cy="32" r="12" fill="#FDE047" stroke="#F59E0B" strokeWidth="2.3" />
      <circle cx="27.8" cy="30" r="1.4" fill="#92400E" />
      <circle cx="36.2" cy="30" r="1.4" fill="#92400E" />
      <path d="M28.2 34.4C29.7 36.4 34.3 36.4 35.8 34.4" stroke="#92400E" strokeWidth="1.8" strokeLinecap="round" />
      <path
        d="M32 7.5V13.5M32 50.5V56.5M7.5 32H13.5M50.5 32H56.5M14.8 14.8L19.2 19.2M44.8 44.8L49.2 49.2M49.2 14.8L44.8 19.2M19.2 44.8L14.8 49.2"
        stroke="#F59E0B"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function HeartDoodle({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
      <path
        d="M24 39C24 39 8 29 8 17.5C8 12.5 12 9 16.5 9C19.8 9 22.3 10.8 24 13.5C25.7 10.8 28.2 9 31.5 9C36 9 40 12.5 40 17.5C40 29 24 39 24 39Z"
        stroke="#EAB308"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LeafSprigDoodle({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
      <path
        d="M24 41C24 28 25.5 18 33.5 9.5C30 20.5 28 29 24 41Z"
        fill="#78B83F"
      />
      <path
        d="M23 36.5C18 27 12 22 6.5 18.5C13.5 19.5 19.5 25.5 23 36.5Z"
        fill="#A8C98A"
      />
      <path
        d="M25 34.5C30 26 36 22 42 20C36 27 31 31 25 34.5Z"
        fill="#66A631"
      />
    </svg>
  );
}

function getProgramIllustration(id: string) {
  switch (id) {
    case "daycare":
      return <TeddyBearIllustration className="h-12 w-12 sm:h-14 sm:w-14 md:h-[68px] md:w-[68px] shrink-0" />;
    case "playgroup":
      return <AbcBlocksIllustration className="h-12 w-12 sm:h-14 sm:w-14 md:h-[68px] md:w-[68px] shrink-0" />;
    default:
      return <GraduationCapIllustration className="h-12 w-12 sm:h-14 sm:w-14 md:h-[68px] md:w-[68px] shrink-0" />;
  }
}

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  const fadeUp = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.48, delay, ease: EASE },
        };

  return (
    <section className="relative bg-cream overflow-hidden">
      {/* Upper Hero Atmosphere — Warm Cream with Selective Botanical Light */}
      <div className="relative pt-5 pb-16 sm:pt-8 sm:pb-22 lg:pt-10 lg:pb-24 overflow-hidden bg-cream">
        {/* Warm Sunlight Halo & Soft Botanical Greenery Bokeh Behind Photo Column Only */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 right-[2%] h-[420px] w-[620px] rounded-full bg-radial from-[#EAF3D0]/85 via-[#F6FAEB]/60 to-transparent blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute top-10 right-[8%] h-56 w-56 rounded-full bg-[#A8C98A]/35 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-6 right-[32%] h-48 w-48 rounded-full bg-[#FFF7D6]/85 blur-2xl"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-4 items-center">
            {/* Left Headline Column (Left on Desktop, Centered on Mobile) */}
            <div className="lg:col-span-6 space-y-3.5 sm:space-y-5 text-center lg:text-left relative z-20 lg:pb-8">
              <motion.h1
                {...fadeUp(0.04)}
                className="text-[32px] min-[390px]:text-[35px] sm:text-5xl lg:text-[56px] font-extrabold tracking-tight text-forest leading-[1.09]"
              >
                Cerdas, Kreatif,
                <br />
                Islamic, Mandiri
              </motion.h1>

              <motion.p
                {...fadeUp(0.1)}
                className="text-[14.5px] sm:text-lg lg:text-[18.5px] text-charcoal leading-relaxed max-w-[330px] sm:max-w-md mx-auto lg:mx-0 font-medium"
              >
                Pendidikan Anak Usia Dini yang Menyenangkan dengan Nilai-Nilai
                Islami
              </motion.p>

              <motion.div
                {...fadeUp(0.16)}
                className="flex justify-center lg:justify-start pt-0.5 sm:pt-1"
              >
                <Link
                  href="/tentang-kami"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-forest hover:bg-deep px-6 sm:px-7 py-3 sm:py-3.5 text-sm sm:text-[15px] font-semibold text-white shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-floating"
                >
                  <span>Kenali Latansa</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </motion.div>
            </div>

            {/* Right Dominant Integrated Children Composition (NO thick rectangular frame!) */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.97, y: 10 }}
              animate={prefersReduced ? {} : { opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.56, delay: 0.1, ease: EASE }}
              className="lg:col-span-6 relative flex justify-center lg:justify-end -mt-1 lg:mt-0 lg:-mb-6"
            >
              <div className="relative w-full max-w-[430px] sm:max-w-[500px] lg:max-w-[560px]">
                {/* Soft blurred organic greenery silhouette accents behind the photo */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-4 right-6 h-24 w-40 rounded-full bg-[#A8C98A]/35 blur-2xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-6 -left-6 h-28 w-44 rounded-full bg-[#EAF3D0]/90 blur-2xl"
                />

                {/* Smiling Sun Doodle floating naturally in the upper sky */}
                <SoftFloat
                  duration={7}
                  yOffset={4}
                  className="pointer-events-none absolute -top-3 left-2 sm:-top-5 sm:left-2 lg:-left-6 z-20"
                >
                  <SunDoodle className="h-10 w-10 sm:h-12 sm:w-12 lg:h-14 lg:w-14" />
                </SoftFloat>

                {/* Heart Outline Doodle gently floating upper-right */}
                <SoftFloat
                  duration={6}
                  yOffset={4}
                  className="pointer-events-none absolute top-3 right-3 sm:top-4 sm:right-2 z-20"
                >
                  <HeartDoodle className="h-7 w-7 sm:h-9 sm:w-9 rotate-12 opacity-80" />
                </SoftFloat>

                {/* Organic Soft-Edged Real Latansa Children Photograph Blending Directly Into Background */}
                <div
                  className="relative aspect-[16/11] sm:aspect-[4/3] w-full overflow-hidden"
                  style={{
                    WebkitMaskImage:
                      "radial-gradient(closest-side at 50% 52%, #000000 58%, rgba(0,0,0,0.88) 74%, rgba(0,0,0,0.32) 91%, transparent 100%)",
                    maskImage:
                      "radial-gradient(closest-side at 50% 52%, #000000 58%, rgba(0,0,0,0.88) 74%, rgba(0,0,0,0.32) 91%, transparent 100%)",
                  }}
                >
                  <Image
                    src="/images/activities/cooking-class-hd.jpg"
                    alt="Siswa-siswi PG-TK & Daycare Latansa Islamic School tersenyum ceria saat Kids Cooking Class"
                    fill
                    priority
                    sizes="(max-width: 768px) 96vw, 560px"
                    className="object-cover object-center scale-[1.03]"
                  />
                  {/* Soft warm sunlit perimeter melt so no hard corner edges show */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#FFFDF4]/55 via-transparent to-[#EFF6DF]/40"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#FAFCEE]/65 to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#E8F2CF]/65 to-transparent"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Organic Layered Botanical Hills (Muted Natural Sage & Leaf Green — Never Saturated) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 overflow-hidden leading-none"
        >
          <LeafSprigDoodle className="hidden md:block absolute left-5 bottom-[92px] h-10 w-10 opacity-90 z-10" />
          <LeafSprigDoodle className="hidden md:block absolute left-[24%] bottom-[82px] h-8 w-8 opacity-85 z-10 -rotate-12" />
          <svg
            viewBox="0 0 1440 165"
            fill="none"
            preserveAspectRatio="none"
            className="w-full h-22 sm:h-30 lg:h-36 block"
          >
            {/* Pale green sunlit atmospheric contour */}
            <path
              d="M0 10C220 72 480 106 820 74C1080 50 1285 40 1440 18V165H0V10Z"
              fill="#EAF3D0"
              fillOpacity="0.85"
            />
            {/* Soft sage curved hill */}
            <path
              d="M0 36C270 98 560 112 850 64C1120 20 1300 46 1440 32V165H0V36Z"
              fill="#A8C98A"
              fillOpacity="0.62"
            />
            {/* Delicate natural leaf-green meadow ribbon */}
            <path
              d="M0 58C310 112 610 116 900 72C1150 36 1315 58 1440 48V165H0V58Z"
              fill="#78B83F"
              fillOpacity="0.45"
            />
            {/* Warm cream foreground rising gently beneath card bottoms */}
            <path
              d="M0 86C340 126 700 122 1030 92C1220 74 1350 74 1440 84V165H0V86Z"
              fill="#FFFDF4"
            />
          </svg>
        </div>
      </div>

      {/* Overlapping Floating Program Cards (Daycare, Playgroup, Kindergarten) */}
      <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-10 sm:-mt-16 lg:-mt-20 pb-4 sm:pb-6">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={prefersReduced ? {} : { opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.18, ease: EASE }}
          className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 lg:gap-6"
        >
          {PROGRAMS.map((program) => {
            const subLabel =
              program.id === "daycare"
                ? "(Taman Penitipan Anak)"
                : program.id === "playgroup"
                ? "(Kelompok Bermain)"
                : "(TK A & TK B)";

            return (
              <Link
                key={program.id}
                href={`/program#${program.id}`}
                className="group flex items-center md:items-start gap-3.5 sm:gap-4 rounded-[20px] sm:rounded-[24px] bg-white border border-border-soft p-3.5 sm:p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
              >
                <div className="transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-2">
                  {getProgramIllustration(program.id)}
                </div>

                <div className="flex-1 min-w-0">
                  <h2 className="text-[16.5px] sm:text-[19px] font-extrabold text-deep leading-tight group-hover:text-forest transition-colors">
                    {program.shortTitle}
                  </h2>
                  <p className="text-xs sm:text-[13.5px] font-semibold text-forest/85 mt-0.5">
                    {subLabel}
                  </p>
                  <p className="hidden md:block mt-1.5 text-[13px] text-charcoal/85 leading-relaxed line-clamp-2">
                    {program.homeDescription}
                  </p>
                  <span className="hidden md:inline-flex items-center gap-1.5 mt-2 text-[13px] font-bold text-forest group-hover:text-emerald transition-colors">
                    <span>Selengkapnya</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </div>

                <ChevronRight className="h-5 w-5 text-forest shrink-0 md:hidden transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
