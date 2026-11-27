"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { site, whatsappLink } from "@/lib/site";
import { Logo } from "./Logo";
import { Magnetic, ease } from "./motion";

const links = [
  // "/#..." so the links also work from the service and privacy pages
  { href: "/#services", label: "Services" },
  { href: "/#marketing", label: "Marketing" },
  { href: "/#work", label: "Work" },
  { href: "/#process", label: "Process" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#contact", label: "Contact" },
];

/** Which section is on screen right now (for the nav highlight). */
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const els = links.map((l) => document.querySelector(l.href.slice(1))).filter(Boolean) as Element[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`/#${e.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

/** "Start a project" button with a rotating glow border. */
function GlowButton({ dark }: { dark: boolean }) {
  return (
    <Magnetic className="hidden sm:block" strength={0.2}>
      <a
        href={whatsappLink("Hi Qubex360, I'd like to discuss a project.")}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative inline-flex overflow-hidden rounded-full p-[1.5px]"
      >
        <span
          aria-hidden="true"
          className="absolute inset-[-150%] animate-[spin_3.5s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0deg,#7a2cf5_60deg,#0a91fc_100deg,#fd7b03_140deg,transparent_160deg,transparent_360deg)]"
        />
        <span
          className={`relative inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-300 ${
            dark ? "bg-paper text-ink group-hover:bg-flame group-hover:text-white" : "bg-ink text-paper group-hover:bg-flame"
          }`}
        >
          Start a project
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-rotate-45">
            →
          </span>
        </span>
      </a>
    </Magnetic>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const active = useActiveSection();
  const last = useRef(0);

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 40);
    // Hide while scrolling down, show again on the way up
    setHidden(y > last.current && y > 400 && !open);
    last.current = y;
  });

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const dark = scrolled && !open;
  const pill = hovered ?? active;

  return (
    <>
      <motion.header
        className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:pt-4"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: hidden ? -110 : 0, opacity: 1 }}
        transition={{ duration: 0.5, ease }}
      >
        <motion.nav
          aria-label="Main"
          layout
          transition={{ layout: { duration: 0.5, ease } }}
          className={`pointer-events-auto relative flex h-14 w-full items-center justify-between gap-4 overflow-hidden rounded-full border pl-4 pr-2 backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-500 sm:h-16 sm:pl-5 ${
            scrolled ? "max-w-4xl" : "max-w-6xl"
          } ${
            dark
              ? "border-paper/10 bg-ink/80 text-paper shadow-2xl shadow-ink/30"
              : open
                ? "border-paper/10 bg-ink text-paper"
                : "border-ink/10 bg-paper/60 text-ink shadow-lg shadow-ink/5"
          }`}
        >
          <Link href="/" aria-label="Qubex360 home" onClick={() => setOpen(false)} className="shrink-0">
            <motion.span className="block" whileHover={{ rotate: -6, scale: 1.04 }} transition={{ type: "spring", stiffness: 300 }}>
              <Logo light={dark || open} />
            </motion.span>
          </Link>

          <div className="hidden items-center lg:flex" onMouseLeave={() => setHovered(null)}>
            {links.map((l) => {
              const isActive = active === l.href;
              return (
                <a
                  key={l.href}
                  href={l.href}
                  onMouseEnter={() => setHovered(l.href)}
                  className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive ? (dark ? "text-paper" : "text-ink") : dark ? "text-paper/60 hover:text-paper" : "text-ink-2 hover:text-ink"
                  }`}
                >
                  {pill === l.href && (
                    <motion.span
                      layoutId="nav-pill"
                      className={`absolute inset-0 rounded-full ${dark ? "bg-paper/10" : "bg-ink/[0.07]"}`}
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative">{l.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-dot"
                      className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-flame"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <GlowButton dark={dark} />
            <button
              type="button"
              className={`grid h-10 w-10 place-items-center rounded-full lg:hidden ${dark || open ? "bg-paper/10" : "bg-ink/5"}`}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-3 w-5">
                <motion.span
                  className={`absolute left-0 h-0.5 w-5 rounded ${dark || open ? "bg-paper" : "bg-ink"}`}
                  animate={open ? { top: 6, rotate: 45 } : { top: 0, rotate: 0 }}
                />
                <motion.span
                  className={`absolute left-0 h-0.5 rounded ${dark || open ? "bg-paper" : "bg-ink"}`}
                  animate={open ? { top: 6, rotate: -45, width: 20 } : { top: 12, rotate: 0, width: 14 }}
                />
              </span>
            </button>
          </div>

          {/* Scroll progress, tucked inside the capsule */}
          <motion.span
            aria-hidden="true"
            className="absolute bottom-0 left-6 right-6 h-[2px] origin-left rounded-full bg-flame"
            style={{ scaleX: progress }}
          />
        </motion.nav>
      </motion.header>

      {/* Mobile menu: full-screen overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            className="fixed inset-0 z-[45] flex flex-col bg-ink px-6 pb-10 pt-28 text-paper lg:hidden"
            initial={{ clipPath: "circle(0% at 92% 6%)" }}
            animate={{ clipPath: "circle(150% at 92% 6%)" }}
            exit={{ clipPath: "circle(0% at 92% 6%)" }}
            transition={{ duration: 0.6, ease }}
          >
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-flame/25 blur-3xl" />
            <motion.nav
              aria-label="Mobile"
              className="relative"
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } } }}
            >
              {links.map((l, k) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } } }}
                  className="group flex items-baseline gap-3 border-b border-paper/10 py-3.5"
                >
                  <span className="w-5 font-display text-xs font-bold tabular-nums text-flame">{String(k + 1).padStart(2, "0")}</span>
                  <span
                    className={`font-display text-2xl font-semibold transition-colors ${active === l.href ? "text-flame" : "group-hover:text-flame"}`}
                  >
                    {l.label}
                  </span>
                </motion.a>
              ))}
            </motion.nav>

            <motion.div
              className="relative mt-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
            >
              <a
                href={whatsappLink("Hi Qubex360, I'd like to discuss a project.")}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-full bg-flame py-4 text-center font-semibold text-white"
              >
                Chat on WhatsApp
              </a>
              <p className="mt-4 text-center text-sm text-paper/50">
                {site.phoneDisplay} · {site.hours}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
