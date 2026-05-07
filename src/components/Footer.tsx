"use client";

import { FaInstagram, FaLinkedin, FaGithub, FaTiktok, FaThreads } from "react-icons/fa6";
import { profile } from "@/lib/data";

const SOCIAL_LINKS = [
  { href: profile.socials.instagram, label: "Instagram", icon: FaInstagram },
  { href: profile.socials.linkedin, label: "LinkedIn", icon: FaLinkedin },
  { href: profile.socials.tiktok, label: "TikTok", icon: FaTiktok },
  { href: profile.socials.threads, label: "Threads", icon: FaThreads },
  { href: profile.socials.github, label: "GitHub", icon: FaGithub },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border bg-bg/80 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="font-display text-sm font-semibold text-text">
            Nur Toha Mubarak <span className="text-text-faded">·</span>{" "}
            <span className="text-text-dim">Bara</span>
          </p>
          <p className="mt-1 font-mono text-[11px] text-text-faded">
            © {year} · Built from a Poco F4 in Jakarta.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {SOCIAL_LINKS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="grid size-10 place-items-center rounded-md border border-border bg-surface text-text-dim transition-all hover:border-accent/40 hover:text-accent"
            >
              <s.icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
