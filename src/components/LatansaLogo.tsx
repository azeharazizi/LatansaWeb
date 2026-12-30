"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface LatansaLogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
  href?: string;
  onClick?: () => void;
}

export function LatansaEmblem({
  className = "h-10 w-10",
  variant = "dark",
}: {
  className?: string;
  variant?: "dark" | "light";
}) {
  return (
    <span
      className={`relative inline-flex items-center justify-center shrink-0 ${className} ${
        variant === "light"
          ? "rounded-full bg-white/95 p-1 shadow-xs"
          : ""
      }`}
    >
      <Image
        src="/images/brand/logo.png"
        alt="Logo PG-TK & Daycare Latansa Islamic School"
        width={64}
        height={64}
        priority
        className="h-full w-full object-contain"
      />
    </span>
  );
}

export function LatansaLogo({
  variant = "dark",
  compact = false,
  href = "/",
  onClick,
}: LatansaLogoProps) {
  const pathname = usePathname();
  const titleColor = variant === "light" ? "text-white" : "text-deep";
  const subColor = variant === "light" ? "text-lime" : "text-forest/85";

  const handleClick = () => {
    onClick?.();
    if (href === "/" && pathname === "/") {
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    }
  };

  const content = (
    <span className="inline-flex items-center gap-2.5 sm:gap-3 group">
      <LatansaEmblem
        variant={variant}
        className={`${
          compact ? "h-9 w-9" : "h-11 w-11 sm:h-12 sm:w-12"
        } transition-transform duration-300 group-hover:scale-105`}
      />
      <span className="flex flex-col leading-[1.08]">
        <span
          className={`font-extrabold tracking-tight ${
            compact ? "text-base" : "text-lg sm:text-xl"
          } ${titleColor}`}
        >
          Latansa
        </span>
        <span
          className={`font-semibold tracking-tight ${
            compact ? "text-[11px]" : "text-xs sm:text-[13px]"
          } ${subColor}`}
        >
          Islamic School
        </span>
      </span>
    </span>
  );

  if (!href) return content;

  return (
    <Link
      href={href}
      onClick={handleClick}
      aria-label="Beranda PG-TK & Daycare Latansa Islamic School"
      className="inline-flex items-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald rounded-xl"
    >
      {content}
    </Link>
  );
}
