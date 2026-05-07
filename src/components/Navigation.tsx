"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "about", label: "About" },
  { href: "services", label: "Layanan" },
  { href: "projects", label: "Project" },
  { href: "experience", label: "Pengalaman" },
  { href: "contact", label: "Kontak" },
];

function smoothScrollTo(id: string) {
  if (typeof document === "undefined") return;
  const el = id === "top" ? document.body : document.getElementById(id);
  if (!el) return;
  const top =
    id === "top"
      ? 0
      : el.getBoundingClientRect().top + window.scrollY - 72;
  window.scrollTo({ top, behavior: "smooth" });
}

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  const { scrollYProgress } = useScroll();
  const progressX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 24,
    mass: 0.2,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const sections = NAV_ITEMS.map((n) => document.getElementById(n.href)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!sections.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const orig = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = orig;
    };
  }, [open]);

  const handleNav = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    setTimeout(() => smoothScrollTo(id), open ? 220 : 0);
  };

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open
          ? "border-b border-border/60 bg-bg/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a
          href="#top"
          onClick={handleNav("top")}
          className="group flex items-center gap-2.5"
        >
          <span className="grid size-8 place-items-center rounded-md border border-accent/40 bg-accent/10 font-display text-sm font-bold text-accent transition-colors group-hover:bg-accent/20">
            B
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-tight text-text sm:inline">
            Bara <span className="text-text-faded">·</span>{" "}
            <span className="text-text-dim">Nur Toha Mubarak</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.href;
            return (
              <a
                key={item.href}
                href={`#${item.href}`}
                onClick={handleNav(item.href)}
                className={cn(
                  "relative rounded-md px-3 py-2 text-sm transition-colors",
                  isActive
                    ? "text-accent"
                    : "text-text-dim hover:bg-surface hover:text-text"
                )}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-2 -bottom-0.5 h-px bg-accent"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
              </a>
            );
          })}
          <a
            href="#contact"
            onClick={handleNav("contact")}
            className="ml-2 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-bg transition-all hover:bg-accent-2 hover:shadow-lg hover:shadow-accent/30"
          >
            Hire me
          </a>
        </nav>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="grid size-10 place-items-center rounded-md border border-border bg-surface text-text-dim transition-colors hover:text-text md:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <motion.div
        style={{ scaleX: progressX, transformOrigin: "0 0" }}
        className="absolute inset-x-0 bottom-0 h-px bg-accent/80"
      />

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="border-t border-border/60 bg-bg/95 backdrop-blur-xl md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4">
              {NAV_ITEMS.map((item) => {
                const isActive = active === item.href;
                return (
                  <a
                    key={item.href}
                    href={`#${item.href}`}
                    onClick={handleNav(item.href)}
                    className={cn(
                      "flex items-center justify-between rounded-md px-4 py-3.5 text-base font-medium transition-colors",
                      isActive
                        ? "bg-accent/10 text-accent"
                        : "text-text-dim hover:bg-surface hover:text-text"
                    )}
                  >
                    {item.label}
                    {isActive && (
                      <span className="font-mono text-[10px] uppercase tracking-wider text-accent/70">
                        active
                      </span>
                    )}
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={handleNav("contact")}
                className="mt-2 rounded-md bg-accent px-4 py-3.5 text-center text-sm font-semibold text-bg"
              >
                Hire me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
