"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { Reveal, SplitText, ease } from "./motion";
import { LogoMark } from "./Logo";

const values = [
  { icon: "🤝", title: "Straight talk", text: "A fixed quote before we start. No hidden costs, no surprise bills later." },
  { icon: "🔑", title: "It's all yours", text: "Your code, your domain, your data. You own everything we build for you." },
  { icon: "💬", title: "We pick up", text: "Questions answered on WhatsApp, usually within a couple of hours." },
  { icon: "⚡", title: "Built to last", text: "Fast, modern technology that won't need replacing next year." },
];

function useIsDesktop() {
  const [is, setIs] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setIs(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return is;
}

/* ---------------- 3D coin ---------------- */

function Coin() {
  const ringText = "QUBEX360 • BUILT IN GUWAHATI • ";
  const reduce = useReducedMotion();
  const layers = Array.from({ length: 9 }, (_, i) => i - 4); // edge thickness

  return (
    <div className="relative h-20 w-20 shrink-0 sm:h-40 sm:w-40" aria-hidden="true">
      {/* circular text, spinning flat */}
      <motion.svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}>
        <defs>
          <path id="badge-circle" d="M100,100 m-84,0 a84,84 0 1,1 168,0 a84,84 0 1,1 -168,0" />
        </defs>
        <text className="fill-ink font-display text-[15px] font-bold tracking-[0.28em]">
          <textPath href="#badge-circle" textLength="524" lengthAdjust="spacing">
            {ringText}
          </textPath>
        </text>
      </motion.svg>

      {/* coin, turning in 3D */}
      <div className="absolute inset-0 grid place-items-center" style={{ perspective: 600 }}>
        <motion.div
          className="relative h-12 w-12 sm:h-24 sm:w-24"
          style={{ transformStyle: "preserve-3d" }}
          animate={reduce ? undefined : { rotateY: 360 }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
        >
          {layers.map((z) => (
            <span key={z} className="absolute inset-0 rounded-full bg-[#4c12b8]" style={{ transform: `translateZ(${z}px)` }} />
          ))}
          <span
            className="absolute inset-0 grid place-items-center rounded-full bg-gradient-to-br from-[#9b5cff] to-flame font-display text-sm font-extrabold text-white shadow-inner sm:text-2xl [backface-visibility:hidden]"
            style={{ transform: "translateZ(5px)" }}
          >
            360°
          </span>
          <span
            className="absolute inset-0 grid place-items-center rounded-full bg-gradient-to-br from-ink to-[#24306a] [backface-visibility:hidden]"
            style={{ transform: "rotateY(180deg) translateZ(5px)" }}
          >
            <LogoMark className="h-9 w-9 sm:h-14 sm:w-14" />
          </span>
        </motion.div>
      </div>
    </div>
  );
}

/* ---------------- value cards: a deck that fans out ---------------- */

function ValueCard({ v, k, t, fan }: { v: (typeof values)[number]; k: number; t: MotionValue<number>; fan: boolean }) {
  const off = k - 1.5; // -1.5 .. 1.5
  const x = useTransform(t, (p) => (fan ? `${-off * 104 * (1 - p)}%` : "0%"));
  const y = useTransform(t, (p) => (fan ? Math.abs(off) * 14 * (1 - p) : 0));
  const rotateZ = useTransform(t, (p) => (fan ? off * 7 * (1 - p) : 0));
  const rotateY = useTransform(t, (p) => (fan ? -off * 18 * (1 - p) : 0));

  return (
    <motion.li style={{ x, y, rotateZ, rotateY, zIndex: 10 - Math.abs(Math.round(off)), transformPerspective: 1000 }}>
      <motion.div
        whileHover={{ y: -10, rotateX: 8, scale: 1.02 }}
        transition={{ type: "spring", stiffness: 300, damping: 18 }}
        style={{ transformPerspective: 900 }}
        className="group relative h-full overflow-hidden rounded-2xl border border-ink/10 bg-paper p-3.5 shadow-lg sm:rounded-3xl sm:p-6 lg:p-5 shadow-ink/10 transition-shadow duration-300 hover:shadow-2xl hover:shadow-ink/15"
      >
        <span
          aria-hidden="true"
          className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-flame/10 transition-transform duration-500 group-hover:scale-[2.2]"
        />
        <div className="relative flex items-center gap-2 sm:block">
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-paper-2 text-sm ring-1 ring-ink/10 transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110 sm:h-12 sm:w-12 sm:rounded-2xl sm:text-2xl">
            {v.icon}
          </span>
          <h3 className="font-display text-[15px] font-bold leading-tight sm:mt-5 sm:text-xl lg:mt-3">{v.title}</h3>
        </div>
        <p className="relative mt-1.5 text-xs leading-snug text-ink-2 sm:mt-2 sm:text-base sm:leading-relaxed">{v.text}</p>
      </motion.div>
    </motion.li>
  );
}

function ValueDeck() {
  const ref = useRef<HTMLUListElement>(null);
  const desktop = useIsDesktop();
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 95%", "start 45%"] });
  const t = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });
  const fan = desktop && !reduce;

  return (
    <ul ref={ref} className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-10 sm:gap-4 lg:mt-6 lg:grid-cols-4" style={{ transformStyle: "preserve-3d" }}>
      {values.map((v, k) => (
        <ValueCard key={v.title} v={v} k={k} t={t} fan={fan} />
      ))}
    </ul>
  );
}

/* ---------------- promise card with layered depth ---------------- */

function PromiseCard() {
  const ref = useRef<HTMLElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [8, -8]), { stiffness: 150, damping: 18 });
  const ry = useSpring(useTransform(px, [0, 1], [-10, 10]), { stiffness: 150, damping: 18 });

  return (
    <div className="pt-2" style={{ perspective: 1400 }}>
      <motion.figure
        ref={ref}
        initial={{ opacity: 0, y: 50, rotateX: 20 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.9, ease }}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse" || !ref.current) return;
          const r = ref.current.getBoundingClientRect();
          px.set((e.clientX - r.left) / r.width);
          py.set((e.clientY - r.top) / r.height);
        }}
        onPointerLeave={() => {
          px.set(0.5);
          py.set(0.5);
        }}
        className="relative rounded-[1.5rem] bg-ink px-5 py-4 text-paper shadow-2xl shadow-ink/30 sm:rounded-[2rem] sm:px-8 sm:py-6"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2rem]">
          <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-flame/25 blur-3xl" />
        </div>
        <span
          aria-hidden="true"
          className="absolute right-5 top-3 font-display text-[4rem] font-extrabold leading-[0.8] text-flame/40 sm:right-8 sm:top-4 sm:text-[6rem]"
          style={{ transform: "translateZ(70px)" }}
        >
          &ldquo;
        </span>
        <blockquote
          className="relative max-w-md pr-8 font-display text-lg font-bold leading-snug sm:pr-0 sm:text-2xl lg:text-xl"
          style={{ transform: "translateZ(45px)" }}
        >
          If we wouldn&apos;t use it for our own business, we won&apos;t build it for <span className="text-brand">yours.</span>
        </blockquote>
        <figcaption
          className="relative mt-2 flex items-center gap-3 text-xs uppercase sm:mt-4 tracking-[0.18em] text-paper/50"
          style={{ transform: "translateZ(25px)" }}
        >
          <span className="h-px w-8 bg-flame" />
          Our promise
        </figcaption>
      </motion.figure>
    </div>
  );
}

/* ---------------- section ---------------- */

export function About() {
  return (
    <section id="about" className="relative overflow-hidden border-y border-ink/15 bg-paper-2 py-10 sm:py-20 lg:py-12">
      <div className="grain pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-flame/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-4 sm:gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Heading + coin */}
          <div className="lg:col-span-6">
            <Reveal y={16}>
              <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-flame sm:mb-4">
                <span className="h-px w-8 bg-flame" />
                Why Qubex360
              </p>
            </Reveal>
            <SplitText
              text="Real people, real code, and *real* answers on WhatsApp."
              className="font-display text-[1.8rem] font-extrabold leading-[1.02] tracking-tight sm:text-5xl lg:text-[2.6rem]"
            />
            <div className="mt-3 flex items-center gap-4 sm:mt-8 sm:gap-6">
              <Coin />
              <Reveal delay={0.3}>
                <p className="max-w-[15rem] font-display text-base font-semibold leading-snug text-ink-2 sm:text-lg">
                  A small studio in Guwahati, working with businesses across Assam and India.
                </p>
              </Reveal>
            </div>
          </div>

          {/* Story */}
          <div className="space-y-3 text-sm leading-relaxed text-ink-2 sm:text-lg lg:col-span-6 lg:pt-2 lg:text-base">
            <Reveal delay={0.1}>
              <p>
                <span className="font-semibold text-ink">No call centres. No middlemen.</span> When you message us, you&apos;re
                talking to the person who&apos;ll actually design and build your website or software, not someone who
                hands it off to a team you&apos;ll never meet.
              </p>
            </Reveal>
            <Reveal delay={0.2} className="hidden sm:block">
              <p>
                We&apos;ve built websites, streaming platforms and business software, including work for one of Assam&apos;s
                entertainment channels. Whether it&apos;s a simple shop website or a full ERP, we build it the way we&apos;d
                want it built for our own business.
              </p>
            </Reveal>
            <Reveal delay={0.3} className="hidden sm:block">
              <p>And we&apos;ll be honest with you, even when that means telling you that you don&apos;t need something.</p>
            </Reveal>
            <PromiseCard />
          </div>
        </div>

        <ValueDeck />
      </div>
    </section>
  );
}
