import Link from "next/link";
import { MapPin, Phone, Mail, ShieldCheck } from "lucide-react";
import { InstagramIcon } from "./SocialIcons";
import { SCHOOL_INFO, getWhatsAppUrl } from "@/data/school";
import { LatansaLogo } from "./LatansaLogo";
import { BotanicalLeaf, LeafBranchDoodle } from "./OrganicShapes";

export function Footer() {
  const year = 2026;

  return (
    <footer className="relative bg-deep text-white overflow-hidden">
      {/* Soft botanical corner accents (no logo silhouette) */}
      <BotanicalLeaf className="pointer-events-none absolute -bottom-6 -right-6 h-36 w-36 text-leaf/20 -scale-x-100" />
      <LeafBranchDoodle className="pointer-events-none absolute top-6 -left-6 h-32 w-32 text-lime/15" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 pb-24 sm:pt-12 sm:pb-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <LatansaLogo variant="light" href="/" />
            <p className="text-sm sm:text-[15px] text-lime/85 leading-relaxed max-w-sm">
              {SCHOOL_INFO.description}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-xs font-medium text-lime">
              <ShieldCheck className="h-4 w-4 text-sage shrink-0" />
              <span>
                NPSN {SCHOOL_INFO.npsn} • Terakreditasi {SCHOOL_INFO.accreditation}
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-sage mb-4">
              Navigasi
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SCHOOL_INFO.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/85 hover:text-lime transition-colors inline-flex items-center gap-1.5"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Program Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-sage mb-4">
              Program Kami
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/program#daycare"
                  className="text-white/85 hover:text-lime transition-colors"
                >
                  Daycare (Penitipan Anak)
                </Link>
              </li>
              <li>
                <Link
                  href="/program#playgroup"
                  className="text-white/85 hover:text-lime transition-colors"
                >
                  Playgroup (KB)
                </Link>
              </li>
              <li>
                <Link
                  href="/program#kindergarten"
                  className="text-white/85 hover:text-lime transition-colors"
                >
                  Kindergarten TK A
                </Link>
              </li>
              <li>
                <Link
                  href="/program#kindergarten"
                  className="text-white/85 hover:text-lime transition-colors"
                >
                  Kindergarten TK B
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-4 space-y-3.5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-sage mb-4">
              Kontak &amp; Lokasi
            </h3>

            <div className="flex items-start gap-3 text-sm text-white/85">
              <MapPin className="h-4 w-4 text-lime shrink-0 mt-1" />
              <span>{SCHOOL_INFO.contact.shortAddress}</span>
            </div>

            <a
              href={getWhatsAppUrl("general")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm text-white/90 hover:text-lime transition-colors"
            >
              <Phone className="h-4 w-4 text-lime shrink-0" />
              <span>
                WA: {SCHOOL_INFO.contact.phoneDisplay} ({SCHOOL_INFO.contact.phoneContactName})
              </span>
            </a>

            <div className="flex items-center gap-3 text-sm text-white/85">
              <Phone className="h-4 w-4 text-sage shrink-0" />
              <span>Telp Kantor: {SCHOOL_INFO.contact.landlineDisplay}</span>
            </div>

            <a
              href={`mailto:${SCHOOL_INFO.contact.email}`}
              className="flex items-center gap-3 text-sm text-white/85 hover:text-lime transition-colors break-all"
            >
              <Mail className="h-4 w-4 text-lime shrink-0" />
              <span>{SCHOOL_INFO.contact.email}</span>
            </a>

            <a
              href={SCHOOL_INFO.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-white/10 hover:bg-emerald px-4 py-2 text-sm font-medium text-white transition-colors mt-1"
            >
              <InstagramIcon className="h-4 w-4 text-lime" />
              <span>{SCHOOL_INFO.contact.instagramHandle}</span>
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-lime/75">
          <p>
            &copy; {year} {SCHOOL_INFO.name}. {SCHOOL_INFO.foundation.name}.
          </p>
          <p className="text-center sm:text-right">
            Kemang Pratama 1 • Rawalumbu • Kota Bekasi
          </p>
        </div>
      </div>
    </footer>
  );
}
