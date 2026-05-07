"use client";

import { motion } from "motion/react";
import { FlaskConical, Sparkles, Smartphone, ShieldCheck } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const HIGHLIGHTS = [
  {
    icon: FlaskConical,
    title: "Eksperimen-first, bukan ahli",
    body: "Gw bukan engineer dan bukan AI researcher — gw orang yang suka coba tools baru sampai paham. Modal API berbayar nol, semua pakai tier gratisan. Yang penting deploy dulu, optimize belakangan.",
  },
  {
    icon: Sparkles,
    title: "Vibe coder, full AI co-pilot",
    body: "Gw rakit produk pakai Devin AI + Manus AI + Claude. Fokus gw bukan ngapal syntax — fokus gw bikin tool yang dipakai dan beresin masalah real. AI yang ngetik, gw yang kasih arah.",
  },
  {
    icon: Smartphone,
    title: "Mobile-only stack",
    body: "Semua workflow 100% dari Poco F4 + internet. Termux, cloud IDE, web-based agent. Constraint ini bikin solusi gw simpel, fokus, dan lean — ngga over-engineered ke fitur yang ngga perlu.",
  },
  {
    icon: ShieldCheck,
    title: "Lapangan + digital",
    body: "Siang gw HSE Fire Watcher di area high-risk industry, malem gw shipping AI tools dari kost. Two timeline yang biasanya kepisah, di gw kebetulan satu — kasih gw konteks kerjaan industri Indonesia yang real.",
  },
];

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Tentang"
          title="Vibe Coder · Suka AI · Modal Gratisan."
          description="Gw bukan jualan title professional. Gw jualan track record eksperimen — tools yang dideploy, bot yang jalan, dan visual yang kepake. Honest, pelan-pelan, tapi konsisten ship."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {HIGHLIGHTS.map((h, i) => (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group relative overflow-hidden rounded-xl border border-border bg-surface/50 p-6 transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:bg-surface"
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="absolute -right-10 -top-10 size-32 rounded-full bg-accent/0 blur-2xl transition-all group-hover:bg-accent/10" />
              <div className="relative mb-4 inline-grid size-10 place-items-center rounded-lg border border-accent/20 bg-accent/10 text-accent transition-transform group-hover:rotate-[-6deg]">
                <h.icon size={18} />
              </div>
              <h3 className="relative font-display text-lg font-semibold text-text">
                {h.title}
              </h3>
              <p className="relative mt-2 text-sm leading-relaxed text-text-dim text-pretty">
                {h.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
