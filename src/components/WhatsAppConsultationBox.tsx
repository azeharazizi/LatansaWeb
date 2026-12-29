"use client";

import { useState } from "react";
import { MessageCircle, CalendarCheck, Send } from "lucide-react";
import { getWhatsAppUrl, WhatsAppTopic } from "@/data/school";

const TOPIC_OPTIONS: {
  value: WhatsAppTopic;
  label: string;
  desc: string;
}[] = [
  {
    value: "admission",
    label: "SPMB TA 2027/2028",
    desc: "Info pendaftaran, kuota, dan konsultasi program terbaik",
  },
  {
    value: "trial",
    label: "Daftar Trial Class",
    desc: "Setiap Sabtu Pkl 08.30 WIB (PG & TK)",
  },
  {
    value: "daycare",
    label: "Program Daycare",
    desc: "Usia 18 bln–7 thn • Paket Bulanan & Mingguan",
  },
  {
    value: "playgroup",
    label: "Program Playgroup (KB)",
    desc: "Kelompok Usia 3–4 Tahun",
  },
  {
    value: "tka",
    label: "Kindergarten TK A",
    desc: "Kelompok Usia 4–5 Tahun",
  },
  {
    value: "tkb",
    label: "Kindergarten TK B",
    desc: "Kelompok Usia 5–6 Tahun",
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
    <div className="rounded-[30px] bg-white border border-border-soft p-6 sm:p-8 shadow-card">
      <div className="flex items-center gap-3 mb-2">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-lime text-forest">
          <CalendarCheck className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-xl font-extrabold text-deep">
            Konsultasi Cepat via WhatsApp
          </h3>
          <p className="text-xs sm:text-sm text-charcoal/75">
            Pilih kebutuhan Ayah/Bunda untuk langsung terhubung ke admin resmi
            (0813-8222-2323)
          </p>
        </div>
      </div>

      <form onSubmit={handleOpenWhatsApp} className="mt-6 space-y-5">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-forest mb-2.5">
            Topik Konsultasi / Program
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {TOPIC_OPTIONS.map((opt) => {
              const active = selectedTopic === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setSelectedTopic(opt.value)}
                  className={`rounded-2xl border p-3.5 text-left transition-all ${
                    active
                      ? "bg-lime/75 border-emerald shadow-xs"
                      : "bg-cream/60 border-border-soft hover:bg-mint-tint"
                  }`}
                >
                  <p className="text-sm font-bold text-deep">{opt.label}</p>
                  <p className="text-xs text-charcoal/75 mt-0.5">{opt.desc}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
              value={parentName}
              onChange={(e) => setParentName(e.target.value)}
              placeholder="Contoh: Bunda Salsa"
              className="w-full rounded-xl border border-border-soft bg-cream/60 px-4 py-2.5 text-sm text-deep placeholder:text-charcoal/45 focus:border-emerald focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald/20"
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
              className="w-full rounded-xl border border-border-soft bg-cream/60 px-4 py-2.5 text-sm text-deep placeholder:text-charcoal/45 focus:border-emerald focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald/20"
            />
          </div>
        </div>

        <button
          type="submit"
          className="group w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-emerald px-6 py-3.5 text-base font-semibold text-white shadow-soft transition-all duration-200 hover:bg-forest hover:-translate-y-0.5 hover:shadow-floating focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald"
        >
          <MessageCircle className="h-5 w-5" />
          <span>Kirim Pesan ke WhatsApp Sekolah</span>
          <Send className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </button>
      </form>
    </div>
  );
}
