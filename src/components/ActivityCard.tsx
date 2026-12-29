"use client";

import Image from "next/image";
import { Calendar, Maximize2 } from "lucide-react";
import { ActivityItem } from "@/data/activities";

interface ActivityCardProps {
  activity: ActivityItem;
  onSelect?: (activity: ActivityItem) => void;
  variant?: "featured" | "standard" | "tall";
  className?: string;
}

export function ActivityCard({
  activity,
  onSelect,
  variant = "standard",
  className = "",
}: ActivityCardProps) {
  const aspectClasses = {
    featured: "aspect-[16/11] sm:aspect-[16/10]",
    tall: "aspect-[4/5]",
    standard: "aspect-[4/3]",
  }[variant];

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-[26px] bg-white border border-border-soft shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover ${className}`}
    >
      <button
        type="button"
        onClick={() => onSelect?.(activity)}
        aria-label={`Lihat dokumentasi ${activity.title}`}
        className="text-left flex-1 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald"
      >
        <div className={`relative w-full overflow-hidden bg-mint-tint ${aspectClasses}`}>
          <Image
            src={activity.image}
            alt={activity.imageAlt}
            fill
            loading="lazy"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />

          {/* Overlay pill + zoom cue */}
          <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
            <span className="inline-flex items-center rounded-full bg-white/95 backdrop-blur-xs px-3 py-1 text-[11px] sm:text-xs font-bold text-forest shadow-xs">
              {activity.category}
            </span>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-deep/65 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              <Maximize2 className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>

        <div className="flex-1 flex flex-col justify-between p-5 sm:p-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald mb-2">
              <Calendar className="h-3.5 w-3.5 shrink-0" />
              <span>{activity.dateLabel}</span>
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold text-deep leading-snug group-hover:text-emerald transition-colors">
              {activity.title}
            </h3>
            <p className="mt-2 text-sm text-charcoal/80 leading-relaxed line-clamp-3">
              {activity.shortDescription}
            </p>
          </div>
        </div>
      </button>
    </article>
  );
}
