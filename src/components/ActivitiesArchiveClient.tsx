"use client";

import { useState } from "react";
import Image from "next/image";
import { ExternalLink, Maximize2, Play } from "lucide-react";
import { InstagramIcon } from "./SocialIcons";
import {
  ACTIVITIES,
  ACTIVITY_CATEGORIES,
  ActivityCategory,
} from "@/data/activities";
import { SCHOOL_INFO } from "@/data/school";
import { Lightbox } from "./Lightbox";

const SHORT_CATEGORY_LABELS: Record<"Semua" | ActivityCategory, string> = {
  Semua: "Semua Momen",
  "Islamic Activities": "Islami",
  "Thematic Learning": "Tematik",
  "Outing Class & Life Skills": "Outing & Life Skills",
  "Creativity & Talent": "Kreativitas",
  "Parent Involvement": "Orang Tua",
  "School Events": "Acara Sekolah",
};

export function ActivitiesArchiveClient() {
  const [selectedCategory, setSelectedCategory] = useState<
    "Semua" | ActivityCategory
  >("Semua");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredActivities =
    selectedCategory === "Semua"
      ? ACTIVITIES
      : ACTIVITIES.filter((item) => item.category === selectedCategory);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border-soft pb-3">
        <div
          role="tablist"
          aria-label="Filter kategori kegiatan"
          className="no-scrollbar flex items-center gap-5 sm:gap-7 overflow-x-auto pb-1 -mb-1"
        >
          {ACTIVITY_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                }}
                className={`relative shrink-0 pb-2.5 text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? "text-forest"
                    : "text-charcoal/60 hover:text-deep"
                }`}
              >
                <span>{SHORT_CATEGORY_LABELS[category]}</span>
                {active && (
                  <span className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-forest" />
                )}
              </button>
            );
          })}
        </div>

        <a
          href={SCHOOL_INFO.contact.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-forest hover:text-emerald transition-colors shrink-0"
        >
          <InstagramIcon className="h-4 w-4" />
          <span>@latansaschool</span>
          <ExternalLink className="h-3.5 w-3.5 opacity-70" />
        </a>
      </div>

      {/* Photo-first activity gallery */}
      {filteredActivities.length === 0 ? (
        <div className="rounded-[24px] bg-white border border-border-soft p-8 text-center space-y-3">
          <p className="text-base font-bold text-deep">
            Belum ada dokumentasi pada kategori ini.
          </p>
          <p className="text-sm text-charcoal/80">
            Pilih kategori lain atau tampilkan semua dokumentasi kegiatan Latansa.
          </p>
          <button
            type="button"
            onClick={() => setSelectedCategory("Semua")}
            className="inline-flex items-center justify-center rounded-full bg-forest hover:bg-deep px-5 py-2.5 text-sm font-bold text-white transition-colors"
          >
            Tampilkan Semua Kegiatan
          </button>
        </div>
      ) : (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5">
        {filteredActivities.map((activity, idx) => {
          const isFeaturedLead = idx === 0 && filteredActivities.length >= 3;
          const isWideAccent =
            !isFeaturedLead && idx % 5 === 3 && filteredActivities.length > 4;

          const spanClass = isFeaturedLead
            ? "sm:col-span-2 lg:col-span-8 aspect-[16/10] sm:aspect-[16/9]"
            : isWideAccent
            ? "sm:col-span-2 lg:col-span-8 aspect-[16/10]"
            : "lg:col-span-4 aspect-[4/3.6]";

          return (
            <button
              key={activity.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`Lihat dokumentasi ${activity.title}`}
              className={`group relative overflow-hidden rounded-[22px] sm:rounded-[26px] bg-mint-tint text-left shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest cursor-pointer ${spanClass}`}
            >
              <Image
                src={activity.image}
                alt={activity.imageAlt}
                fill
                loading={idx < 4 ? "eager" : "lazy"}
                sizes={
                  isFeaturedLead || isWideAccent
                    ? "(max-width: 1024px) 100vw, 66vw"
                    : "(max-width: 768px) 100vw, 33vw"
                }
                className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />

              {/* Clean Bottom Editorial Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-deep/88 via-deep/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-300" />

              {activity.videoEmbedUrl && (
                <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-forest/90 backdrop-blur-xs px-3 py-1.5 text-xs font-bold text-white shadow-sm">
                  <Play className="h-3.5 w-3.5 fill-sunshine text-sunshine" aria-hidden="true" />
                  <span>Video</span>
                </div>
              )}

              {/* Subtle Hover Expand Indicator */}
              <div className="absolute top-3.5 right-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-deep opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 shadow-xs">
                <Maximize2 className="h-4 w-4" />
              </div>

              {/* Clean Typography Directly Over Photo */}
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-lime/95 mb-1">
                  {SHORT_CATEGORY_LABELS[activity.category]} &middot;{" "}
                  {activity.dateLabel}
                </p>
                <h3
                  className={`font-extrabold leading-snug ${
                    isFeaturedLead
                      ? "text-xl sm:text-2xl lg:text-[26px] max-w-xl"
                      : "text-base sm:text-lg line-clamp-2"
                  }`}
                >
                  {activity.title}
                </h3>
                {isFeaturedLead && (
                  <p className="hidden sm:block mt-2 text-sm text-white/85 line-clamp-2 max-w-xl">
                    {activity.shortDescription}
                  </p>
                )}
              </div>
            </button>
          );
        })}
      </div>
      )}

      <Lightbox
        items={filteredActivities}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(i) => setLightboxIndex(i)}
      />
    </div>
  );
}
