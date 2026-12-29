"use client";

import { useState } from "react";
import Image from "next/image";
import { Maximize2, Calendar } from "lucide-react";
import { ActivityItem } from "@/data/activities";
import { Lightbox } from "./Lightbox";

interface GalleryGridProps {
  items: ActivityItem[];
  variant?: "home-editorial" | "archive";
}

export function GalleryGrid({
  items,
  variant = "home-editorial",
}: GalleryGridProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // For home editorial gallery, create varied aspect spans for an organic gallery wall
  return (
    <>
      <div
        className={
          variant === "home-editorial"
            ? "grid grid-cols-2 md:grid-cols-12 gap-3.5 sm:gap-5"
            : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
        }
      >
        {items.map((item, idx) => {
          const homeSpan =
            variant === "home-editorial"
              ? idx === 0
                ? "col-span-2 md:col-span-5 md:row-span-2 min-h-[260px] md:min-h-[420px]"
                : idx === 1
                ? "col-span-1 md:col-span-4 min-h-[190px] sm:min-h-[205px]"
                : idx === 2
                ? "col-span-1 md:col-span-3 min-h-[190px] sm:min-h-[205px]"
                : idx === 3
                ? "col-span-1 md:col-span-3 min-h-[190px] sm:min-h-[205px]"
                : idx === 4
                ? "col-span-1 md:col-span-4 min-h-[190px] sm:min-h-[205px]"
                : "col-span-2 md:col-span-4 min-h-[200px]"
              : "aspect-[4/3]";

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Buka galeri ${item.title}`}
              className={`group relative overflow-hidden rounded-[24px] sm:rounded-[28px] bg-mint-tint border border-border-soft shadow-card text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald ${homeSpan}`}
            >
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                loading="lazy"
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />

              {/* Subtle gradient & caption on hover / bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-deep/85 via-deep/15 to-transparent opacity-85 sm:opacity-75 group-hover:opacity-95 transition-opacity duration-300" />

              <div className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-deep opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-xs">
                <Maximize2 className="h-3.5 w-3.5" />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-5 text-white">
                <span className="inline-block rounded-full bg-lime/95 px-2.5 py-0.5 text-[10px] sm:text-[11px] font-bold text-deep mb-1.5">
                  {item.category}
                </span>
                <h3 className="text-xs sm:text-base font-bold leading-snug line-clamp-2">
                  {item.title}
                </h3>
                <div className="mt-1 hidden sm:inline-flex items-center gap-1.5 text-[11px] text-lime/90">
                  <Calendar className="h-3 w-3" />
                  <span>{item.dateLabel}</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <Lightbox
        items={items}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={(i) => setActiveIndex(i)}
      />
    </>
  );
}
