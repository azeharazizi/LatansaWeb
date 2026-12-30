"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X, ArrowRight, MapPin } from "lucide-react";
import { InstagramIcon } from "./SocialIcons";
import { SCHOOL_INFO } from "@/data/school";
import { LatansaLogo } from "./LatansaLogo";
import { WhatsAppButton } from "./WhatsAppButton";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
}

export function MobileMenu({ isOpen, onClose, pathname }: MobileMenuProps) {
  const prefersReduced = useReducedMotion();
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu Navigasi">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-deep/40 backdrop-blur-xs"
          />

          {/* Panel */}
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { x: "100%" }}
            animate={prefersReduced ? { opacity: 1 } : { x: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-sm bg-cream shadow-2xl flex flex-col justify-between overflow-y-auto border-l border-border-soft"
          >
            <div>
              {/* Header inside drawer */}
              <div className="flex items-center justify-between px-5 h-16 border-b border-border-soft bg-white/80">
                <LatansaLogo compact href="/" onClick={onClose} />
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Tutup menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-mint-tint text-deep hover:bg-lime transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="px-5 py-6 space-y-1.5" aria-label="Navigasi Mobile">
                {SCHOOL_INFO.navigation.map((item) => {
                  const active =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onClose}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-semibold transition-all ${
                        active
                          ? "bg-forest text-white shadow-soft"
                          : "text-deep hover:bg-lime/60"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowRight
                        className={`h-4 w-4 ${
                          active ? "text-lime" : "text-emerald"
                        }`}
                      />
                    </Link>
                  );
                })}
              </nav>

              {/* Quick Program Shortcuts */}
              <div className="px-5 pb-4">
                <p className="text-xs font-bold uppercase tracking-wider text-forest/70 mb-2.5 px-1">
                  Layanan Pendidikan
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: "Daycare", href: "/program#daycare" },
                    { label: "Playgroup", href: "/program#playgroup" },
                    { label: "TK A & B", href: "/program#kindergarten" },
                  ].map((prog) => (
                    <Link
                      key={prog.href}
                      href={prog.href}
                      onClick={onClose}
                      className="rounded-xl bg-white border border-border-soft px-3 py-2.5 text-center text-xs font-semibold text-forest hover:bg-lime/70 transition-colors"
                    >
                      {prog.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer / CTA inside drawer */}
            <div className="p-5 bg-white border-t border-border-soft space-y-4">
              <WhatsAppButton
                label="Hubungi Kami via WhatsApp"
                topic="general"
                size="md"
                className="w-full"
              />
              <div className="flex flex-col gap-2 text-xs text-charcoal/80">
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-emerald shrink-0 mt-0.5" />
                  <span>{SCHOOL_INFO.contact.shortAddress}</span>
                </div>
                <a
                  href={SCHOOL_INFO.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-forest font-semibold hover:text-emerald"
                >
                  <InstagramIcon className="h-4 w-4" />
                  <span>{SCHOOL_INFO.contact.instagramHandle}</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
