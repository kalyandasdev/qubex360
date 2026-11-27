"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { site, whatsappLink } from "@/lib/site";
import { Magnetic, ease } from "./motion";
import { HeroVisual } from "./HeroVisual";

const cycle = ["Websites", "Mobile apps", "ERP software", "Logo design", "SEO", "Digital marketing"];

// Headline: two lines, one for tech and one for marketing.
// The tagline from the Qubex360 logo. One "line" that wraps naturally; `accent` lists the highlighted words.
const lines = [
  { words: ["A", "complete", "ecosystem", "for", "creativity,", "marketing", "and", "technology."], accent: [2, 7] },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % cycle.length), 2200);
    return () => clearInterval(t);
  }, []);

  // Scroll parallax
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const visualY = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  // Cursor: spotlight (pixels) + normalised position (-1..1) for the 3D scene
  const px = useMotionValue(-400);
  const py = useMotionValue(-400);
  const sx = useSpring(px, { stiffness: 80, damping: 20 });
  const sy = useSpring(py, { stiffness: 80, damping: 20 });
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${sx}px ${sy}px, rgba(122,44,245,0.14), transparent 60%)`;
  const nx = useMotionValue(0);
  const ny = useMotionValue(0);


  return (
    <section
      ref={ref}
      id="top"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-32 lg:pb-16"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        px.set(e.clientX - r.left);
        py.set(e.clientY - r.top);
        if (e.pointerType === "mouse") {
          nx.set(((e.clientX - r.left) / r.width) * 2 - 1);
          ny.set(((e.clientY - r.top) / r.height) * 2 - 1);
        }
      }}
      onPointerLeave={() => {
        nx.set(0);
        ny.set(0);
      }}
    >
      {/* Tech grid, faded at the edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_60%_40%,black_20%,transparent_70%)]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(10,26,63,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(10,26,63,0.07) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <motion.div className="pointer-events-none absolute inset-0" style={{ background: spotlight }} aria-hidden="true" />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-flame/15 blur-3xl"
        animate={{ x: [0, 60, -20, 0], y: [0, -40, 30, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6">
        {/* Text */}
        <motion.div style={{ y: contentY, opacity: fade }} className="lg:col-span-6">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="mb-6 inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-ink/15 bg-paper/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-ink-2 backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-flame opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-flame" />
            </span>
            <span className="sm:hidden">Guwahati</span>
            <span className="hidden sm:inline">{site.city}</span>
            <span className="text-ink/30">/</span>
            {/* All words share one grid cell, so the pill keeps a steady width; only the current word is shown. */}
            <span className="relative inline-grid h-4 overflow-hidden text-flame">
              {cycle.map((word, k) => (
                <motion.span
                  key={word}
                  aria-hidden={k !== i}
                  className="col-start-1 row-start-1 whitespace-nowrap"
                  initial={false}
                  animate={k === i ? { y: "0%", opacity: 1 } : { y: k === (i + cycle.length - 1) % cycle.length ? "-100%" : "100%", opacity: 0 }}
                  transition={{ duration: 0.45, ease }}
                >
                  {word}
                </motion.span>
              ))}
            </span>
          </motion.p>

          <motion.h1
            className="font-display text-[2.15rem] font-extrabold leading-[1.02] tracking-tight sm:text-[3.4rem] lg:text-[clamp(2.5rem,min(3.9vw,6.6vh),3.6rem)]"
            initial="hidden"
            animate="show"
            transition={{ staggerChildren: 0.08, delayChildren: 0.15 }}
            aria-label="A complete ecosystem for creativity, marketing and technology."
          >
            {lines.map((line, li) => (
              <span key={li} className="block">
                {line.words.map((w, k) => {
                  const accent = line.accent.includes(k);
                  return (
                    <span key={k} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] align-bottom">
                      <motion.span
                        className={`relative inline-block ${accent ? "text-brand" : ""}`}
                        variants={{
                          hidden: { y: "115%", rotate: 6 },
                          show: { y: "0%", rotate: 0, transition: { duration: 1, ease } },
                        }}
                      >
                        {w}
                        {accent && (
                          <svg viewBox="0 0 300 20" preserveAspectRatio="none" className="absolute -bottom-1 left-0 h-[0.18em] w-full">
                            <motion.path
                              d="M3 14 C 70 3, 160 3, 297 12"
                              fill="none"
                              stroke="#0a1a3f"
                              strokeWidth="5"
                              strokeLinecap="round"
                              initial={{ pathLength: 0 }}
                              animate={{ pathLength: 1 }}
                              transition={{ duration: 0.9, delay: 1.2, ease }}
                            />
                          </svg>
                        )}
                      </motion.span>
                      {k < line.words.length - 1 && " "}
                    </span>
                  );
                })}
              </span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-ink-2 [@media(min-width:1024px)_and_(max-height:860px)]:mt-5 [@media(min-width:1024px)_and_(max-height:860px)]:text-base"
          >
            We design logos and brands, build websites, mobile apps and business software, then bring the customers in with SEO, ads and social
            media. One team in Guwahati, from the first line of code to your first sale.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85, ease }}
            className="mt-9 flex flex-col gap-3 sm:flex-row [@media(min-width:1024px)_and_(max-height:860px)]:mt-6"
          >
            <Magnetic className="block">
              <a
                href={whatsappLink("Hi Qubex360, I'd like a quote for a project.")}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-brand px-7 py-4 font-semibold text-white shadow-lg shadow-flame/30 sm:w-auto"
              >
                <span className="absolute inset-0 -translate-x-full bg-ink transition-transform duration-500 ease-out group-hover:translate-x-0" />
                <span className="relative">Get a free quote on WhatsApp</span>
                <span aria-hidden="true" className="relative transition group-hover:translate-x-1">→</span>
              </a>
            </Magnetic>
            <Magnetic className="block">
              <a
                href="#work"
                className="inline-flex w-full items-center justify-center rounded-full border border-ink/20 bg-paper/60 px-7 py-4 font-semibold backdrop-blur transition hover:border-ink hover:bg-ink hover:text-paper sm:w-auto"
              >
                See our work
              </a>
            </Magnetic>
          </motion.div>

        </motion.div>

        {/* 3D tech + marketing scene */}
        <motion.div style={{ y: visualY }} className="mt-6 lg:col-span-6 lg:mt-0">
          <HeroVisual mx={nx} my={ny} />
        </motion.div>
      </div>
    </section>
  );
}
