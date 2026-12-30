import {
  BotanicalLeaf,
  LeafBranchDoodle,
  FlowerDoodle,
  CloudDoodle,
  PaperPlaneDoodle,
} from "./OrganicShapes";

export type BackdropVariant =
  | "hero"
  | "program"
  | "activities"
  | "facilities"
  | "about"
  | "ppdb"
  | "gallery";

function SunshineMotif({ className = "w-20 h-20" }: { className?: string }) {
  return (
    <svg viewBox="0 0 88 88" fill="none" aria-hidden="true" className={className}>
      <circle cx="44" cy="44" r="18" fill="#F9C846" fillOpacity="0.45" />
      <circle cx="44" cy="44" r="12" fill="#F9C846" fillOpacity="0.85" />
      <path
        d="M44 8V18M44 70V80M8 44H18M70 44H80M18.5 18.5L25.5 25.5M62.5 62.5L69.5 69.5M69.5 18.5L62.5 25.5M25.5 62.5L18.5 69.5"
        stroke="#F9C846"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeOpacity="0.78"
      />
    </svg>
  );
}

function BlocksLineMotif({ className = "w-16 h-16" }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 72" fill="none" aria-hidden="true" className={className}>
      <rect x="10" y="34" width="22" height="22" rx="5" fill="#F2A18B" fillOpacity="0.32" stroke="#075B3D" strokeOpacity="0.28" strokeWidth="1.8" />
      <rect x="36" y="34" width="22" height="22" rx="5" fill="#B8D8A0" fillOpacity="0.45" stroke="#075B3D" strokeOpacity="0.28" strokeWidth="1.8" />
      <rect x="23" y="10" width="22" height="22" rx="5" fill="#F9C846" fillOpacity="0.42" stroke="#075B3D" strokeOpacity="0.28" strokeWidth="1.8" />
      <text x="34" y="25" textAnchor="middle" fill="#075B3D" fillOpacity="0.45" fontSize="11" fontWeight="800" fontFamily="sans-serif">A</text>
      <text x="21" y="49" textAnchor="middle" fill="#075B3D" fillOpacity="0.45" fontSize="11" fontWeight="800" fontFamily="sans-serif">B</text>
      <text x="47" y="49" textAnchor="middle" fill="#075B3D" fillOpacity="0.45" fontSize="11" fontWeight="800" fontFamily="sans-serif">C</text>
    </svg>
  );
}

function OpenBookMotif({ className = "w-16 h-14" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 60" fill="none" aria-hidden="true" className={className}>
      <path
        d="M10 16C20 12 31 13 40 20C49 13 60 12 70 16V48C60 44 49 45 40 50C31 45 20 44 10 48V16Z"
        fill="#DDF0B2"
        fillOpacity="0.55"
        stroke="#075B3D"
        strokeOpacity="0.3"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M40 20V50" stroke="#075B3D" strokeOpacity="0.3" strokeWidth="2" strokeLinecap="round" />
      <path d="M18 26H32M18 34H30M48 26H62M50 34H62" stroke="#075B3D" strokeOpacity="0.24" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function CrayonMotif({ className = "w-16 h-16" }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 72" fill="none" aria-hidden="true" className={className}>
      <g transform="rotate(-32 36 36)">
        <rect x="28" y="20" width="16" height="36" rx="4" fill="#F2A18B" fillOpacity="0.42" stroke="#075B3D" strokeOpacity="0.3" strokeWidth="1.8" />
        <path d="M28 20L36 8L44 20H28Z" fill="#F9C846" fillOpacity="0.55" stroke="#075B3D" strokeOpacity="0.3" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M28 29H44M28 46H44" stroke="#075B3D" strokeOpacity="0.25" strokeWidth="1.8" />
      </g>
    </svg>
  );
}

function ConfettiCluster({ className = "w-28 h-24" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 100" fill="none" aria-hidden="true" className={className}>
      <circle cx="20" cy="24" r="6" fill="#F9C846" fillOpacity="0.65" />
      <circle cx="52" cy="14" r="4" fill="#F2A18B" fillOpacity="0.65" />
      <circle cx="84" cy="30" r="7" fill="#B8D8A0" fillOpacity="0.7" />
      <circle cx="34" cy="64" r="4.5" fill="#DDF0B2" fillOpacity="0.9" />
      <circle cx="102" cy="66" r="5" fill="#F9C846" fillOpacity="0.55" />
      <rect x="64" y="54" width="10" height="10" rx="3" transform="rotate(24 64 54)" fill="#F2A18B" fillOpacity="0.45" />
      <path d="M18 82C30 74 40 84 52 76" stroke="#B8D8A0" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function OrganicBlobShape({
  fill,
  opacity = 0.35,
  className = "w-72 h-72",
}: {
  fill: string;
  opacity?: number;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 320 320" fill="none" aria-hidden="true" className={className}>
      <path
        d="M258.5 76.2C289.4 114.6 303.2 172.1 282.3 218.7C261.4 265.4 205.8 301.2 148.2 303.6C90.6 306.1 31.1 275.2 13.8 225.4C-3.5 175.6 21.5 106.9 66.8 62.3C112.1 17.7 177.8 -2.8 223.9 21.8C240.3 30.6 247.7 62.7 258.5 76.2Z"
        fill={fill}
        fillOpacity={opacity}
      />
    </svg>
  );
}

function DottedArc({ className = "w-44 h-24" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 100" fill="none" aria-hidden="true" className={className}>
      <path
        d="M10 82C56 18 134 12 190 66"
        stroke="#075B3D"
        strokeOpacity="0.18"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeDasharray="5 8"
      />
    </svg>
  );
}

/**
 * Reusable art-directed background decoration layer.
 * Gives every section a distinct, warm, playful botanical atmosphere
 * while keeping text contrast crisp and uncluttered.
 */
export function SectionBackdrop({ variant }: { variant: BackdropVariant }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden"
    >
      {/* Fine tactile paper grain across every section */}
      <div className="absolute inset-0 bg-paper-grain" />

      {variant === "hero" && (
        <>
          <OrganicBlobShape
            fill="#DDF0B2"
            opacity={0.55}
            className="absolute -top-24 -left-24 w-80 h-80 animate-ambient-breathe"
          />
          <OrganicBlobShape
            fill="#F9C846"
            opacity={0.18}
            className="absolute top-12 right-[18%] w-64 h-64 animate-ambient-breathe"
          />
          <SunshineMotif className="hidden sm:block absolute top-6 left-[34%] w-16 h-16 animate-slow-sway" />
          <ConfettiCluster className="hidden md:block absolute top-20 left-6 w-24 h-20 opacity-80" />
          <BotanicalLeaf className="hidden lg:block absolute top-8 -right-6 w-28 h-28 text-sage/40 animate-slow-sway" />
        </>
      )}

      {variant === "program" && (
        <>
          <OrganicBlobShape
            fill="#DDF0B2"
            opacity={0.5}
            className="absolute -top-28 -right-20 w-96 h-96 animate-ambient-breathe"
          />
          <OrganicBlobShape
            fill="#F9C846"
            opacity={0.15}
            className="absolute -bottom-24 -left-20 w-80 h-80"
          />
          <BlocksLineMotif className="hidden md:block absolute top-10 left-8 w-16 h-16 animate-slow-sway" />
          <OpenBookMotif className="hidden lg:block absolute bottom-12 right-10 w-18 h-14 animate-slow-sway" />
          <LeafBranchDoodle className="hidden md:block absolute top-10 right-8 w-28 h-28 text-sage/65 animate-slow-sway" />
          <ConfettiCluster className="hidden md:block absolute bottom-16 left-10 w-24 h-20" />
          <DottedArc className="hidden lg:block absolute top-12 left-[22%] w-44 h-20" />
        </>
      )}

      {variant === "activities" && (
        <>
          <OrganicBlobShape
            fill="#DDF0B2"
            opacity={0.55}
            className="absolute -top-20 -left-24 w-88 h-88"
          />
          <OrganicBlobShape
            fill="#F9C846"
            opacity={0.2}
            className="absolute top-12 -right-24 w-80 h-80 animate-ambient-breathe"
          />
          <OrganicBlobShape
            fill="#F2A18B"
            opacity={0.14}
            className="absolute -bottom-24 left-[28%] w-72 h-72"
          />
          <CrayonMotif className="hidden md:block absolute top-12 right-10 w-16 h-16 animate-slow-sway" />
          <FlowerDoodle className="hidden md:block absolute bottom-10 left-8 w-14 h-14 text-coral/80 animate-slow-sway" />
          <PaperPlaneDoodle className="hidden lg:block absolute top-10 left-[14%] w-28 h-18 text-forest/28 animate-cloud-drift" />
          <ConfettiCluster className="hidden sm:block absolute bottom-14 right-8 w-28 h-22" />
        </>
      )}

      {variant === "facilities" && (
        <>
          <OrganicBlobShape
            fill="#B8D8A0"
            opacity={0.32}
            className="absolute -top-24 -right-20 w-88 h-88"
          />
          <OrganicBlobShape
            fill="#DDF0B2"
            opacity={0.48}
            className="absolute -bottom-24 -left-16 w-80 h-80"
          />
          <BotanicalLeaf className="hidden md:block absolute top-10 -left-5 w-28 h-28 text-sage/45 animate-slow-sway" />
          <LeafBranchDoodle className="hidden md:block absolute bottom-10 right-6 w-32 h-32 text-sage/60 animate-slow-sway" />
          <FlowerDoodle className="hidden lg:block absolute top-16 right-[16%] w-12 h-12 text-sunshine/85" />
          <DottedArc className="hidden lg:block absolute bottom-16 left-[18%] w-44 h-20" />
        </>
      )}

      {variant === "about" && (
        <>
          <OrganicBlobShape
            fill="#B8D8A0"
            opacity={0.36}
            className="absolute -top-28 -left-24 w-96 h-96"
          />
          <OrganicBlobShape
            fill="#DDF0B2"
            opacity={0.55}
            className="absolute -bottom-24 -right-20 w-96 h-96 animate-ambient-breathe"
          />
          <OpenBookMotif className="hidden md:block absolute top-12 right-12 w-18 h-14 animate-slow-sway" />
          <LeafBranchDoodle className="hidden md:block absolute bottom-12 left-8 w-32 h-32 text-forest/22 animate-slow-sway" />
          <SunshineMotif className="hidden lg:block absolute top-14 left-[20%] w-14 h-14 opacity-80" />
          <ConfettiCluster className="hidden md:block absolute bottom-10 right-[22%] w-24 h-20" />
        </>
      )}

      {variant === "ppdb" && (
        <>
          <OrganicBlobShape
            fill="#F9C846"
            opacity={0.22}
            className="absolute -top-24 -left-20 w-88 h-88 animate-ambient-breathe"
          />
          <OrganicBlobShape
            fill="#DDF0B2"
            opacity={0.58}
            className="absolute top-1/3 -right-24 w-88 h-88"
          />
          <OrganicBlobShape
            fill="#F2A18B"
            opacity={0.16}
            className="absolute -bottom-24 left-[18%] w-72 h-72"
          />
          <SunshineMotif className="hidden md:block absolute top-8 right-12 w-18 h-18 animate-slow-sway" />
          <PaperPlaneDoodle className="hidden lg:block absolute bottom-12 right-12 w-32 h-20 text-forest/28 animate-cloud-drift-reverse" />
          <ConfettiCluster className="hidden md:block absolute top-24 left-8 w-24 h-20" />
          <FlowerDoodle className="hidden lg:block absolute bottom-16 left-10 w-12 h-12 text-coral/80 animate-slow-sway" />
        </>
      )}

      {variant === "gallery" && (
        <>
          <OrganicBlobShape
            fill="#DDF0B2"
            opacity={0.5}
            className="absolute -top-20 -right-24 w-88 h-88"
          />
          <OrganicBlobShape
            fill="#F2A18B"
            opacity={0.14}
            className="absolute -bottom-24 -left-20 w-80 h-80"
          />
          <CloudDoodle className="hidden md:block absolute top-10 right-[18%] w-32 h-14 text-white/85 animate-cloud-drift" />
          <LeafBranchDoodle className="hidden lg:block absolute bottom-8 left-6 w-28 h-28 text-sage/60 animate-slow-sway" />
          <FlowerDoodle className="hidden md:block absolute top-16 left-10 w-12 h-12 text-sunshine/85 animate-slow-sway" />
          <ConfettiCluster className="hidden lg:block absolute bottom-12 right-10 w-24 h-20" />
        </>
      )}
    </div>
  );
}
