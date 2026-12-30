"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, Play } from "lucide-react";
import { ScrollReveal } from "./MotionPrimitives";
import { SectionBackdrop } from "./SectionBackdrop";

interface FeaturedVideoItem {
  id: string;
  youtubeId: string;
  tabLabel: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  poster: string;
  posterAlt: string;
}

const FEATURED_VIDEOS: FeaturedVideoItem[] = [
  {
    id: "field-trip",
    youtubeId: "vtIoTlyJUL0",
    tabLabel: "Field Trip Tahunan",
    eyebrow: "Cerita dalam Video",
    title: "Kegiatan Tahunan Field Trip PG-TK & Daycare Latansa",
    subtitle: "Kuntum Farmfield • Kanal Resmi @pg-tkdaycarelatansa",
    description:
      "Saksikan keseruan siswa, guru, serta Ayah dan Bunda belajar langsung di alam terbuka dalam agenda tahunan Field Trip Latansa Islamic School.",
    poster: "/images/activities/yt-field-trip-tahunan.jpg",
    posterAlt:
      "Foto bersama keluarga besar PG-TK dan Daycare Latansa Islamic School di Kuntum Farmfield",
  },
  {
    id: "ayah-bunda",
    youtubeId: "vTnZFyB79Xg",
    tabLabel: "Bersama Ayah & Bunda",
    eyebrow: "Kebersamaan Keluarga",
    title: "Keseruan Bersama Ayah & Bunda Latansa Islamic School",
    subtitle: "Family Moment • Kanal Resmi @pg-tkdaycarelatansa",
    description:
      "Kehangatan kolaborasi antara keluarga dan sekolah dalam menemani langkah tumbuh kembang putra-putri di PG-TK & Daycare Latansa.",
    poster: "/images/activities/yt-keseruan-ayah-bunda.jpg",
    posterAlt:
      "Ayah, Bunda, dan siswa PG-TK serta Daycare Latansa melambaikan tangan ceria bersama",
  },
  {
    id: "tarian-assalamualaikum",
    youtubeId: "n11nPoWXgjg",
    tabLabel: "Pentas Seni",
    eyebrow: "Kreativitas & Kepercayaan Diri",
    title: "Penampilan Tarian Assalamu'alaikum di Graduation Party",
    subtitle: "Pentas Seni • Kanal Resmi @pg-tkdaycarelatansa",
    description:
      "Keberanian dan kekompakan siswi TK Latansa tampil percaya diri membawakan tarian Islami di hadapan orang tua dan tamu undangan.",
    poster: "/images/activities/yt-tarian-assalamualaikum.jpg",
    posterAlt:
      "Siswi TK Latansa menampilkan Tarian Assalamu'alaikum di panggung Graduation Party",
  },
];

export function FeaturedVideoSection() {
  const [activeId, setActiveId] = useState<string>(FEATURED_VIDEOS[0].id);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const current =
    FEATURED_VIDEOS.find((v) => v.id === activeId) ?? FEATURED_VIDEOS[0];
  const watchUrl = `https://www.youtube.com/watch?v=${current.youtubeId}`;
  const embedUrl = `https://www.youtube.com/embed/${current.youtubeId}?autoplay=1&rel=0`;

  const handleSelectVideo = (id: string) => {
    setActiveId(id);
    setIsPlaying(false);
  };

  return (
    <section className="relative py-16 sm:py-22 bg-sage-wash overflow-hidden">
      <SectionBackdrop variant="facilities" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        {/* Editorial Split Header */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-xl">
              <p className="inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-emerald">
                <span aria-hidden="true" className="h-[2px] w-6 rounded-full bg-leaf" />
                <span>Dari Keluarga Latansa</span>
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-deep tracking-tight leading-tight">
                Suasana Belajar &amp; Kebersamaan,{" "}
                <span className="text-forest">Langsung dari Video.</span>
              </h2>
            </div>

            <p className="text-sm sm:text-[15px] text-charcoal/80 max-w-xs leading-relaxed">
              Tonton dokumentasi kegiatan nyata anak-anak dan orang tua dari kanal
              YouTube resmi Latansa Islamic School.
            </p>
          </div>
        </ScrollReveal>

        {/* Centered Featured Video Showcase Card */}
        <ScrollReveal delay={0.08}>
          <div className="rounded-[26px] sm:rounded-[32px] bg-white border border-border-soft p-3.5 sm:p-6 shadow-card space-y-5">
            {/* Quick Switcher for Top 3 Widescreen Videos */}
            <div
              role="tablist"
              aria-label="Pilih video unggulan Latansa"
              className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1"
            >
              {FEATURED_VIDEOS.map((item) => {
                const active = item.id === current.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelectVideo(item.id)}
                    className={`shrink-0 min-h-11 rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
                      active
                        ? "bg-forest text-white shadow-xs"
                        : "bg-cream text-deep hover:bg-lime/70 border border-border-soft"
                    }`}
                  >
                    {item.tabLabel}
                  </button>
                );
              })}
            </div>

            {/* 16:9 Instant Poster Facade -> Click-to-Play YouTube Embed */}
            <div className="relative aspect-video w-full overflow-hidden rounded-[18px] sm:rounded-[22px] bg-deep">
              {isPlaying ? (
                <iframe
                  key={current.youtubeId}
                  src={embedUrl}
                  title={current.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full border-0"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setIsPlaying(true)}
                  aria-label={`Putar video ${current.title}`}
                  className="group relative block h-full w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sunshine"
                >
                  <Image
                    src={current.poster}
                    alt={current.posterAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 920px"
                    className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />

                  {/* Top & Bottom Soft Vignette */}
                  <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/15 to-black/50 transition-opacity duration-300 group-hover:from-black/50 group-hover:to-black/40" />

                  {/* Top Title Bar (Familiar Video Header) */}
                  <div className="absolute inset-x-0 top-0 p-3.5 sm:p-5 flex items-center gap-3">
                    <div className="relative h-9 w-9 sm:h-10 sm:w-10 shrink-0 rounded-full bg-white p-1 shadow-sm">
                      <Image
                        src="/images/brand/logo.png"
                        alt=""
                        fill
                        sizes="40px"
                        className="object-contain p-1"
                      />
                    </div>
                    <div className="min-w-0 text-white">
                      <p className="truncate text-xs sm:text-base font-extrabold drop-shadow-xs">
                        {current.title}
                      </p>
                      <p className="truncate text-[11px] sm:text-xs text-white/85">
                        Latansaschool Official YouTube
                      </p>
                    </div>
                  </div>

                  {/* Centered Iconic Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="inline-flex h-14 w-20 sm:h-16 sm:w-24 items-center justify-center rounded-2xl bg-[#FF0000]/92 text-white shadow-2xl transition-transform duration-200 group-hover:scale-110 group-active:scale-95">
                      <Play className="h-7 w-7 sm:h-8 sm:w-8 fill-white ml-1" aria-hidden="true" />
                    </span>
                  </div>

                  {/* Bottom-Right Watch on YouTube Badge */}
                  <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 rounded-lg bg-black/75 px-3 py-1.5 text-[11px] sm:text-xs font-bold text-white backdrop-blur-xs">
                    Tonton di YouTube
                  </div>
                </button>
              )}
            </div>

            {/* Direct Link Below Player + Clean Editorial Caption */}
            <div className="px-1 sm:px-2 space-y-4">
              <div>
                <a
                  href={watchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-forest hover:text-emerald underline underline-offset-4 transition-colors"
                >
                  <span>Buka video di tab baru</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="pt-2 border-t border-border-soft space-y-1.5">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-emerald">
                  {current.eyebrow}
                </p>
                <h3 className="text-lg sm:text-2xl font-extrabold text-deep leading-snug">
                  {current.title}
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-forest/80">
                  {current.subtitle}
                </p>
                <p className="text-sm text-charcoal/85 leading-relaxed pt-1">
                  {current.description}
                </p>
              </div>

              <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                <a
                  href="https://www.youtube.com/@pg-tkdaycarelatansa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-forest hover:text-emerald transition-colors"
                >
                  <span>Lihat kanal YouTube resmi</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <Link
                  href="/kegiatan"
                  className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-deep hover:text-forest transition-colors"
                >
                  <span>Lihat Semua Video &amp; Kegiatan</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
