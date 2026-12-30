import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SPMB_INFO } from "@/data/school";
import {
  type FeeJenjangSlug,
  isValidFeeJenjang,
  VALID_FEE_JENJANG,
} from "@/lib/feeAccess";
import {
  type IsolatedFeePageData,
  LevelFeeDetailClient,
} from "@/components/LevelFeeDetailClient";

const SLUG_CONFIG: Record<
  FeeJenjangSlug,
  {
    packageId: "daycare" | "playgroup" | "tka" | "tkb";
    programAnchor: "daycare" | "playgroup" | "kindergarten";
    heroImage: string;
    heroAlt: string;
    uniformInfo?: string;
    extraNotes: string[];
  }
> = {
  daycare: {
    packageId: "daycare",
    programAnchor: "daycare",
    heroImage: "/images/activities/daycare-pom-mini.jpg",
    heroAlt: "Anak-anak Daycare Latansa bermain aktif bersama",
    extraNotes: [
      "Tersedia pilihan Paket Bulanan dan Paket Mingguan sesuai kebutuhan keluarga.",
      "Kontak langsung Admin Daycare: Bunda Ifa (0813-8222-2323) & Bunda Anna (0812-9895-1047).",
      "Jadwalkan kunjungan langsung untuk melihat ruang tidur, area bermain, dan fasilitas CCTV.",
    ],
  },
  playgroup: {
    packageId: "playgroup",
    programAnchor: "playgroup",
    heroImage: "/images/activities/lingkaran-ceria.jpg",
    heroAlt: "Kegiatan belajar sambil bermain Playgroup Latansa",
    uniformInfo: "Senin: Batik Biru • Rabu: Olahraga • Jum'at: Putih",
    extraNotes: [
      "Infaq Pendidikan Playgroup dapat dibayarkan secara bertahap.",
      "Syarat berkas: Formulir, FC Akta Lahir (1 lbr), FC KK (1 lbr), Pas Foto 3×4 (2 lbr).",
      "Tersedia Trial Class (jadwal diatur langsung melalui WhatsApp sekolah) sebelum mendaftar.",
    ],
  },
  "tk-a": {
    packageId: "tka",
    programAnchor: "kindergarten",
    heroImage: "/images/activities/seragam-muslim-balon.jpg",
    heroAlt: "Siswa Kindergarten TK A Latansa ceria di kampus",
    uniformInfo:
      "Senin: Batik Biru • Selasa: Profesi • Rabu: Olahraga • Kamis: Kotak Ungu • Jum'at: Putih-Putih",
    extraNotes: [
      "Infaq Pendidikan TK A berlaku untuk 2 tahun jenjang TK (TK A hingga TK B).",
      "Syarat berkas: Formulir, FC Akta Lahir (1 lbr), FC KK (1 lbr), Pas Foto 3×4 (2 lbr).",
      "Tersedia Trial Class (jadwal diatur langsung melalui WhatsApp sekolah) sebelum mendaftar.",
    ],
  },
  "tk-b": {
    packageId: "tkb",
    programAnchor: "kindergarten",
    heroImage: "/images/activities/pentas-seni-wisuda.jpg",
    heroAlt: "Siswa Kindergarten TK B Latansa tampil di Pentas Seni",
    uniformInfo:
      "Senin: Batik Biru • Selasa: Profesi • Rabu: Olahraga • Kamis: Kotak Ungu • Jum'at: Putih-Putih",
    extraNotes: [
      "Program TK B mencakup pembiasaan Shalat Dzuhur berjamaah di sekolah (Senin–Kamis s.d. 12.20 WIB).",
      "Syarat berkas: Formulir, FC Akta Lahir (1 lbr), FC KK (1 lbr), Pas Foto 3×4 (2 lbr).",
      "Tersedia Trial Class (jadwal diatur langsung melalui WhatsApp sekolah) sebelum mendaftar.",
    ],
  },
};

export function generateStaticParams() {
  return VALID_FEE_JENJANG.map((jenjang) => ({ jenjang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ jenjang: string }>;
}): Promise<Metadata> {
  const { jenjang } = await params;
  if (!isValidFeeJenjang(jenjang)) {
    return { title: "Rincian Biaya | Latansa Islamic School" };
  }
  const cfg = SLUG_CONFIG[jenjang];
  const pkg = SPMB_INFO.feePackages.find((p) => p.id === cfg.packageId);
  return {
    title: `Rincian Biaya ${pkg?.programName ?? ""} | Latansa Islamic School`,
    robots: { index: false, follow: false },
  };
}

export default async function IsolatedLevelFeePage({
  params,
}: {
  params: Promise<{ jenjang: string }>;
}) {
  const { jenjang } = await params;
  if (!isValidFeeJenjang(jenjang)) {
    notFound();
  }

  const cfg = SLUG_CONFIG[jenjang];
  const feePackage = SPMB_INFO.feePackages.find((p) => p.id === cfg.packageId);
  if (!feePackage) {
    notFound();
  }

  const data: IsolatedFeePageData = {
    slug: jenjang,
    programAnchor: cfg.programAnchor,
    heroImage: cfg.heroImage,
    heroAlt: cfg.heroAlt,
    uniformInfo: cfg.uniformInfo,
    feePackage,
    extraNotes: cfg.extraNotes,
  };

  return <LevelFeeDetailClient data={data} />;
}
