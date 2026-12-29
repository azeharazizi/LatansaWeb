"use client";

import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { InstagramIcon } from "./SocialIcons";
import {
  ACTIVITIES,
  ACTIVITY_CATEGORIES,
  ActivityCategory,
} from "@/data/activities";
import { SCHOOL_INFO } from "@/data/school";
import { ActivityCard } from "./ActivityCard";
import { Lightbox } from "./Lightbox";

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
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter kategori kegiatan"
          className="flex flex-wrap gap-2"
        >
          {ACTIVITY_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            const count =
              category === "Semua"
                ? ACTIVITIES.length
                : ACTIVITIES.filter((a) => a.category === category).length;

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
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald ${
                  active
                    ? "bg-forest text-white shadow-soft"
                    : "bg-white text-charcoal/85 border border-border-soft hover:bg-lime/70 hover:text-deep"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold ${
                    active ? "bg-lime text-deep" : "bg-mint-tint text-forest"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <a
          href={SCHOOL_INFO.contact.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-lime/80 hover:bg-lime px-4 py-2 text-xs sm:text-sm font-bold text-forest transition-colors"
        >
          <InstagramIcon className="h-4 w-4" />
          <span>Arsip @latansaschool</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* Responsive Activity Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredActivities.map((activity, idx) => (
          <ActivityCard
            key={activity.id}
            activity={activity}
            variant={idx === 0 && selectedCategory === "Semua" ? "featured" : "standard"}
            onSelect={() => setLightboxIndex(idx)}
          />
        ))}
      </div>

      {/* Lightbox */}
      <Lightbox
        items={filteredActivities}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(i) => setLightboxIndex(i)}
      />
    </div>
  );
}
