"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { projects } from "@/lib/data";
import { cn } from "@/lib/utils";

const ACCENT_CLASSES: Record<string, string> = {
  amber: "border-accent/30 bg-accent/5 text-accent",
  info: "border-info/30 bg-info/5 text-info",
  success: "border-success/30 bg-success/5 text-success",
};

export function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Project"
          title="Yang udah gw shipping."
          description="Bukan demo, bukan tutorial yang dicopy. Semua di bawah ini dibikin dari awal sampai live, dari layar HP. 10+ produk dalam ekosistem AI / FinTech / Productivity / Brand."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.05 }}
              className="group relative flex flex-col rounded-xl border border-border bg-surface/50 p-5 transition-all hover:border-accent/40 hover:bg-surface"
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <span
                  className={cn(
                    "inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider",
                    ACCENT_CLASSES[p.accent] ?? ACCENT_CLASSES.amber
                  )}
                >
                  {p.tag}
                </span>
                <span className="font-mono text-[11px] text-text-faded">
                  {p.year}
                </span>
              </div>

              <h3 className="font-display text-lg font-semibold leading-snug text-text">
                {p.title}
              </h3>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-text-faded">
                {p.role}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-text-dim text-pretty">
                {p.blurb}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-border-soft bg-surface-2 px-2 py-1 font-mono text-[10px] text-text-dim"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {p.link && (
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-2"
                >
                  Lihat live
                  <ArrowUpRight
                    size={14}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
