"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Menu, MessageCircle } from "lucide-react";
import { SCHOOL_INFO, getWhatsAppUrl } from "@/data/school";
import { LatansaLogo } from "./LatansaLogo";
import { MobileMenu } from "./MobileMenu";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 14);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-soft border-b border-border-soft"
            : "bg-white/90 backdrop-blur-sm border-b border-border-soft/50"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-[60px] lg:h-[74px] items-center justify-between gap-4">
            {/* Left: Official Logo */}
            <div className="shrink-0">
              <span className="lg:hidden">
                <LatansaLogo compact href="/" />
              </span>
              <span className="hidden lg:inline-flex">
                <LatansaLogo href="/" />
              </span>
            </div>

            {/* Center: Desktop Navigation with Bottom Active Underline */}
            <nav
              aria-label="Navigasi Utama"
              className="hidden lg:flex items-center justify-center gap-2 xl:gap-5"
            >
              {SCHOOL_INFO.navigation.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative px-2 py-2.5 text-[15px] font-medium transition-colors group ${
                      isActive
                        ? "text-forest font-bold"
                        : "text-charcoal/85 hover:text-forest"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive ? (
                      <motion.span
                        layoutId="navbar-active-underline"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 32,
                        }}
                        className="absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-forest"
                      />
                    ) : (
                      <span className="absolute bottom-0 left-0 right-0 h-[2.5px] origin-left scale-x-0 rounded-full bg-emerald/80 transition-transform duration-200 group-hover:scale-x-100" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right: Official WhatsApp Pill (matching Mockup) & Mobile Hamburger */}
            <div className="flex items-center gap-2.5 shrink-0">
              <a
                href={getWhatsAppUrl("general")}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hubungi Kami via WhatsApp 0813-8222-2323"
                className="hidden sm:inline-flex items-center gap-2 rounded-full bg-forest hover:bg-emerald px-4 py-2.5 text-sm font-semibold text-white shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-floating"
              >
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/15">
                  <MessageCircle className="h-3.5 w-3.5" />
                </span>
                <span>{SCHOOL_INFO.contact.phoneDisplay}</span>
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Buka menu navigasi"
                aria-expanded={mobileOpen}
                className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-xl text-forest hover:bg-lime/60 transition-colors"
              >
                <Menu className="h-6 w-6 stroke-[2.2]" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        pathname={pathname}
      />
    </>
  );
}
