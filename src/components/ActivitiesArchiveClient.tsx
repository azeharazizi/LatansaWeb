"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Camera,
  ExternalLink,
  Film,
  Maximize2,
  Play,
} from "lucide-react";
import {
  ACTIVITIES,
  ACTIVITY_CATEGORIES,
  ActivityCategory,
  ActivityItem,
} from "@/data/activities";
import { SCHOOL_INFO } from "@/data/school";
import { InstagramIcon } from "./SocialIcons";
import { Lightbox } from "./Lightbox";

const SHORT_CATEGORY_LABELS: Record<"Semua" | ActivityCategory, string> = {
  Semua: "Semua",
  "Thematic Learning": "Tematik",
  "Outing Class & Life Skills": "Outing & Life Skill",
  "Islamic Activities": "Islami",
  "Creativity & Talent": "Kreativitas",
  "Parent Involvement": "Orang Tua",
  "School Events": "Acara Sekolah",
};

type MediaTab = "video" | "foto";

function LargeVideoShowcaseCard({
  item,
  featured = false,
}: {
  item: ActivityItem;
  featured?: boolean;
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const isYouTube = item.videoEmbedUrl?.includes("youtube.com");
  const playEmbedUrl =
    isYouTube && item.videoEmbedUrl
      ? `${item.videoEmbedUrl}${item.videoEmbedUrl.includes("?") ? "&" : "?"}autoplay=1`
      : item.videoEmbedUrl;

  return (
    <article
      className={`rounded-[24px] sm:rounded-[28px] bg-white border border-border-soft p-3.5 sm:p-5 shadow-card flex flex-col justify-between gap-4 ${
        featured ? "lg:col-span-2" : ""
      }`}
    >
      {/* Large 16:9 Click-to-Play Video Stage */}
      <div className="relative aspect-video w-full overflow-hidden rounded-[18px] sm:rounded-[20px] bg-deep">
        {isPlaying && playEmbedUrl ? (
          <iframe
            src={playEmbedUrl}
            title={item.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setIsPlaying(true)}
            aria-label={`Putar video ${item.title}`}
            className="group relative block h-full w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sunshine"
          >
            <Image
              src={item.image}
              alt={item.imageAlt}
              fill
              sizes={
                featured
                  ? "(max-width: 1024px) 100vw, 1100px"
                  : "(max-width: 768px) 100vw, 560px"
              }
              className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />

            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/15 to-black/50 transition-opacity duration-300 group-hover:from-black/45 group-hover:to-black/35" />

            {/* Top Video Title Header */}
            <div className="absolute inset-x-0 top-0 p-3.5 sm:p-4 flex items-center gap-2.5">
              <div className="relative h-8 w-8 sm:h-9 sm:w-9 shrink-0 rounded-full bg-white p-1 shadow-xs">
                <Image
                  src="/images/brand/logo.png"
                  alt=""
                  fill
                  sizes="36px"
                  className="object-contain p-1"
                />
              </div>
              <div className="min-w-0 text-white">
                <p className="truncate text-xs sm:text-sm font-extrabold drop-shadow-xs">
                  {item.title}
                </p>
                <p className="truncate text-[10.5px] sm:text-xs text-white/85">
                  {isYouTube ? "YouTube Latansa" : "Dokumentasi Video Latansa"}
                </p>
              </div>
            </div>

            {/* Centered Large Play Button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span
                className={`inline-flex items-center justify-center rounded-2xl text-white shadow-2xl transition-transform duration-200 group-hover:scale-110 group-active:scale-95 ${
                  featured
                    ? "h-14 w-20 sm:h-16 sm:w-24"
                    : "h-12 w-18 sm:h-14 sm:w-20"
                } ${isYouTube ? "bg-[#FF0000]/92" : "bg-forest/95"}`}
              >
                <Play
                  className={`${
                    featured ? "h-7 w-7 sm:h-8 sm:w-8" : "h-6 w-6"
                  } fill-white ml-0.5`}
                  aria-hidden="true"
                />
              </span>
            </div>

            {/* Bottom-Right Platform Badge */}
            <span className="absolute bottom-3 right-3 rounded-lg bg-black/75 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-xs">
              {isYouTube ? "Tonton di YouTube" : "Putar Video"}
            </span>
          </button>
        )}
      </div>

      {/* Editorial Caption Below Player */}
      <div className="px-1 sm:px-2 flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
            <span className="rounded-full bg-lime px-2.5 py-0.5 text-forest">
              {SHORT_CATEGORY_LABELS[item.category]}
            </span>
            <span className="text-emerald">{item.dateLabel}</span>
          </div>
          <h3
            className={`font-extrabold text-deep leading-snug ${
              featured ? "text-lg sm:text-2xl" : "text-base sm:text-lg"
            }`}
          >
            {item.title}
          </h3>
          <p className="text-xs sm:text-sm text-charcoal/85 leading-relaxed">
            {item.shortDescription}
          </p>
        </div>

        {item.videoUrl && (
          <div className="pt-2 border-t border-border-soft">
            <a
              href={item.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-forest hover:text-emerald underline underline-offset-4 transition-colors"
            >
              <span>Buka video di tab baru</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </article>
  );
}

export function ActivitiesArchiveClient() {
  const [mediaTab, setMediaTab] = useState<MediaTab>("video");
  const [selectedCategory, setSelectedCategory] = useState<
    "Semua" | ActivityCategory
  >("Semua");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const allVideos = ACTIVITIES.filter((item) => Boolean(item.videoEmbedUrl)).sort(
    (a, b) => {
      const aRank = a.isHighlightVideo ? 0 : a.videoEmbedUrl?.includes("youtube.com") ? 1 : 2;
      const bRank = b.isHighlightVideo ? 0 : b.videoEmbedUrl?.includes("youtube.com") ? 1 : 2;
      return aRank - bRank;
    }
  );
  const allPhotos = ACTIVITIES.filter((item) => !item.videoEmbedUrl);

  const activePool = mediaTab === "video" ? allVideos : allPhotos;
  const filteredItems =
    selectedCategory === "Semua"
      ? activePool
      : activePool.filter((item) => item.category === selectedCategory);

  const handleSwitchMedia = (next: MediaTab) => {
    setMediaTab(next);
    setSelectedCategory("Semua");
    setLightboxIndex(null);
  };

  return (
    <div className="space-y-8">
      {/* Primary Switcher: Galeri Video vs Galeri Foto */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Pilih jenis galeri media"
          className="inline-flex rounded-full bg-white border border-border-soft p-1.5 shadow-xs self-start"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mediaTab === "video"}
            onClick={() => handleSwitchMedia("video")}
            className={`inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2 text-sm font-extrabold transition-all ${
              mediaTab === "video"
                ? "bg-forest text-white shadow-soft"
                : "text-deep hover:bg-lime/60"
            }`}
          >
            <Film className="h-4 w-4" aria-hidden="true" />
            <span>Galeri Video ({allVideos.length})</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={mediaTab === "foto"}
            onClick={() => handleSwitchMedia("foto")}
            className={`inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2 text-sm font-extrabold transition-all ${
              mediaTab === "foto"
                ? "bg-forest text-white shadow-soft"
                : "text-deep hover:bg-lime/60"
            }`}
          >
            <Camera className="h-4 w-4" aria-hidden="true" />
            <span>Galeri Foto ({allPhotos.length})</span>
          </button>
        </div>

        <a
          href={SCHOOL_INFO.contact.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-forest hover:text-emerald transition-colors shrink-0"
        >
          <InstagramIcon className="h-4 w-4" />
          <span>@latansaschool</span>
          <ExternalLink className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
        </a>
      </div>

      {/* Secondary Category Underline Filter Bar */}
      <div className="border-b border-border-soft pb-3">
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
                className={`relative shrink-0 min-h-11 pb-2.5 text-sm sm:text-[15px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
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
      </div>

      {/* Empty State */}
      {filteredItems.length === 0 ? (
        <div className="rounded-[24px] bg-white border border-border-soft p-8 text-center space-y-3">
          <p className="text-base font-bold text-deep">
            Belum ada {mediaTab === "video" ? "video" : "foto"} pada kategori ini.
          </p>
          <p className="text-sm text-charcoal/80">
            Pilih kategori lain atau tampilkan semua dokumentasi.
          </p>
          <button
            type="button"
            onClick={() => setSelectedCategory("Semua")}
            className="inline-flex items-center justify-center rounded-full bg-forest hover:bg-deep px-5 py-2.5 text-sm font-bold text-white transition-colors"
          >
            Tampilkan Semua
          </button>
        </div>
      ) : mediaTab === "video" ? (
        /* LARGE VIDEO SHOWCASE GRID (1 Featured Full-Width + Spacious 2-Col Grid) */
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-7">
          {filteredItems.map((video, idx) => (
            <LargeVideoShowcaseCard
              key={video.id}
              item={video}
              featured={idx === 0 && selectedCategory === "Semua"}
            />
          ))}
        </div>
      ) : (
        /* PHOTO-ONLY EDITORIAL GALLERY GRID */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5">
          {filteredItems.map((activity, idx) => {
            const isFeaturedLead = idx === 0 && filteredItems.length >= 3;
            const isWideAccent =
              !isFeaturedLead && idx % 5 === 3 && filteredItems.length > 4;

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
                className={`group relative overflow-hidden rounded-[22px] sm:rounded-[26px] bg-mint-tint text-left shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest ${spanClass}`}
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

                <div className="absolute inset-0 bg-gradient-to-t from-deep/88 via-deep/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-300" />

                <div className="absolute top-3.5 right-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-deep opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 shadow-xs">
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </div>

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

      {mediaTab === "foto" && (
        <Lightbox
          items={filteredItems}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onChangeIndex={(i) => setLightboxIndex(i)}
        />
      )}
    </div>
  );
}
