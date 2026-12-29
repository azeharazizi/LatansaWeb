import { ScrollReveal } from "./MotionPrimitives";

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
  const eyebrowColor = theme === "dark" ? "text-lime" : "text-emerald";
  const lineColor = theme === "dark" ? "bg-lime/80" : "bg-leaf";

  return (
    <ScrollReveal className={`${alignClass} ${className}`}>
      {eyebrow && (
        <p
          className={`inline-flex items-center gap-2.5 text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.14em] mb-2.5 ${eyebrowColor} ${
            align === "center" ? "justify-center" : ""
          }`}
        >
          <span aria-hidden="true" className={`h-[2px] w-6 rounded-full ${lineColor}`} />
          <span>{eyebrow}</span>
        </p>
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
