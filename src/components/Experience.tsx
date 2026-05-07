"use client";

import { motion } from "motion/react";
import { Briefcase, GraduationCap, Award, Calendar, MapPin } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { experience, education, certifications } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-surface/20 to-transparent" />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Track Record"
          title="Lapangan, sekolah, sertifikasi."
          description="Konteks yang bikin gw beda dari AI generalist: gw paham aturan main industri high-risk Indonesia."
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr]">
          {/* Experience */}
          <div>
            <div className="mb-6 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-text-faded">
              <Briefcase size={14} className="text-accent" />
              Pengalaman Kerja
            </div>
            <div className="relative space-y-8 border-l border-border pl-6">
              {experience.map((e, i) => (
                <motion.div
                  key={e.role}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  className="relative"
                >
                  <span className="absolute -left-[31px] top-1.5 grid size-3 place-items-center rounded-full bg-accent ring-4 ring-bg" />
                  <div className="rounded-lg border border-border bg-surface/60 p-5">
                    <h3 className="font-display text-lg font-semibold text-text">
                      {e.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-accent">
                      {e.company}
                    </p>
                    {e.via && (
                      <p className="mt-0.5 font-mono text-[11px] text-text-faded">
                        {e.via}
                      </p>
                    )}
                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-text-faded">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar size={12} />
                        {e.period} · {e.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin size={12} />
                        {e.location}
                      </span>
                    </div>
                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-text-dim">
                      {e.bullets.map((b) => (
                        <li key={b} className="relative pl-4 text-pretty">
                          <span className="absolute left-0 top-2 size-1 rounded-full bg-accent/60" />
                          {b}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {e.skills.map((s) => (
                        <span
                          key={s}
                          className="rounded-md border border-border-soft bg-surface-2 px-2 py-0.5 font-mono text-[10px] text-text-dim"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education + Cert */}
          <div className="space-y-10">
            <div>
              <div className="mb-6 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-text-faded">
                <Award size={14} className="text-accent" />
                Sertifikasi
              </div>
              <div className="space-y-4">
                {certifications.map((c, i) => (
                  <motion.div
                    key={c.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.5, delay: i * 0.06 }}
                    className="rounded-lg border border-border bg-surface/60 p-5"
                  >
                    <h3 className="font-display text-base font-semibold text-text">
                      {c.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-accent">
                      {c.issuer}
                    </p>
                    <p className="mt-2 font-mono text-[11px] text-text-faded">
                      {c.issued} · ID: {c.credId}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {c.skills.map((s) => (
                        <span
                          key={s}
                          className="rounded-md border border-accent/30 bg-accent/5 px-2 py-0.5 font-mono text-[10px] text-accent"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-6 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-text-faded">
                <GraduationCap size={14} className="text-accent" />
                Pendidikan
              </div>
              <div className="space-y-4">
                {education.map((edu, i) => (
                  <motion.div
                    key={edu.school}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.5, delay: i * 0.06 }}
                    className="rounded-lg border border-border bg-surface/60 p-5"
                  >
                    <h3 className="font-display text-base font-semibold text-text">
                      {edu.school}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-accent">
                      {edu.field}
                    </p>
                    <p className="mt-2 font-mono text-[11px] text-text-faded">
                      {edu.period}
                    </p>
                    {edu.extra && (
                      <p className="mt-3 text-sm leading-relaxed text-text-dim">
                        {edu.extra}
                      </p>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
