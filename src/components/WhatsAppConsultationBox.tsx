"use client";

import { useState } from "react";
import {
  MessageCircle,
  CalendarCheck,
  Send,
  GraduationCap,
  Heart,
  Smile,
  BookOpen,
  Award,
} from "lucide-react";
import { getWhatsAppUrl, WhatsAppTopic } from "@/data/school";

const TOPIC_OPTIONS: {
  value: WhatsAppTopic;
  label: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    value: "admission",
    label: "Info SPMB 2027/2028",
    desc: "Pendaftaran, kuota & rincian biaya",
    icon: GraduationCap,
  },
  {
    value: "trial",
    label: "Jadwalkan Trial Class",
    desc: "Atur jadwal coba kelas via WhatsApp",
    icon: CalendarCheck,
  },
  {
    value: "daycare",
    label: "Program Daycare",
    desc: "Usia 18 bln–7 thn • Bulanan/Mingguan",
    icon: Heart,
  },
  {
    value: "playgroup",
    label: "Playgroup (KB)",
    desc: "Kelompok Usia 3–4 Tahun",
    icon: Smile,
  },
  {
    value: "tka",
    label: "Kindergarten TK A",
    desc: "Kelompok Usia 4–5 Tahun",
    icon: BookOpen,
  },
  {
    value: "tkb",
    label: "Kindergarten TK B",
    desc: "Usia 5–6 Tahun • Siap ke SD",
    icon: Award,
  },
];

export function WhatsAppConsultationBox() {
  const [selectedTopic, setSelectedTopic] = useState<WhatsAppTopic>("admission");
  const [parentName, setParentName] = useState("");
  const [childAge, setChildAge] = useState("");

  const buildMessage = () => {
    const selectedLabel =
      TOPIC_OPTIONS.find((t) => t.value === selectedTopic)?.label ??
      "Informasi Sekolah";
    const lines = [
      "Assalamu'alaikum warahmatullahi wabarakatuh.",
      `Saya ingin berkonsultasi mengenai *${selectedLabel}* di PG-TK & Daycare Latansa Islamic School Kemang Pratama.`,
    ];
    if (parentName.trim()) {
      lines.push(`Nama Orang Tua: ${parentName.trim()}`);
    }
    if (childAge.trim()) {
      lines.push(`Usia Si Kecil: ${childAge.trim()}`);
    }
    lines.push("Terima kasih.");
    return lines.join("\n");
  };

  const handleOpenWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const url = getWhatsAppUrl(selectedTopic, buildMessage());
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="rounded-[28px] bg-white border border-border-soft p-6 sm:p-8 shadow-card">
      <div className="mb-5">
        <h3 className="text-xl font-extrabold text-deep">
          Konsultasi Cepat via WhatsApp
        </h3>
        <p className="text-xs sm:text-sm text-charcoal/75 mt-1">
          Pilih topik yang ingin ditanyakan agar pesan langsung tersusun rapi untuk Bunda Ifa.
        </p>
      </div>

      <form onSubmit={handleOpenWhatsApp} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {TOPIC_OPTIONS.map((opt) => {
            const active = selectedTopic === opt.value;
            const Icon = opt.icon;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setSelectedTopic(opt.value)}
                className={`flex items-start gap-3 rounded-2xl border p-3.5 text-left transition-all cursor-pointer ${
                  active
                    ? "bg-forest text-white border-forest shadow-soft"
                    : "bg-cream/65 text-deep border-border-soft hover:bg-mint-tint hover:border-sage"
                }`}
              >
                <span
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-xl shrink-0 mt-0.5 ${
                    active
                      ? "bg-white/15 text-lime"
                      : "bg-white text-forest border border-border-soft"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold leading-snug">{opt.label}</p>
                  <p
                    className={`text-[11.5px] mt-0.5 leading-snug ${
                      active ? "text-lime/90" : "text-charcoal/70"
                    }`}
                  >
                    {opt.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="parent-name"
              className="block text-xs font-bold text-deep mb-1.5"
            >
              Nama Ayah / Bunda (Opsional)
            </label>
            <input
              id="parent-name"
              type="text"
              autoComplete="name"
              value={parentName}
              onChange={(e) => setParentName(e.target.value)}
              placeholder="Contoh: Bunda Salsa"
              className="w-full rounded-xl border border-border-soft bg-cream/60 px-4 py-3 text-base text-deep placeholder:text-charcoal/55 focus:border-forest focus:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
            />
          </div>

          <div>
            <label
              htmlFor="child-age"
              className="block text-xs font-bold text-deep mb-1.5"
            >
              Usia Si Kecil (Opsional)
            </label>
            <input
              id="child-age"
              type="text"
              value={childAge}
              onChange={(e) => setChildAge(e.target.value)}
              placeholder="Contoh: 4,5 tahun"
              className="w-full rounded-xl border border-border-soft bg-cream/60 px-4 py-3 text-base text-deep placeholder:text-charcoal/55 focus:border-forest focus:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
            />
          </div>
        </div>

        <button
          type="submit"
          className="group w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-forest hover:bg-deep px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-floating focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald cursor-pointer"
        >
          <MessageCircle className="h-5 w-5" />
          <span>Kirim Pesan ke WhatsApp Sekolah</span>
          <Send className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </button>
      </form>
    </div>
  );
}
