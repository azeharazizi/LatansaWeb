"use client";

import { MessageCircle, ArrowRight } from "lucide-react";
import { getWhatsAppUrl, WhatsAppTopic } from "@/data/school";

interface WhatsAppButtonProps {
  label?: string;
  topic?: WhatsAppTopic;
  customMessage?: string;
  variant?: "primary" | "outline" | "light" | "soft";
  size?: "sm" | "md" | "lg";
  className?: string;
  showArrow?: boolean;
}

export function WhatsAppButton({
  label = "Hubungi Kami",
  topic = "general",
  customMessage,
  variant = "primary",
  size = "md",
  className = "",
  showArrow = false,
}: WhatsAppButtonProps) {
  const href = getWhatsAppUrl(topic, customMessage);

  const variantClasses = {
    primary:
      "bg-forest text-white hover:bg-emerald shadow-soft hover:shadow-floating",
    outline:
      "border-2 border-emerald text-forest bg-transparent hover:bg-emerald hover:text-white",
    light:
      "bg-white text-deep hover:bg-lime shadow-soft hover:shadow-floating",
    soft: "bg-lime text-deep hover:bg-sage/50 border border-sage/50",
  }[variant];

  const sizeClasses = {
    sm: "px-4 py-2 text-sm gap-2",
    md: "px-5 py-3 text-sm sm:text-base gap-2.5",
    lg: "px-6 py-3.5 text-base gap-2.5",
  }[size];

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center justify-center rounded-full font-semibold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald focus-visible:ring-offset-2 ${variantClasses} ${sizeClasses} ${className}`}
    >
      <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5 shrink-0 transition-transform duration-200 group-hover:scale-110" />
      <span>{label}</span>
      {showArrow && (
        <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
      )}
    </a>
  );
}

export function FloatingWhatsApp() {
  return (
    /* Mobile Sticky Bottom Pill matching Mockup Phone Screen; desktop keeps sticky Navbar WA pill */
    <div className="sm:hidden fixed inset-x-4 bottom-3 z-40 pointer-events-none">
      <a
        href={getWhatsAppUrl("general")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Hubungi Kami di WhatsApp"
        className="pointer-events-auto flex w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-white shadow-floating border border-white/15 active:scale-[0.99] transition-transform"
      >
        <MessageCircle className="h-4 w-4 shrink-0" />
        <span>Hubungi Kami di WhatsApp</span>
        <ArrowRight className="h-4 w-4 shrink-0" />
      </a>
    </div>
  );
}
