"use client";

import { motion } from "motion/react";
import { Mail, ArrowUpRight } from "lucide-react";
import { FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";
import { profile } from "@/lib/data";

const CHANNELS = [
  {
    label: "DM Instagram",
    value: "@al_baraaa02",
    href: profile.socials.instagram,
    icon: FaInstagram,
    primary: true,
    description: "Inquiry layanan, kolaborasi konten, atau ngobrol santai.",
  },
  {
    label: "DM LinkedIn",
    value: "Nur Toha Mubarak",
    href: profile.socials.linkedin,
    icon: FaLinkedin,
    primary: true,
    description: "Untuk proposal formal, project korporat, atau reference call.",
  },
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}?subject=Project%20Inquiry`,
    icon: Mail,
    primary: false,
    description: "Buat dokumen, attachment, atau scope yang panjang.",
  },
  {
    label: "GitHub",
    value: "BaraGitDoodle-bit",
    href: profile.socials.github,
    icon: FaGithub,
    primary: false,
    description: "Source code project + experiment ngoding.",
  },
];

export function Contact() {
  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-accent/30 bg-gradient-to-br from-surface via-surface to-bg p-8 sm:p-12">
          <div className="absolute -right-24 -top-24 size-72 rounded-full bg-accent/15 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 size-72 rounded-full bg-info/10 blur-3xl" />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="relative max-w-2xl"
          >
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
              — Kontak
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-text sm:text-4xl text-balance">
              Mau diskusi project, kolaborasi, atau cuma ngobrol?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-text-dim text-pretty">
              Channel paling cepet: DM IG / LinkedIn. Gw biasanya bales dalam
              24 jam (sering lebih cepet, kecuali pas lagi shift lapangan).
            </p>
          </motion.div>

          <div className="relative mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {CHANNELS.map((c, i) => (
              <motion.a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className={`group flex items-start gap-4 rounded-xl border p-5 transition-all hover:-translate-y-0.5 ${
                  c.primary
                    ? "border-accent/40 bg-accent/10 hover:bg-accent/15"
                    : "border-border bg-surface-2 hover:border-accent/30"
                }`}
              >
                <span
                  className={`mt-0.5 grid size-10 shrink-0 place-items-center rounded-lg ${
                    c.primary
                      ? "border border-accent/30 bg-accent/15 text-accent"
                      : "border border-border bg-surface text-text-dim"
                  }`}
                >
                  <c.icon size={18} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-display text-base font-semibold text-text">
                      {c.label}
                    </p>
                    <ArrowUpRight
                      size={14}
                      className={`shrink-0 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                        c.primary ? "text-accent" : "text-text-faded"
                      }`}
                    />
                  </div>
                  <p className="mt-0.5 truncate font-mono text-xs text-text-faded">
                    {c.value}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-text-dim text-pretty">
                    {c.description}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
