"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Info } from "lucide-react";
import { FaqItem } from "@/data/faq";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const prefersReduced = useReducedMotion();

  return (
    <div className="space-y-3.5">
      {items.map((item) => {
        const isOpen = openId === item.id;

        return (
          <div
            key={item.id}
            className={`rounded-2xl border transition-colors duration-200 overflow-hidden ${
              isOpen
                ? "bg-white border-emerald/50 shadow-card"
                : "bg-white/85 border-border-soft hover:border-sage"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald"
            >
              <span className="text-sm sm:text-base font-bold text-deep leading-snug">
                {item.question}
              </span>
              <span
                className={`inline-flex h-8 w-8 items-center justify-center rounded-full shrink-0 transition-all duration-200 ${
                  isOpen
                    ? "bg-emerald text-white rotate-180"
                    : "bg-mint-tint text-forest"
                }`}
              >
                <ChevronDown className="h-4 w-4" />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={prefersReduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
                  animate={prefersReduced ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-0 text-sm sm:text-[15px] text-charcoal/85 leading-relaxed border-t border-border-soft/60 mt-0 pt-3.5">
                    <p>{item.answer}</p>
                    {!item.isVerified && (
                      <p className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-lime/70 px-2.5 py-1 text-xs font-semibold text-forest">
                        <Info className="h-3.5 w-3.5 shrink-0" />
                        <span>
                          Menunggu konfirmasi detail resmi — konsultasikan langsung via WhatsApp
                        </span>
                      </p>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
