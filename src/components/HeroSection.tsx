"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronRight, FileDown } from "lucide-react";
import { PROGRAMS } from "@/data/programs";
import { BROCHURE_URL } from "@/data/school";
import {
  TeddyBearIllustration,
  AbcBlocksIllustration,
  GraduationCapIllustration,
} from "./ProgramIllustrations";
import { InteractiveCard } from "./InteractiveCard";
import { SectionBackdrop } from "./SectionBackdrop";

const EASE = [0.22, 1, 0.36, 1] as const;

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
      {/* Upper Full-Bleed Soft Translucent Photo Hero */}
      <div className="relative pt-10 pb-24 sm:pt-16 sm:pb-32 lg:pt-20 lg:pb-36 overflow-hidden bg-cream-sunlit">
        <SectionBackdrop variant="hero" />
        {/* Full-Bleed Authentic Latansa Children Background Photo */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Image
            src="/images/activities/cooking-class-hd.jpg"
            alt=""
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-[center_28%] lg:object-[72%_30%] opacity-78 sm:opacity-82 lg:opacity-90 scale-[1.02]"
          />
          {/* Directional cream scrim keeps headline readable while preserving photo clarity */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#FFFDF4]/82 via-[#FFFDF4]/45 to-[#FFFDF4]/18 lg:bg-gradient-to-r lg:from-[#FFFDF4]/90 lg:via-[#FFFDF4]/52 lg:via-[46%] lg:to-[#FFFDF4]/5" />
          {/* Gentle Top Blend */}
          <div className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#FFFDF4]/70 to-transparent" />
        </div>

        {/* Gently Drifting Ambient Clouds */}
        <svg
          aria-hidden="true"
          viewBox="0 0 180 64"
          fill="none"
          className="pointer-events-none hidden sm:block absolute top-6 left-[38%] w-36 text-white/65 animate-cloud-drift z-10"
        >
          <path
            d="M32 52H144C158 52 168 42 168 30C168 18 158 10 146 11C141 4 131 0 120 2C111 -1 99 1 92 9C83 4 70 5 62 13C51 11 40 18 38 28C26 29 18 37 18 44C18 49 24 52 32 52Z"
            fill="currentColor"
          />
        </svg>

        <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mx-auto lg:mx-0 space-y-4 sm:space-y-5 text-center lg:text-left">
            <motion.h1
              {...fadeUp(0.04)}
              className="text-[32px] min-[390px]:text-[37px] sm:text-5xl lg:text-[58px] font-extrabold tracking-tight text-forest leading-[1.08] drop-shadow-[0_2px_14px_rgba(255,253,244,0.95)]"
            >
              Cerdas, Kreatif,
              <br />
              Islamic, Mandiri
            </motion.h1>

            <motion.p
              {...fadeUp(0.1)}
              className="text-[14.5px] sm:text-lg lg:text-[19px] text-deep leading-relaxed max-w-[330px] sm:max-w-md mx-auto lg:mx-0 font-bold drop-shadow-[0_1px_10px_rgba(255,253,244,0.95)]"
            >
              Pendidikan Anak Usia Dini yang Menyenangkan dengan Nilai-Nilai
              Islami
            </motion.p>

            <motion.div
              {...fadeUp(0.16)}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3 pt-1"
            >
              <Link
                href="/tentang-kami"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-forest hover:bg-deep px-5 sm:px-7 py-3 sm:py-3.5 text-[13.5px] sm:text-[15px] font-semibold text-white shadow-floating transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Kenali Latansa</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <a
                href={BROCHURE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-white/95 hover:bg-lime border border-sage/80 px-4.5 sm:px-5 py-3 sm:py-3.5 text-[13.5px] sm:text-[15px] font-bold text-forest shadow-soft transition-all duration-200 hover:-translate-y-0.5"
              >
                <FileDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
                <span>Brosur PDF</span>
              </a>
            </motion.div>
          </div>
        </div>

        {/* Bottom Organic Layered Botanical Hills */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 overflow-hidden leading-none"
        >
          <LeafSprigDoodle className="hidden md:block absolute left-5 bottom-[92px] h-10 w-10 opacity-90 z-10 animate-slow-sway" />
          <LeafSprigDoodle className="hidden md:block absolute left-[24%] bottom-[82px] h-8 w-8 opacity-85 z-10 animate-slow-sway" />
          <svg
            viewBox="0 0 1440 165"
            fill="none"
            preserveAspectRatio="none"
            className="w-full h-22 sm:h-30 lg:h-36 block"
          >
            <path
              d="M0 10C220 72 480 106 820 74C1080 50 1285 40 1440 18V165H0V10Z"
              fill="#DDF0B2"
              fillOpacity="0.9"
            />
            <path
              d="M0 36C270 98 560 112 850 64C1120 20 1300 46 1440 32V165H0V36Z"
              fill="#B8D8A0"
              fillOpacity="0.72"
            />
            <path
              d="M0 58C310 112 610 116 900 72C1150 36 1315 58 1440 48V165H0V58Z"
              fill="#78B83F"
              fillOpacity="0.42"
            />
            <path
              d="M0 86C340 126 700 122 1030 92C1220 74 1350 74 1440 84V165H0V86Z"
              fill="#FFFDF3"
            />
          </svg>
        </div>
      </div>

      {/* Overlapping Floating Program Cards (Daycare, Playgroup, Kindergarten) */}
      <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-12 sm:-mt-16 lg:-mt-20 pb-4 sm:pb-6">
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
              <InteractiveCard
                key={program.id}
                className="rounded-[20px] sm:rounded-[24px]"
                tiltMax={2.8}
              >
                <Link
                  href={`/program#${program.id}`}
                  className="group flex h-full items-center md:items-start gap-3.5 sm:gap-4 rounded-[20px] sm:rounded-[24px] bg-white border border-border-soft hover:border-sage p-3.5 sm:p-5 shadow-card transition-all duration-300 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
                >
                  <div className="transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                    {getProgramIllustration(program.id)}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="text-[16px] sm:text-[19px] font-extrabold text-deep leading-tight group-hover:text-forest transition-colors">
                        {program.shortTitle}
                      </h2>
                      <span className="md:hidden inline-flex items-center rounded-full bg-lime px-2 py-0.5 text-[10px] font-extrabold text-forest">
                        {program.id === "daycare"
                          ? "18 Bln–7 Thn"
                          : program.id === "playgroup"
                          ? "3–4 Thn"
                          : "4–6 Thn"}
                      </span>
                    </div>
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
              </InteractiveCard>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
