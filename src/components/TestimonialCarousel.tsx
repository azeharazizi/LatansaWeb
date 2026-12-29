"use client";

import { useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { VERIFIED_TESTIMONIALS } from "@/data/testimonials";
import { SectionHeading } from "./SectionHeading";

/**
 * TestimonialCarousel
 * Renders only when verified, parent-approved testimonials are added in src/data/testimonials.ts.
 * Per PRD Section 8: "If testimonials have not been collected, do not invent any.
 * Hide the section until verified testimonials are available."
 */
export function TestimonialCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const approved = VERIFIED_TESTIMONIALS.filter(
    (item) => item.approvedForPublication
  );

  if (approved.length === 0) {
    return null;
  }

  const scrollByCard = (direction: "prev" | "next") => {
    const container = scrollRef.current;
    if (!container) return;
    const distance = Math.min(container.clientWidth * 0.85, 420);
    container.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: "smooth",
    });
  };

  return (
    <section className="py-16 sm:py-20 bg-mint-tint/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <SectionHeading
            align="left"
            eyebrow="Testimoni Orang Tua"
            title="Cerita dari Ayah dan Bunda Latansa"
          />
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollByCard("prev")}
              aria-label="Testimoni sebelumnya"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white border border-border-soft text-deep hover:bg-lime transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard("next")}
              aria-label="Testimoni berikutnya"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white border border-border-soft text-deep hover:bg-lime transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          {approved.map((item) => (
            <article
              key={item.id}
              className="snap-start shrink-0 w-[86vw] sm:w-[360px] lg:w-[390px] rounded-[26px] bg-white border border-border-soft p-6 shadow-card flex flex-col justify-between"
            >
              <div>
                <Quote className="h-8 w-8 text-sage mb-3" />
                <p className="text-sm sm:text-base text-charcoal/90 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-border-soft flex items-center gap-3">
                {item.photoUrl && (
                  <div className="relative h-11 w-11 rounded-full overflow-hidden shrink-0 bg-lime">
                    <Image
                      src={item.photoUrl}
                      alt={item.parentName}
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  </div>
                )}
                <div>
                  <p className="text-sm font-bold text-deep">
                    {item.parentName}
                  </p>
                  <p className="text-xs font-medium text-emerald">
                    {item.childProgram}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
