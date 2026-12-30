"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowRight, ChevronLeft, ChevronRight, ShieldCheck, BookOpen, Users, Star } from "lucide-react";
import { ACTIVITIES, ActivityItem } from "@/data/activities";
import {
  CONFIRMED_HOME_FEATURE_STRIP,
  FeatureStripItem,
} from "@/data/school";
import { PlayfulSparkle } from "./OrganicShapes";
import { ScrollReveal } from "./MotionPrimitives";
import { Lightbox } from "./Lightbox";
import { SectionBackdrop } from "./SectionBackdrop";

interface StripPhotoSlot {
  activity: ActivityItem;
  displayImage: string;
  aspectClass: string;
  tiltClass: string;
  mobileWidthClass: string;
}

function getActivityOrFirst(id: string): ActivityItem {
  return ACTIVITIES.find((a) => a.id === id) ?? ACTIVITIES[0];
}

const EDITORIAL_STRIP_SLOTS: StripPhotoSlot[] = [
  {
    activity: getActivityOrFirst("praktik-sholat-ibadah"),
    displayImage: "/images/activities/praktik-sholat.jpg",
    aspectClass: "aspect-[4/4.3] md:aspect-[4/4.35]",
    tiltClass: "md:-rotate-2",
    mobileWidthClass: "w-[44vw] sm:w-[34vw]",
  },
  {
    activity: getActivityOrFirst("daycare-pom-mini"),
    displayImage: "/images/activities/daycare-pom-mini.jpg",
    aspectClass: "aspect-[5/4] md:aspect-[5/4.2]",
    tiltClass: "md:rotate-1",
    mobileWidthClass: "w-[48vw] sm:w-[36vw]",
  },
  {
    activity: getActivityOrFirst("manasik-haji"),
    displayImage: "/images/activities/manasik-haji.jpg",
    aspectClass: "aspect-[16/11] md:aspect-[16/10]",
    tiltClass: "md:rotate-0 md:z-10",
    mobileWidthClass: "w-[56vw] sm:w-[40vw]",
  },
  {
    activity: getActivityOrFirst("pentas-seni-wisuda"),
    displayImage: "/images/activities/pentas-seni-wisuda.jpg",
    aspectClass: "aspect-[5/4] md:aspect-[5/4.2]",
    tiltClass: "md:-rotate-1",
    mobileWidthClass: "w-[48vw] sm:w-[36vw]",
  },
  {
    activity: getActivityOrFirst("farmer-roleplay"),
    displayImage: "/images/activities/petani-outdoor-hd.jpg",
    aspectClass: "aspect-[4/4.3] md:aspect-[4/4.35]",
    tiltClass: "md:rotate-2",
    mobileWidthClass: "w-[44vw] sm:w-[34vw]",
  },
];

function renderFeatureIcon(icon: FeatureStripItem["icon"]) {
  const cls = "h-5 w-5 sm:h-6 sm:w-6 text-forest stroke-[2.1] shrink-0";
  switch (icon) {
    case "shield":
      return <ShieldCheck className={cls} />;
    case "book":
      return <BookOpen className={cls} />;
    case "users":
      return <Users className={cls} />;
    case "star":
      return <Star className="h-5 w-5 sm:h-6 sm:w-6 fill-leaf text-leaf shrink-0" />;
  }
}

export function ActivitiesStripSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [selectedSnap, setSelectedSnap] = useState<number>(0);
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "center",
    loop: true,
    skipSnaps: false,
  });
  const lightboxItems = EDITORIAL_STRIP_SLOTS.map((s) => s.activity);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedSnap(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section className="relative pt-3 pb-12 sm:pt-5 sm:pb-14 bg-activities-bright overflow-hidden">
      <SectionBackdrop variant="activities" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Delicate Playful 4-Point Sparkles framing the section like the Mockup */}
        <PlayfulSparkle className="hidden lg:block h-6 w-6 text-amber-400/90 absolute right-4 -top-2" />
        <PlayfulSparkle className="hidden lg:block h-5 w-5 text-amber-400/85 absolute left-2 bottom-24" />

        {/* Centered Title + Short Subtitle + Right "Lihat Semua" Pill */}
        <ScrollReveal>
          <div className="relative flex flex-col items-center justify-center mb-5 sm:mb-7">
            <div className="text-center max-w-xl mx-auto">
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight text-deep leading-tight">
                Kegiatan Seru di Latansa
              </h2>
              <p className="mt-1 text-xs sm:text-[15px] text-charcoal/85">
                Belajar lewat pengalaman, bermain, dan berkreasi!
              </p>
            </div>

            <div className="mt-3 md:mt-0 md:absolute md:right-0 md:top-1/2 md:-translate-y-1/2">
              <Link
                href="/kegiatan"
                className="group inline-flex items-center gap-2 rounded-full bg-forest hover:bg-deep px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-soft transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Lihat Semua</span>
                <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </ScrollReveal>

        {/* Mobile Embla Carousel v8 (silky loop swipe + prev/next + dots) */}
        <div className="md:hidden space-y-3 overflow-hidden">
          <div ref={emblaRef} className="overflow-hidden">
            <div className="flex touch-pan-y pinch-zoom -ml-3">
              {EDITORIAL_STRIP_SLOTS.map((slot, idx) => (
                <div
                  key={slot.activity.id}
                  className="flex-[0_0_74%] sm:flex-[0_0_54%] min-w-0 pl-3"
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Lihat dokumentasi ${slot.activity.title}`}
                    className="group relative block w-full aspect-[4/3.4] rounded-[20px] overflow-hidden border-[3px] border-white/95 shadow-card bg-mint-tint text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
                  >
                    <Image
                      src={slot.displayImage}
                      alt={slot.activity.imageAlt}
                      fill
                      loading="eager"
                      sizes="74vw"
                      className="object-cover object-center"
                    />
                    <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5">
                      <span className="inline-block max-w-full truncate rounded-full bg-white/95 backdrop-blur-xs px-3 py-1 text-[11px] font-bold text-deep shadow-xs">
                        {slot.activity.title}
                      </span>
                    </div>
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-1.5" aria-label="Navigasi slide galeri">
              {EDITORIAL_STRIP_SLOTS.map((slot, idx) => {
                const active = idx === selectedSnap;
                return (
                  <button
                    key={slot.activity.id}
                    type="button"
                    onClick={() => emblaApi?.scrollTo(idx)}
                    aria-label={`Pilih foto ${idx + 1}: ${slot.activity.title}`}
                    aria-current={active ? "true" : undefined}
                    className={`h-2.5 rounded-full transition-all ${
                      active ? "w-6 bg-forest" : "w-2.5 bg-sage/80 hover:bg-forest/60"
                    }`}
                  />
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => emblaApi?.scrollPrev()}
                aria-label="Foto kegiatan sebelumnya"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white border border-border-soft text-forest shadow-xs hover:bg-lime transition-colors"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => emblaApi?.scrollNext()}
                aria-label="Foto kegiatan berikutnya"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white border border-border-soft text-forest shadow-xs hover:bg-lime transition-colors"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Asymmetric Horizontal Editorial Gallery */}
        <div className="hidden md:grid md:grid-cols-[16.5fr_20fr_27fr_20fr_16.5fr] md:items-center gap-3 lg:gap-3.5 pb-2">
          {EDITORIAL_STRIP_SLOTS.map((slot, idx) => (
            <button
              key={slot.activity.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Lihat dokumentasi ${slot.activity.title}`}
              className={`group relative w-full ${slot.aspectClass} ${slot.tiltClass} rounded-[22px] overflow-hidden border-[3px] border-white/95 shadow-card bg-mint-tint text-left transition-all duration-300 hover:rotate-0 hover:-translate-y-1 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest`}
            >
              <Image
                src={slot.displayImage}
                alt={slot.activity.imageAlt}
                fill
                loading="eager"
                sizes="24vw"
                className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200">
                <span className="inline-block max-w-full truncate rounded-full bg-white/95 backdrop-blur-xs px-3 py-1 text-[11px] font-bold text-deep shadow-xs">
                  {slot.activity.title}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Feature strip with verified school highlights */}
        <ScrollReveal delay={0.1} className="mt-5 sm:mt-7">
          <div className="rounded-[20px] sm:rounded-[24px] bg-lime border border-sage/40 px-5 py-4 sm:px-8 sm:py-4.5">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 items-center">
              {CONFIRMED_HOME_FEATURE_STRIP.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-2.5 sm:gap-3 justify-start lg:justify-center"
                >
                  {renderFeatureIcon(item.icon)}
                  <div className="leading-snug text-xs sm:text-[13.5px] font-bold text-deep">
                    <span className="block">{item.labelLine1}</span>
                    <span className="block">{item.labelLine2}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>

      <Lightbox
        items={lightboxItems}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={(i) => setActiveIndex(i)}
      />
    </section>
  );
}
