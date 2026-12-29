"use client";

import { InteractiveCard } from "./InteractiveCard";

interface FeatureCardProps {
  title: string;
  description: string;
  iconName:
    | "crescent-book"
    | "sprout-hand"
    | "palette-star"
    | "family-heart";
  index: number;
}

function FriendlyIllustrationIcon({
  name,
}: {
  name: FeatureCardProps["iconName"];
}) {
  switch (name) {
    case "crescent-book":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="h-9 w-9" aria-hidden="true">
          <path
            d="M31 11A10 10 0 1 0 38 24A8 8 0 1 1 31 11Z"
            fill="#EAF3D0"
            stroke="#075C36"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M10 34C15 31 20 31.5 24 34.5C28 31.5 33 31 38 34V41C33 38.5 28 39 24 41.5C20 39 15 38.5 10 41V34Z"
            fill="#FFFFFF"
            stroke="#075C36"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M24 34.5V41.5" stroke="#137A48" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "sprout-hand":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="h-9 w-9" aria-hidden="true">
          <path
            d="M24 32V17"
            stroke="#075C36"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M24 20C17 20 12 15 12 9C19 9 24 14 24 20Z"
            fill="#EAF3D0"
            stroke="#075C36"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M24 24C31 24 36 19 36 13C29 13 24 18 24 24Z"
            fill="#A8C98A"
            stroke="#075C36"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M11 35C16 32.5 20 33 24 35C28 33 32 32.5 37 35C35 39 30 41 24 41C18 41 13 39 11 35Z"
            fill="#FFFFFF"
            stroke="#075C36"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "palette-star":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="h-9 w-9" aria-hidden="true">
          <path
            d="M24 8C14.6 8 7 15.2 7 24C7 32.8 14.6 40 24 40C27.5 40 29.8 37.8 29.5 35.1C29.3 33.4 30.6 32 32.3 32H34.5C38.4 32 41 29.1 41 25C41 15.6 33.4 8 24 8Z"
            fill="#EAF3D0"
            stroke="#075C36"
            strokeWidth="2.2"
          />
          <circle cx="17" cy="20" r="2.4" fill="#137A48" />
          <circle cx="24" cy="15.5" r="2.4" fill="#075C36" />
          <circle cx="31.5" cy="20" r="2.4" fill="#78B83F" />
          <circle cx="16.5" cy="28" r="2.4" fill="#FFFFFF" stroke="#075C36" strokeWidth="1.8" />
        </svg>
      );
    case "family-heart":
      return (
        <svg viewBox="0 0 48 48" fill="none" className="h-9 w-9" aria-hidden="true">
          <path
            d="M24 39C24 39 9 30.2 9 19.5C9 14.5 13 11 17.5 11C20.5 11 22.8 12.6 24 14.8C25.2 12.6 27.5 11 30.5 11C35 11 39 14.5 39 19.5C39 30.2 24 39 24 39Z"
            fill="#EAF3D0"
            stroke="#075C36"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="20" cy="21" r="2.2" fill="#075C36" />
          <circle cx="28" cy="21" r="2.2" fill="#075C36" />
          <path
            d="M17 27.5C18.8 25 21.2 25 22.5 26.8M25.5 26.8C26.8 25 29.2 25 31 27.5"
            stroke="#137A48"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

export function FeatureCard({
  title,
  description,
  iconName,
  index,
}: FeatureCardProps) {
  const accentBg =
    index % 2 === 0 ? "bg-white" : "bg-mint-tint/70";

  return (
    <InteractiveCard className="h-full rounded-[26px]" tiltMax={3}>
      <div
        className={`group rounded-[26px] ${accentBg} border border-border-soft hover:border-sage p-6 sm:p-7 shadow-card transition-all duration-300 hover:shadow-card-hover h-full flex flex-col justify-between`}
      >
        <div>
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-lime/75 border border-sage/50 mb-5 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
            <FriendlyIllustrationIcon name={iconName} />
          </div>
          <h3 className="text-lg sm:text-xl font-extrabold text-deep leading-snug">
            {title}
          </h3>
          <p className="mt-2.5 text-sm sm:text-[15px] text-charcoal/80 leading-relaxed">
            {description}
          </p>
        </div>
        <div className="mt-5 h-1 w-10 rounded-full bg-sage/60 transition-all duration-300 group-hover:w-16 group-hover:bg-emerald" />
      </div>
    </InteractiveCard>
  );
}
