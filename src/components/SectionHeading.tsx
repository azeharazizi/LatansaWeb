import { ScrollReveal } from "./MotionPrimitives";
import { PlayfulSparkle } from "./OrganicShapes";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  theme = "light",
  className = "",
}: SectionHeadingProps) {
  const alignClass =
    align === "center" ? "text-center mx-auto max-w-2xl" : "text-left max-w-2xl";
  const titleColor = theme === "dark" ? "text-white" : "text-deep";
  const descColor = theme === "dark" ? "text-lime/90" : "text-charcoal/80";
  const badgeStyle =
    theme === "dark"
      ? "bg-white/15 text-lime border-white/20"
      : "bg-lime text-forest border-sage/50";

  return (
    <ScrollReveal className={`${alignClass} ${className}`}>
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs sm:text-sm font-semibold tracking-wide mb-3.5 ${badgeStyle}`}
        >
          <PlayfulSparkle
            className={`h-3.5 w-3.5 ${
              theme === "dark" ? "text-lime" : "text-emerald"
            }`}
          />
          <span>{eyebrow}</span>
        </span>
      )}
      <h2
        className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-[1.2] ${titleColor}`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-3.5 text-base sm:text-lg leading-relaxed ${descColor}`}
        >
          {description}
        </p>
      )}
    </ScrollReveal>
  );
}
