import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/WhatsAppButton";
import { ScrollToTop } from "@/components/ScrollToTop";
import { SCHOOL_INFO } from "@/data/school";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#075C36",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://latansaschool.sch.id"),
  title: {
    default:
      "PG-TK & Daycare Latansa Islamic School | TK Islam & Daycare Kemang Pratama Bekasi",
    template: "%s | PG-TK & Daycare Latansa Islamic School",
  },
  description:
    "PG-TK & Daycare Latansa Islamic School di Kemang Pratama 1, Rawalumbu, Bekasi. Cerdas, Kreatif, Islamic, Mandiri. Menyediakan layanan Daycare, Playgroup, TK A, dan TK B.",
  keywords: [
    "TK Islam Bekasi",
    "Preschool Bekasi",
    "Daycare Kemang Pratama",
    "Playgroup Bekasi",
    "TK Kemang Pratama",
    "Daycare Rawalumbu",
    "Latansa Islamic School",
    "PG TK Latansa Bekasi",
  ],
  authors: [{ name: SCHOOL_INFO.name }],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: SCHOOL_INFO.name,
    title:
      "PG-TK & Daycare Latansa Islamic School: Cerdas, Kreatif, Islamic, Mandiri",
    description:
      "Layanan pendidikan anak usia dini Daycare, Playgroup, TK A, dan TK B bernuansa Islami di Perumahan Kemang Pratama 1, Rawalumbu, Kota Bekasi.",
    images: [
      {
        url: "/images/activities/edu-train-lrt.jpg",
        width: 361,
        height: 640,
        alt: "PG-TK & Daycare Latansa Islamic School Kemang Pratama Bekasi",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Preschool",
    name: SCHOOL_INFO.name,
    description: SCHOOL_INFO.description,
    telephone: "+62-813-8222-2323",
    email: SCHOOL_INFO.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Perumahan Kemang Pratama 1, Jl. Duta 4 Blok FF/07",
      addressLocality: "Rawalumbu",
      addressRegion: "Kota Bekasi, Jawa Barat",
      addressCountry: "ID",
    },
    sameAs: [SCHOOL_INFO.contact.instagramUrl],
  };

  return (
    <html lang="id" className={jakarta.variable}>
      <body className="min-h-screen flex flex-col bg-cream text-charcoal antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-forest focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-white focus:shadow-floating"
        >
          Lewati ke konten utama
        </a>
        <ScrollToTop />
        <Navbar />
        <main id="main-content" className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
