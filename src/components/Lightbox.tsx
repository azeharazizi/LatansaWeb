"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Calendar, ExternalLink, Play } from "lucide-react";
import { InstagramIcon } from "./SocialIcons";
import { ActivityItem } from "@/data/activities";

interface LightboxProps {
  items: ActivityItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function Lightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  const prefersReduced = useReducedMotion();
  const touchStartX = useRef<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();
    return () => {
      previousFocusRef.current?.focus();
    };
  }, [isOpen]);

  const handlePrev = () => {
    if (activeIndex === null) return;
    onChangeIndex((activeIndex - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    if (activeIndex === null) return;
    onChangeIndex((activeIndex + 1) % items.length);
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") {
        onChangeIndex((activeIndex! - 1 + items.length) % items.length);
      }
      if (e.key === "ArrowRight") {
        onChangeIndex((activeIndex! + 1) % items.length);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {isOpen && activeItem && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0 : 0.22 }}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-deep/85 backdrop-blur-md p-3 sm:p-6"
          onClick={onClose}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
            const diff = touchStartX.current - endX;
            if (Math.abs(diff) > 45) {
              if (diff > 0) handleNext();
              else handlePrev();
            }
            touchStartX.current = null;
          }}
        >
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup galeri"
            className="fixed top-4 right-4 sm:top-6 sm:right-6 z-50 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors backdrop-blur-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Modal Container */}
          <motion.div
            key={activeItem.id}
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-[28px] bg-cream overflow-hidden shadow-2xl border border-white/20 grid grid-cols-1 md:grid-cols-12 max-h-[90vh]"
          >
            {/* Media side (Embedded Google Drive Video or High-Res Photo) */}
            <div className="relative md:col-span-6 bg-deep/95 min-h-[280px] sm:min-h-[360px] md:min-h-[480px] flex items-center justify-center">
              {activeItem.videoEmbedUrl ? (
                <iframe
                  src={activeItem.videoEmbedUrl}
                  title={`Video ${activeItem.title}`}
                  allow="autoplay; fullscreen"
                  allowFullScreen
                  className="h-full w-full min-h-[280px] sm:min-h-[360px] md:min-h-[480px] border-0"
                />
              ) : (
                <Image
                  src={activeItem.image}
                  alt={activeItem.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-contain p-2 sm:p-4"
                />
              )}

              {/* Prev / Next inside image frame */}
              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Kegiatan sebelumnya"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-deep shadow-md hover:bg-lime transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Kegiatan berikutnya"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-deep shadow-md hover:bg-lime transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {/* Caption & Details side */}
            <div className="md:col-span-6 p-5 sm:p-7 flex flex-col justify-between overflow-y-auto max-h-[45vh] md:max-h-[85vh]">
              <div className="space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full bg-lime px-3 py-1 text-xs font-bold text-forest">
                    {activeItem.category}
                  </span>
                  <span className="text-xs font-medium text-charcoal/60">
                    {activeIndex! + 1} / {items.length}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold text-deep leading-snug">
                  {activeItem.title}
                </h3>

                <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-emerald">
                  <Calendar className="h-4 w-4" />
                  <span>{activeItem.dateLabel}</span>
                </div>

                <p className="text-sm sm:text-[15px] text-charcoal/85 leading-relaxed">
                  {activeItem.fullCaption}
                </p>

                {activeItem.highlights && activeItem.highlights.length > 0 && (
                  <div className="pt-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-forest mb-2">
                      Nilai Pembelajaran:
                    </p>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-charcoal/85">
                      {activeItem.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="pt-5 mt-5 border-t border-border-soft flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {activeItem.videoUrl ? (
                    <a
                      href={activeItem.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-forest px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-deep transition-colors"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      <span>Buka Video Layar Penuh</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <a
                      href={activeItem.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-emerald px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-forest transition-colors"
                    >
                      <InstagramIcon className="h-4 w-4" />
                      <span>Lihat Reel di @latansaschool</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
                <span className="text-[11px] text-charcoal/55 hidden sm:inline">
                  Tekan ESC atau geser untuk navigasi
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
