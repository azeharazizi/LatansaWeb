export function BotanicalLeaf({
  className = "w-24 h-24 text-sage/40",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M20 100C24 58 52 24 100 18C96 66 64 96 20 100Z"
        fill="currentColor"
      />
      <path
        d="M22 98C44 74 68 48 96 22"
        stroke="#075C36"
        strokeOpacity="0.25"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M44 76C42 64 46 56 54 50M62 56C64 46 70 40 78 36M50 70C62 72 70 68 78 60"
        stroke="#075C36"
        strokeOpacity="0.2"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LeafBranchDoodle({
  className = "w-28 h-28 text-sage/60",
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" className={className}>
      <path
        d="M18 102C42 84 64 60 96 24"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M44 80C32 68 30 54 38 44C48 52 50 66 44 80Z"
        fill="currentColor"
        fillOpacity="0.55"
      />
      <path
        d="M62 60C76 58 88 64 94 74C80 78 68 72 62 60Z"
        fill="currentColor"
        fillOpacity="0.5"
      />
      <path
        d="M72 48C64 36 66 24 76 16C84 26 82 38 72 48Z"
        fill="currentColor"
        fillOpacity="0.65"
      />
    </svg>
  );
}

export function PaperPlaneDoodle({
  className = "w-28 h-20 text-emerald/35",
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 140 84" fill="none" aria-hidden="true" className={className}>
      <path
        d="M6 68C28 78 52 68 62 50C70 36 58 24 48 34C40 42 48 58 70 50C84 45 96 36 108 26"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeDasharray="5 6"
      />
      <path
        d="M104 20L132 14L114 38L111 27L104 20Z"
        fill="currentColor"
        fillOpacity="0.7"
      />
      <path
        d="M132 14L111 27"
        stroke="#FFFDF4"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function FlowerDoodle({
  className = "w-14 h-14 text-amber-400/75",
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      <circle cx="32" cy="17" r="8" fill="currentColor" fillOpacity="0.65" />
      <circle cx="46" cy="27" r="8" fill="currentColor" fillOpacity="0.65" />
      <circle cx="41" cy="44" r="8" fill="currentColor" fillOpacity="0.65" />
      <circle cx="23" cy="44" r="8" fill="currentColor" fillOpacity="0.65" />
      <circle cx="18" cy="27" r="8" fill="currentColor" fillOpacity="0.65" />
      <circle cx="32" cy="32" r="7.5" fill="#FDE047" />
    </svg>
  );
}

export function CloudDoodle({
  className = "w-32 h-14 text-white/75",
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 160 64" fill="none" aria-hidden="true" className={className}>
      <path
        d="M30 52H130C144 52 152 43 152 32C152 21 143 13 132 14C127 6 118 2 108 4C100 1 89 3 82 10C73 5 61 6 54 14C43 13 33 20 31 30C20 31 14 38 14 45C14 49 20 52 30 52Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function PlayfulSparkle({
  className = "w-6 h-6 text-emerald",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M16 2L18.9 11.4L28 14.5L18.9 17.6L16 27L13.1 17.6L4 14.5L13.1 11.4L16 2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function SectionWave({
  fill = "#FFFDF4",
  flip = false,
  className = "",
}: {
  fill?: string;
  flip?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`w-full overflow-hidden leading-none pointer-events-none select-none ${
        flip ? "rotate-180" : ""
      } ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 72"
        fill="none"
        preserveAspectRatio="none"
        className="w-full h-10 sm:h-14 md:h-16 block"
      >
        <path
          d="M0 32C240 72 480 72 720 38C960 4 1200 4 1440 38V72H0V32Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
