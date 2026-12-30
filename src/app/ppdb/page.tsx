import type { Metadata } from "next";
import {
  MapPin,
  Phone,
  Mail,
  CheckCircle2,
  ClipboardCheck,
  Calendar,
  ExternalLink,
  FileDown,
} from "lucide-react";
import { InstagramIcon } from "@/components/SocialIcons";
import { SCHOOL_INFO, SPMB_INFO } from "@/data/school";
import { PROGRAMS } from "@/data/programs";
import { FAQ_ITEMS } from "@/data/faq";
import { SectionHeading } from "@/components/SectionHeading";
import { ScrollReveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WhatsAppConsultationBox } from "@/components/WhatsAppConsultationBox";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SectionBackdrop } from "@/components/SectionBackdrop";

export const metadata: Metadata = {
  title: "PPDB & Kontak",
  description:
    "Informasi Penerimaan Peserta Didik Baru (PPDB), alur pendaftaran, FAQ, alamat Kemang Pratama 1 Bekasi, serta konsultasi WhatsApp resmi PG-TK & Daycare Latansa Islamic School.",
};

const REGISTRATION_STEPS = [
  {
    step: "01",
    title: "Hubungi Latansa",
    description:
      "Kirim pesan melalui WhatsApp resmi 0813-8222-2323 untuk menyampaikan minat pendaftaran atau bertanya seputar sekolah.",
  },
  {
    step: "02",
    title: "Konsultasi Program yang Tepat",
    description:
      "Tim sekolah membantu menyesuaikan pilihan jenjang (Daycare, Playgroup, TK A, atau TK B) sesuai usia dan kebutuhan si kecil.",
  },
  {
    step: "03",
    title: "Jadwalkan Kunjungan Sekolah",
    description:
      "Ayah dan Bunda dapat melakukan school visit ke Perumahan Kemang Pratama 1 Jl. Duta 4 Blok FF/07 untuk melihat suasana belajar secara langsung.",
  },
  {
    step: "04",
    title: "Lengkapi Persyaratan Pendaftaran",
    description:
      "Mengisi formulir serta melengkapi berkas administrasi pendaftaran sesuai panduan resmi dari sekretariat sekolah.",
  },
  {
    step: "05",
    title: "Terima Konfirmasi dari Sekolah",
    description:
      "Setelah proses verifikasi selesai, pihak sekolah akan mengonfirmasi status pendaftaran dan informasi awal masuk sekolah.",
  },
];

export default function AdmissionContactPage() {
  return (
    <>
      {/* 1. Admission Hero (Energetic Warm Sunshine & Sage Backdrop) */}
      <section className="relative bg-ppdb-energetic pt-10 pb-14 sm:pt-14 sm:pb-18 overflow-hidden">
        <SectionBackdrop variant="ppdb" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                align="left"
                eyebrow={`SPMB Tahun Ajaran ${SPMB_INFO.academicYear}`}
                title="Mulai Langkah Pertama Si Kecil Bersama Latansa"
                description="Sistem Penerimaan Murid Baru (SPMB) PG-TK & Daycare Latansa Islamic School Tahun Ajaran 2027/2028 kini dibuka untuk Daycare, Playgroup, TK A, dan TK B."
              />

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="/downloads/Brosur-SPMB-Latansa-2027-2028.pdf"
                  download="Brosur-SPMB-Latansa-2027-2028.pdf"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-sunshine hover:bg-sunshine/90 px-6 py-3.5 text-sm sm:text-base font-extrabold text-deep shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-floating"
                >
                  <FileDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
                  <span>Unduh Brosur &amp; Biaya (PDF)</span>
                </a>
                <a
                  href="#trial-class"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-lime border border-sage px-6 py-3.5 text-sm sm:text-base font-bold text-forest shadow-xs transition-all duration-200 hover:-translate-y-0.5"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Info Trial Class Sabtu</span>
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs sm:text-sm">
                <div className="rounded-2xl bg-white/90 border border-border-soft px-4 py-3.5">
                  <p className="font-extrabold text-deep">4 Jenjang Terpadu</p>
                  <p className="text-charcoal/75 mt-0.5">
                    Daycare (18 bln–7 thn), Playgroup (3–4 thn), TK A &amp; TK B.
                  </p>
                </div>
                <div className="rounded-2xl bg-white/90 border border-border-soft px-4 py-3.5">
                  <p className="font-extrabold text-deep">Pembayaran Fleksibel</p>
                  <p className="text-charcoal/75 mt-0.5">
                    Infaq Pendidikan dapat dibayarkan secara bertahap sesuai ketentuan sekolah.
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive WhatsApp Inquiry Builder */}
            <ScrollReveal delay={0.1} className="lg:col-span-6">
              <WhatsAppConsultationBox />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 3. Registration Steps */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Alur Pendaftaran"
            title="Langkah Mudah Mendaftar di Latansa"
            description="Berikut alur usulan tahapan konsultasi hingga pendaftaran peserta didik baru. Konfirmasi rincian final dapat ditanyakan langsung ke admin sekolah."
            className="mb-12"
          />

          <StaggerGroup
            staggerDelay={0.07}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-5"
          >
            {REGISTRATION_STEPS.map((item) => (
              <StaggerItem key={item.step}>
                <div className="h-full rounded-[24px] bg-cream border border-border-soft p-5 sm:p-6 shadow-xs flex flex-col justify-between">
                  <div>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-forest text-lime text-sm font-extrabold mb-4">
                      {item.step}
                    </span>
                    <h3 className="text-base sm:text-lg font-extrabold text-deep leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-charcoal/80 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 4. Official SPMB TA 2027/2028 Requirements & Trial Class */}
      <section className="relative py-14 sm:py-18 bg-sage-wash bg-botanical-dots overflow-hidden">
        <SectionBackdrop variant="ppdb" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ScrollReveal className="rounded-[28px] bg-white border border-border-soft p-7 sm:p-8 shadow-card space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-lime px-3.5 py-1 text-xs font-bold text-forest">
                <ClipboardCheck className="h-3.5 w-3.5" />
                <span>Syarat Pendaftaran Resmi • TA {SPMB_INFO.academicYear}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-deep">
                Persyaratan Administrasi SPMB
              </h2>
              <ul className="space-y-2.5 text-sm sm:text-[15px] text-charcoal/85">
                {SPMB_INFO.requirements.map((req) => (
                  <li key={req} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald shrink-0 mt-1" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <WhatsAppButton
                  label="Daftar Sekarang via WhatsApp"
                  topic="admission"
                  variant="soft"
                  size="sm"
                />
              </div>
            </ScrollReveal>

            <ScrollReveal
              delay={0.08}
              className="rounded-[28px] bg-forest text-white p-7 sm:p-8 shadow-card space-y-4"
            >
              <div id="trial-class" className="scroll-mt-24 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.12em] text-lime">
                <Calendar className="h-3.5 w-3.5" />
                <span>
                  Trial Class • Setiap {SPMB_INFO.trialClass.day},{" "}
                  {SPMB_INFO.trialClass.time}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold">
                Coba Suasana Kelas Bersama Ananda
              </h2>
              <p className="text-sm text-lime/90 leading-relaxed">
                {SPMB_INFO.trialClass.description}
              </p>
              <ul className="space-y-2 text-sm text-white/95">
                {SPMB_INFO.trialClass.itemsToBring.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-lime shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <WhatsAppButton
                  label="Daftar Trial Class Sabtu"
                  topic="trial"
                  variant="light"
                  size="sm"
                />
              </div>
            </ScrollReveal>
          </div>

          {/* 5. Brochure & Fee Consultation Band (Warm, Non-Transactional) */}
          <div id="biaya" className="scroll-mt-24">
            <ScrollReveal>
              <div className="rounded-[32px] bg-white border border-border-soft p-7 sm:p-10 shadow-card">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7 space-y-4">
                    <p className="inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-emerald">
                      <span className="h-[2px] w-6 rounded-full bg-leaf" />
                      <span>Brosur Resmi • Tahun Ajaran {SPMB_INFO.academicYear}</span>
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-deep leading-tight">
                      Rincian Biaya Pendidikan &amp; Fasilitas Lengkap
                    </h2>
                    <p className="text-sm sm:text-base text-charcoal/85 leading-relaxed">
                      Agar Ayah dan Bunda mendapatkan penjelasan yang utuh dan
                      sesuai usia si kecil, rincian lengkap Infaq Pendidikan,
                      Uang Kegiatan, SPP bulanan, serta pilihan paket Daycare
                      tersedia di dalam <strong>Brosur Resmi SPMB TA 2027/2028</strong>{" "}
                      (PDF) atau melalui konsultasi langsung bersama admin sekolah.
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs sm:text-sm text-charcoal/85">
                      {[
                        "Infaq Pendidikan dapat dibayarkan bertahap",
                        "Sudah termasuk seragam, modul & perlengkapan 1 tahun",
                        "Termasuk Cooking Class, Outing Class & Outing Berenang",
                        "Tersedia paket Daycare Bulanan & Mingguan",
                      ].map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-emerald shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-5 rounded-[24px] bg-cream-sunlit border border-sage/60 p-6 space-y-4">
                    <p className="text-sm font-extrabold text-deep">
                      Akses Brosur &amp; Konsultasi Biaya
                    </p>
                    <p className="text-xs sm:text-sm text-charcoal/80 leading-relaxed">
                      Unduh brosur resmi 5 halaman berisi profil singkat, jadwal,
                      syarat, dan rincian biaya Daycare, Playgroup, TK A, serta TK B.
                    </p>
                    <div className="flex flex-col gap-3 pt-1">
                      <a
                        href="/downloads/Brosur-SPMB-Latansa-2027-2028.pdf"
                        download="Brosur-SPMB-Latansa-2027-2028.pdf"
                        className="group w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-forest hover:bg-deep px-5 py-3.5 text-sm font-bold text-white shadow-soft transition-all duration-200 hover:-translate-y-0.5"
                      >
                        <FileDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
                        <span>Unduh Brosur Rincian Biaya (PDF)</span>
                      </a>
                      <WhatsAppButton
                        label="Tanya Rincian Biaya via WhatsApp"
                        topic="admission"
                        variant="soft"
                        size="sm"
                        className="w-full"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 6. FAQ */}
      <section className="relative py-16 sm:py-20 bg-cream-sunlit overflow-hidden">
        <SectionBackdrop variant="facilities" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Pertanyaan Umum"
            title="Hal yang Sering Ditanyakan Orang Tua"
            description="Jawaban disusun berdasarkan informasi terverifikasi dari PG-TK & Daycare Latansa Islamic School."
            className="mb-10"
          />

          <FaqAccordion items={FAQ_ITEMS} />
        </div>
      </section>

      {/* 7. Contact Info & 8. Google Maps */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <ScrollReveal className="lg:col-span-5 rounded-[30px] bg-forest text-white p-7 sm:p-9 flex flex-col justify-between gap-6 shadow-card">
              <div className="space-y-5">
                <span className="inline-block rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold text-lime">
                  Kontak Resmi Sekolah
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold">
                  Kunjungi &amp; Hubungi Kami
                </h2>

                <div className="space-y-4 text-sm sm:text-base">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-lime shrink-0 mt-1" />
                    <div>
                      <p className="font-bold text-white">Alamat Kampus</p>
                      <p className="text-lime/90 text-sm leading-relaxed">
                        {SCHOOL_INFO.contact.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-lime shrink-0 mt-1" />
                    <div>
                      <p className="font-bold text-white">WhatsApp &amp; Telepon Kantor</p>
                      <p className="text-lime/90 text-sm">
                        WA: {SCHOOL_INFO.contact.phoneDisplay} ({SCHOOL_INFO.contact.phoneContactName})
                      </p>
                      <p className="text-lime/90 text-sm">
                        Daycare: {SCHOOL_INFO.contact.daycarePhoneDisplay} ({SCHOOL_INFO.contact.daycareContactName})
                      </p>
                      <p className="text-lime/80 text-xs mt-0.5">
                        Telp Kantor: {SCHOOL_INFO.contact.landlineDisplay}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-lime shrink-0 mt-1" />
                    <div>
                      <p className="font-bold text-white">Email Resmi</p>
                      <p className="text-lime/90 text-sm break-all">
                        {SCHOOL_INFO.contact.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <InstagramIcon className="h-5 w-5 text-lime shrink-0 mt-1" />
                    <div>
                      <p className="font-bold text-white">Instagram</p>
                      <a
                        href={SCHOOL_INFO.contact.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-lime/90 hover:text-white text-sm underline underline-offset-4"
                      >
                        {SCHOOL_INFO.contact.instagramHandle}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <WhatsAppButton
                  label="Chat WhatsApp Sekarang"
                  topic="general"
                  variant="light"
                  size="md"
                  className="w-full sm:w-auto"
                />
                <a
                  href={SCHOOL_INFO.contact.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-lime/60 px-5 py-3 text-sm font-semibold text-white hover:bg-lime hover:text-deep transition-colors w-full sm:w-auto"
                >
                  <span>Buka Google Maps</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal
              delay={0.1}
              className="lg:col-span-7 rounded-[30px] overflow-hidden border border-border-soft shadow-card min-h-[340px] sm:min-h-[420px] bg-mint-tint"
            >
              <iframe
                title="Peta Lokasi PG-TK & Daycare Latansa Islamic School Kemang Pratama Bekasi"
                src={SCHOOL_INFO.contact.mapsEmbedUrl}
                className="w-full h-full min-h-[340px] sm:min-h-[420px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Program list context for SEO */}
      <div className="sr-only">
        {PROGRAMS.map((p) => p.name).join(", ")}
      </div>

      {/* Seamless curved transition into Footer */}
      <div aria-hidden="true" className="w-full overflow-hidden leading-none bg-white">
        <svg viewBox="0 0 1440 48" fill="none" preserveAspectRatio="none" className="w-full h-8 sm:h-12 block">
          <path d="M0 24C420 48 1020 0 1440 24V48H0V24Z" fill="#06452F" />
        </svg>
      </div>
    </>
  );
}
