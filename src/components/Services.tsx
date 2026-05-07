"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Wand2, Bot, LayoutDashboard, Check } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { services, profile } from "@/lib/data";

const ICONS: Record<string, typeof Wand2> = {
  visual: Wand2,
  bot: Bot,
  web: LayoutDashboard,
};

const ACCENT_BG: Record<string, string> = {
  amber: "border-accent/20 bg-accent/10 text-accent group-hover:bg-accent/20",
  info: "border-info/30 bg-info/10 text-info group-hover:bg-info/20",
  success: "border-success/30 bg-success/10 text-success group-hover:bg-success/20",
};

const igDmUrl = `${profile.socials.instagram}`;
const linkedinDmUrl = profile.socials.linkedin;

export function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-surface/20 to-transparent" />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Layanan"
          title="Yang gw bisa bantuin."
          description="Tiga jasa yang sesuai sama yang udah gw eksekusi di project sendiri. Pricing diskusi langsung sesuai scope — gw fleksibel buat budget UMKM / personal brand."
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = ICONS[s.icon] ?? Wand2;
            const accentClass =
              ACCENT_BG[s.accent ?? "amber"] ?? ACCENT_BG.amber;
            return (
              <motion.article
                key={s.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group relative flex flex-col rounded-xl border border-border bg-surface/60 p-6 transition-all hover:-translate-y-1 hover:border-accent/40 hover:bg-surface hover:shadow-2xl hover:shadow-accent/5"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <div
                  className={`mb-5 inline-grid size-12 place-items-center rounded-xl border transition-colors ${accentClass}`}
                >
                  <Icon size={22} />
                </div>

                <h3 className="font-display text-xl font-semibold leading-snug text-text">
                  {s.title}
                </h3>
                {s.subtitle && (
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-text-faded">
                    {s.subtitle}
                  </p>
                )}
                <p className="mt-3 text-sm leading-relaxed text-text-dim text-pretty">
                  {s.pitch}
                </p>

                <ul className="mt-5 space-y-2.5 text-sm">
                  {s.details.map((d) => (
                    <li
                      key={d}
                      className="flex items-start gap-2.5 text-text-dim"
                    >
                      <Check
                        size={15}
                        className="mt-0.5 shrink-0 text-accent"
                      />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-col gap-2 border-t border-border-soft pt-5">
                  <a
                    href={igDmUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn inline-flex items-center justify-between rounded-md bg-accent px-4 py-2.5 text-sm font-semibold text-bg transition-all hover:bg-accent-2"
                  >
                    {s.cta} via IG
                    <ArrowUpRight
                      size={15}
                      className="transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
                    />
                  </a>
                  <a
                    href={linkedinDmUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn inline-flex items-center justify-between rounded-md border border-border bg-surface-2 px-4 py-2.5 text-sm font-medium text-text-dim transition-all hover:border-accent/40 hover:text-text"
                  >
                    Diskusi via LinkedIn
                    <ArrowUpRight
                      size={15}
                      className="transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
                    />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-dashed border-border bg-surface/40 px-6 py-5">
          <p className="font-mono text-xs uppercase tracking-wider text-text-faded">
            Punya project di luar 3 layanan ini?
          </p>
          <a
            href={`mailto:${profile.email}?subject=Project%20Inquiry`}
            className="inline-flex items-center gap-2 rounded-md bg-text/10 px-4 py-2 text-sm font-medium text-text transition-colors hover:bg-text/20"
          >
            Email langsung
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
