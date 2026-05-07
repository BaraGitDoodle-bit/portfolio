"use client";

import { motion } from "motion/react";
import { Sparkles, ShieldCheck, Bot, Wand2 } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { skills } from "@/lib/data";

const GROUPS = [
  { key: "primary", label: "Core", icon: Sparkles },
  { key: "ai", label: "AI Stack", icon: Bot },
  { key: "media", label: "Media Generation", icon: Wand2 },
  { key: "hse", label: "HSE / K3", icon: ShieldCheck },
] as const;

export function Skills() {
  const total =
    skills.primary.length + skills.ai.length + skills.media.length + skills.hse.length;
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Skill Stack"
          title={`${total} keahlian, 4 dimensi.`}
          description="Bukan jualan title — gw pakai semua ini di project nyata. Beberapa diakui via cert, sebagian besar diakui via hasil shipping."
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {GROUPS.map((g, i) => {
            const items = skills[g.key as keyof typeof skills];
            return (
              <motion.div
                key={g.key}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="rounded-xl border border-border bg-surface/50 p-6"
              >
                <div className="mb-5 flex items-center gap-2.5">
                  <span className="grid size-9 place-items-center rounded-lg border border-accent/20 bg-accent/10 text-accent">
                    <g.icon size={16} />
                  </span>
                  <h3 className="font-display text-base font-semibold text-text">
                    {g.label}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ y: -2 }}
                      transition={{ type: "spring", stiffness: 320, damping: 18 }}
                      className="rounded-md border border-border bg-surface-2 px-3 py-1.5 text-xs text-text-dim transition-colors hover:border-accent/40 hover:text-text"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
