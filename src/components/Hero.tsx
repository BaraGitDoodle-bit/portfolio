"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowDown, Sparkles, MapPin, Smartphone, Bot, Wand2, Code2 } from "lucide-react";
import { profile, stats } from "@/lib/data";

const TYPEWRITER_PHRASES = [
  "AI Builder",
  "Vibe Coder",
  "Eksperimen Lab",
  "Bot Builder",
  "Visual Generator",
];

function useTypewriter() {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = TYPEWRITER_PHRASES[phraseIdx];
    const speed = deleting ? 50 : 90;
    const pauseAfterFull = 1700;
    const pauseAfterEmpty = 250;

    if (!deleting && text === current) {
      const t = setTimeout(() => setDeleting(true), pauseAfterFull);
      return () => clearTimeout(t);
    }
    if (deleting && text === "") {
      const t = setTimeout(() => {
        setDeleting(false);
        setPhraseIdx((i) => (i + 1) % TYPEWRITER_PHRASES.length);
      }, pauseAfterEmpty);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setText((prev) =>
        deleting
          ? current.slice(0, prev.length - 1)
          : current.slice(0, prev.length + 1)
      );
    }, speed);
    return () => clearTimeout(t);
  }, [text, deleting, phraseIdx]);

  return text;
}

const ORBIT_ITEMS = [
  { Icon: Bot, label: "Bot", className: "orbit-1 -left-3 top-1/2" },
  { Icon: Wand2, label: "Visual", className: "orbit-2 right-0 top-0" },
  { Icon: Code2, label: "Web", className: "orbit-3 left-1/2 -bottom-2" },
];

export function Hero() {
  const typed = useTypewriter();
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-24"
    >
      <div className="absolute inset-0 -z-10 bg-grid-fade" />
      <div className="absolute -left-32 top-32 size-96 rounded-full bg-accent/15 blur-[120px] float-slow" />
      <div
        className="absolute -right-32 top-1/2 size-96 rounded-full bg-info/10 blur-[120px] float-slow"
        style={{ animationDelay: "2s" }}
      />
      <div className="absolute inset-0 noise opacity-[0.4]" />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div className="order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-accent"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            {profile.available ? "Open for clients" : "Currently offline"}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="mt-6 font-display text-[clamp(2.5rem,7vw,4.5rem)] font-bold leading-[1.04] tracking-tight text-text text-balance"
          >
            Halo, gw{" "}
            <span className="gradient-text-amber">{profile.alias}</span>.
            <br />
            <span className="text-text-dim">
              Gw{" "}
              <span className="text-accent">
                {typed}
                <span className="ml-0.5 inline-block h-[0.85em] w-[3px] translate-y-0.5 bg-accent blink-cursor align-middle" />
              </span>
              <span className="text-accent">.</span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="mt-5 max-w-xl text-lg leading-relaxed text-text-dim text-pretty"
          >
            {profile.blurb}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
            className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-text-faded"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={13} /> {profile.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Smartphone size={13} /> Built on Poco F4
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles size={13} /> Anthropic Claude certified
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href="#services"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-md bg-accent px-5 py-3 font-medium text-bg transition-all hover:bg-accent-2 hover:shadow-xl hover:shadow-accent/25"
            >
              <span className="relative z-10">Lihat layanan</span>
              <ArrowDown
                size={16}
                className="relative z-10 transition-transform group-hover:translate-y-0.5"
              />
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </a>
            <a
              href="#projects"
              className="rounded-md border border-border bg-surface px-5 py-3 font-medium text-text transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:bg-surface-2"
            >
              Lihat project
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-12 grid grid-cols-2 gap-4 border-t border-border-soft pt-8 sm:grid-cols-4"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-display text-2xl font-bold text-text">
                  {s.value}
                </div>
                <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-text-faded">
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="order-1 mx-auto flex justify-center lg:order-2 lg:justify-end"
        >
          <div className="relative">
            {/* outer dotted ring spin */}
            <div className="absolute -inset-10 rounded-full border border-dashed border-accent/15 spin-slow" />
            {/* glow */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-accent/40 via-accent/10 to-info/20 blur-2xl pulse-ring" />
            {/* solid ring */}
            <div className="absolute -inset-2 rounded-full border border-accent/30" />
            {/* photo frame */}
            <div className="relative size-64 overflow-hidden rounded-full border-2 border-accent/40 bg-gradient-to-b from-accent/30 to-bg sm:size-80">
              <Image
                src="/bara.png"
                alt={`${profile.name} — ${profile.title}`}
                width={640}
                height={640}
                priority
                className="size-full object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-t from-bg/60 via-transparent to-transparent" />
            </div>

            {/* orbiting badges (desktop / tablet only) */}
            <div className="pointer-events-none absolute inset-0 hidden sm:block">
              {ORBIT_ITEMS.map((item, i) => (
                <div
                  key={item.label}
                  className={`absolute size-12 ${item.className}`}
                  style={{ animationDelay: `${i * -3}s` }}
                >
                  <div className="grid size-12 place-items-center rounded-full border border-accent/30 bg-bg/80 text-accent shadow-lg shadow-accent/10 backdrop-blur-md">
                    <item.Icon size={18} />
                  </div>
                </div>
              ))}
            </div>

            {/* available badge */}
            <div className="absolute -bottom-4 -right-2 flex items-center gap-2 rounded-full border border-border bg-surface/95 px-3 py-2 backdrop-blur-md sm:-right-4">
              <span className="grid size-7 place-items-center rounded-full bg-success/20 text-success">
                <Sparkles size={14} />
              </span>
              <div className="leading-tight">
                <div className="font-mono text-[10px] uppercase tracking-wider text-text-faded">
                  Available
                </div>
                <div className="text-xs font-semibold text-text">
                  Open to work
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
