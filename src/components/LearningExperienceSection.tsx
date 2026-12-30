"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, Maximize2 } from "lucide-react";
import { HOME_FEATURED_ACTIVITIES, ActivityItem } from "@/data/activities";
import { SectionHeading } from "./SectionHeading";
import { ScrollReveal } from "./MotionPrimitives";
import { Lightbox } from "./Lightbox";
import { InteractiveCard } from "./InteractiveCard";
import { BotanicalLeaf, PaperPlaneDoodle } from "./OrganicShapes";

export function LearningExperienceSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const items: ActivityItem[] = HOME_FEATURED_ACTIVITIES;

  return (
    <section className="relative py-16 sm:py-20 lg:py-24 bg-cream-sunlit bg-botanical-dots overflow-hidden">
      <PaperPlaneDoodle className="pointer-events-none hidden lg:block absolute top-12 right-[12%] w-32 h-20 text-emerald/30 animate-cloud-drift-reverse" />
      <BotanicalLeaf className="pointer-events-none hidden md:block absolute -bottom-8 -right-6 h-32 w-32 text-sage/35 animate-slow-sway" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <SectionHeading
            align="left"
            eyebrow="Pengalaman Belajar Nyata"
            title="Belajar dengan Cara yang Menyenangkan"
            description="Setiap kegiatan di Latansa dirancang agar anak merasakan langsung proses belajar melalui eksplorasi, bermain peran, praktik ibadah, dan kunjungan edukatif."
          />

          <ScrollReveal delay={0.1}>
            <Link
              href="/kegiatan"
              className="group inline-flex items-center gap-2 rounded-full border-2 border-emerald bg-white px-5 py-3 text-sm sm:text-base font-semibold text-forest transition-all duration-200 hover:bg-emerald hover:text-white hover:-translate-y-0.5 shrink-0"
            >
              <span>Lihat Semua Kegiatan</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </ScrollReveal>
        </div>

        {/* Varied Editorial Bento Grid for the 8 Featured Activities */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5">
          {items.map((item, idx) => {
            // Editorial varied card sizing so cards are not visually identical
            const colSpanClass =
              idx === 0
                ? "lg:col-span-6"
                : idx === 1
                ? "lg:col-span-6"
                : idx === 2 || idx === 3 || idx === 4
                ? "lg:col-span-4"
                : idx === 5
                ? "lg:col-span-5"
                : idx === 6
                ? "lg:col-span-4"
                : "lg:col-span-3";

            const isHeroPair = idx === 0 || idx === 1;

            return (
              <ScrollReveal
                key={item.id}
                delay={Math.min(idx * 0.05, 0.25)}
                className={colSpanClass}
              >
                <InteractiveCard className="h-full rounded-[26px]" tiltMax={2.2}>
                  <article
                    className={`group h-full flex flex-col overflow-hidden rounded-[26px] border border-border-soft hover:border-sage shadow-card transition-all duration-300 hover:shadow-card-hover ${
                      isHeroPair ? "bg-white" : idx % 2 === 0 ? "bg-mint-tint/80" : "bg-white"
                    }`}
                  >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Lihat detail kegiatan ${item.title}`}
                    className="flex-1 flex flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald"
                  >
                    <div
                      className={`relative w-full overflow-hidden bg-mint-tint ${
                        isHeroPair ? "aspect-[16/10]" : "aspect-[4/3]"
                      }`}
                    >
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        loading="lazy"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                        className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center rounded-full bg-white/95 backdrop-blur-xs px-3 py-1 text-[11px] font-bold text-forest shadow-xs">
                          {item.category}
                        </span>
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-deep/65 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                          <Maximize2 className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>

                    <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between">
                      <div>
                        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald mb-2">
                          <Calendar className="h-3.5 w-3.5" />
                          <span>{item.dateLabel}</span>
                        </div>
                        <h3
                          className={`font-extrabold text-deep leading-snug group-hover:text-emerald transition-colors ${
                            isHeroPair ? "text-xl sm:text-2xl" : "text-lg"
                          }`}
                        >
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm text-charcoal/80 leading-relaxed line-clamp-3">
                          {item.shortDescription}
                        </p>
                      </div>
                    </div>
                  </button>
                  </article>
                </InteractiveCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      <Lightbox
        items={items}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={(i) => setActiveIndex(i)}
      />
    </section>
  );
}
