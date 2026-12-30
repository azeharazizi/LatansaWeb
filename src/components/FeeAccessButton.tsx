"use client";

import { useRouter } from "next/navigation";
import { ReceiptText, ArrowRight } from "lucide-react";
import { type FeeJenjangSlug, unlockFeePage } from "@/lib/feeAccess";

interface FeeAccessButtonProps {
  jenjang: FeeJenjangSlug;
  label?: string;
  variant?: "light-outline" | "dark-outline" | "sunshine" | "forest-soft";
  className?: string;
}

export function FeeAccessButton({
  jenjang,
  label = "Rincian Biaya",
  variant = "forest-soft",
  className = "",
}: FeeAccessButtonProps) {
  const router = useRouter();

  const handleOpen = () => {
    unlockFeePage(jenjang);
    router.push(`/biaya/${jenjang}`);
  };

  const styles: Record<NonNullable<FeeAccessButtonProps["variant"]>, string> = {
    "light-outline":
      "border border-lime/65 bg-lime/15 text-white hover:bg-sunshine hover:border-sunshine hover:text-deep",
    "dark-outline":
      "border border-lime/55 bg-white/10 text-lime hover:bg-sunshine hover:border-sunshine hover:text-deep",
    sunshine:
      "bg-sunshine text-deep border border-sunshine hover:bg-sunshine/90 shadow-soft",
    "forest-soft":
      "bg-white border border-sage/80 text-forest hover:bg-lime hover:border-forest/30",
  };

  return (
    <button
      type="button"
      onClick={handleOpen}
      className={`group inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition-all duration-200 hover:-translate-y-0.5 cursor-pointer ${styles[variant]} ${className}`}
    >
      <ReceiptText className="h-4 w-4 shrink-0" />
      <span>{label}</span>
      <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
    </button>
  );
}
