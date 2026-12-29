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

export function IslamicGeometricPattern({
  className = "opacity-10 text-lime",
}: {
  className?: string;
}) {
  return (
    <svg
      className={`pointer-events-none select-none ${className}`}
      width="100%"
      height="100%"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="latansa-eight-star"
          width="88"
          height="88"
          patternUnits="userSpaceOnUse"
        >
          <g transform="translate(44 44)" stroke="currentColor" strokeWidth="1" fill="none">
            <rect x="-18" y="-18" width="36" height="36" rx="2" />
            <rect x="-18" y="-18" width="36" height="36" rx="2" transform="rotate(45)" />
            <circle r="8" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#latansa-eight-star)" />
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
