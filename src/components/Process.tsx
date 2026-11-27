"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "motion/react";
import { process } from "@/lib/content";
import { SectionHead } from "./SectionHead";
import { Tilt, ease } from "./motion";

// Timing tags match what the FAQ already promises.
const meta = [
  { icon: "💬", when: "Day 1" },
  { icon: "📝", when: "Within a day" },
  { icon: "🛠️", when: "1–3 weeks" },
  { icon: "🚀", when: "Ongoing" },
];

function StepCard({ k, reached }: { k: number; reached: boolean }) {
  const p = process[k];
  const m = meta[k];
  return (
    <Tilt
      className={`group relative h-full overflow-hidden rounded-2xl border bg-paper p-3.5 transition-[border-color,box-shadow] duration-500 sm:rounded-3xl sm:p-7 ${
        reached ? "border-flame/40 shadow-xl shadow-flame/10" : "border-ink/10 shadow-sm"
      }`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-8 -right-1 font-display text-[6rem] font-extrabold leading-none text-transparent transition-colors duration-500 ${
          reached ? "[-webkit-text-stroke:2px_rgba(122,44,245,0.2)]" : "[-webkit-text-stroke:2px_rgba(10,26,63,0.06)]"
        }`}
      >
        {String(k + 1).padStart(2, "0")}
      </span>

      <div className="relative flex items-center justify-between gap-3">
        <span className="flex min-w-0 items-center gap-3">
        <span
          className={`grid h-9 w-9 place-items-center rounded-xl text-lg transition-all sm:h-12 sm:w-12 sm:rounded-2xl sm:text-2xl duration-500 group-hover:-rotate-6 group-hover:scale-110 ${
            reached ? "bg-flame/15" : "bg-paper-2"
          }`}
        >
          {m.icon}
        </span>
          {/* phones: title sits beside the icon */}
          <span className="font-display text-xl font-bold sm:hidden">{p.step}</span>
        </span>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors duration-500 ${
            reached ? "bg-ink text-paper" : "bg-paper-2 text-ink-2"
          }`}
        >
          {m.when}
        </span>
      </div>
      <h3 className="relative mt-8 hidden font-display text-3xl font-bold sm:block">{p.step}</h3>
      <p className="relative mt-1.5 max-w-[18rem] text-sm leading-snug text-ink-2 sm:mt-3 sm:text-base">{p.text}</p>
    </Tilt>
  );
}

function Node({ k, reached }: { k: number; reached: boolean }) {
  return (
    <span className="relative grid h-9 w-9 place-items-center sm:h-11 sm:w-11">
      {reached && (
        <motion.span
          className="absolute inset-0 rounded-full bg-flame/30"
          initial={{ scale: 0.6, opacity: 1 }}
          animate={{ scale: 1.8, opacity: 0 }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
        />
      )}
      <motion.span
        className="relative grid h-9 w-9 place-items-center rounded-full border-2 font-display text-sm font-bold sm:h-11 sm:w-11"
        animate={
          reached
            ? { backgroundColor: "#7a2cf5", borderColor: "#7a2cf5", color: "#ffffff", scale: 1.08 }
            : { backgroundColor: "#f7f7fc", borderColor: "rgba(10,26,63,0.2)", color: "rgba(10,26,63,0.5)", scale: 1 }
        }
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        {k + 1}
      </motion.span>
    </span>
  );
}

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 70%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const [reachedCount, setReachedCount] = useState(0);

  useMotionValueEvent(progress, "change", (v) => {
    // Node k lights when the line gets to it (nodes sit at 0, 1/3, 2/3, 1 along the line)
    const n = process.filter((_, k) => v >= (k / (process.length - 1)) * 0.96 + 0.02).length;
    setReachedCount(n);
  });

  const reached = reduce ? process.length : reachedCount;
  const drawn = reduce ? 1 : progress;

  return (
    <section id="process" className="relative overflow-hidden py-12 sm:py-20 lg:py-14">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-flame/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead
          eyebrow="How we work"
          title="Four steps. *Zero* guesswork."
          text="You always know what's happening, what it costs and when it'll be ready."
        />

        <div ref={ref} className="relative mt-5 sm:mt-10 lg:mt-8">
          {/* Desktop: wavy line across the top, through each node */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 hidden h-[88px] w-full lg:block"
            viewBox="0 0 1000 88"
            preserveAspectRatio="none"
          >
            <path
              d="M 125 44 C 210 -6, 290 94, 375 44 S 540 -6, 625 44 S 790 94, 875 44"
              fill="none"
              stroke="rgba(10,26,63,0.12)"
              strokeWidth="2"
              strokeDasharray="6 8"
              vectorEffect="non-scaling-stroke"
            />
            <motion.path
              d="M 125 44 C 210 -6, 290 94, 375 44 S 540 -6, 625 44 S 790 94, 875 44"
              fill="none"
              stroke="#7a2cf5"
              strokeWidth="3.5"
              strokeLinecap="round"
              style={{ pathLength: drawn }}
            />
          </svg>

          {/* Mobile: vertical line on the left */}
          <span aria-hidden="true" className="absolute bottom-6 left-[17px] top-6 w-0.5 bg-ink/10 sm:left-[21px] lg:hidden">
            <motion.span className="block h-full w-full origin-top bg-flame" style={{ scaleY: drawn }} />
          </span>

          <ol className="relative grid gap-2 sm:gap-8 lg:grid-cols-4 lg:gap-6">
            {process.map((p, k) => (
              <motion.li
                key={p.step}
                className="flex gap-3 sm:gap-5 lg:flex-col lg:gap-0"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, delay: k * 0.1, ease }}
              >
                <div className="shrink-0 lg:flex lg:h-[88px] lg:items-center lg:justify-center">
                  <Node k={k} reached={k < reached} />
                </div>
                <div className="min-w-0 flex-1 lg:mt-4">
                  <StepCard k={k} reached={k < reached} />
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
