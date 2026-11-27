"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { marketing } from "@/lib/content";
import { whatsappLink } from "@/lib/site";
import { Magnetic, Reveal, SplitText, Stagger, StaggerItem, ease } from "./motion";

// ---- Funnel geometry (SVG units) ----
const CX = 200;
const TOP = 16;
const BOTTOM = 336;
const TIER_H = 72;
const GAP = 10;
const halfWidth = (y: number) => 184 - ((y - TOP) * 124) / (BOTTOM - TOP);
const tiers = [0, 1, 2, 3].map((k) => {
  const y0 = TOP + k * (TIER_H + GAP);
  const y1 = y0 + TIER_H;
  return { y0, y1, mid: (y0 + y1) / 2, hw0: halfWidth(y0), hw1: halfWidth(y1) };
});

// Each dot is a visitor. `u` = start position across the top (-1..1), `stop` = tier where they leave (3 = customer).
// Fixed values so server and client renders match.
const visitors = [
  { u: -0.85, stop: 0 }, { u: 0.4, stop: 1 }, { u: -0.2, stop: 3 }, { u: 0.9, stop: 0 },
  { u: -0.55, stop: 2 }, { u: 0.15, stop: 0 }, { u: 0.65, stop: 1 }, { u: -0.7, stop: 1 },
  { u: 0.3, stop: 3 }, { u: -0.35, stop: 0 }, { u: 0.75, stop: 2 }, { u: -0.95, stop: 0 },
  { u: 0.05, stop: 1 }, { u: 0.55, stop: 0 },
];

const toasts = [
  { icon: "💬", text: "New WhatsApp enquiry" },
  { icon: "📍", text: "Inbound call via Google Maps" },
  { icon: "🛒", text: "Order confirmed" },
  { icon: "📩", text: "Qualified lead from Meta Ads" },
];

function Visitor({ u, stop, i }: { u: number; stop: number; i: number }) {
  const customer = stop === 3;
  const t = tiers[stop];
  const x0 = CX + u * 170;
  const xIn = CX + u * t.hw0 * 0.7;
  const side = u < 0 ? -1 : 1;
  const xOut = customer ? CX : CX + side * (t.hw0 + 34);
  const yIn = customer ? BOTTOM + 6 : t.mid;
  const yOut = customer ? BOTTOM + 40 : t.mid + 14;
  const duration = 2.4 + stop * 0.5;
  const loop = { duration, delay: i * 0.42, repeat: Infinity, repeatDelay: 1.4, ease: "easeIn" as const };

  return (
    <motion.circle
      r={customer ? 5 : 3.5}
      fill={customer ? "#ffffff" : "#f7f7fc"}
      initial={{ cx: x0, cy: -6, opacity: 0 }}
      animate={{
        cx: [x0, xIn, xOut],
        cy: [-6, yIn, yOut],
        opacity: [0, 1, customer ? 1 : 0],
      }}
      transition={{ ...loop, times: [0, 0.78, 1] }}
    />
  );
}

function LiveToast() {
  const [k, setK] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setK((v) => (v + 1) % toasts.length), 2600);
    return () => clearInterval(id);
  }, []);
  const t = toasts[k];
  return (
    <div className="relative h-12">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={t.text}
          initial={{ y: 24, opacity: 0, scale: 0.95 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: -24, opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.45, ease }}
          className="absolute inset-x-0 mx-auto flex w-fit items-center gap-3 rounded-full border border-paper/10 bg-paper/10 py-2 pl-2 pr-5 text-sm text-paper backdrop-blur"
        >
          <span className="grid h-8 w-8 place-items-center rounded-full bg-flame text-base">{t.icon}</span>
          {t.text}
          <span className="text-xs text-paper/40">now</span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function Funnel() {
  const reduce = useReducedMotion();
  return (
    <div className="relative mx-auto w-full max-w-[12rem] overflow-hidden rounded-[1.5rem] sm:rounded-[2rem] sm:max-w-md lg:max-w-[20rem] border border-paper/10 bg-[#0c1530] p-4 text-paper shadow-2xl shadow-flame/10 sm:p-6">
      {/* soft glow + dot grid */}
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-flame/35 blur-3xl" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{ backgroundImage: "radial-gradient(#f7f7fc 1px, transparent 1px)", backgroundSize: "16px 16px" }}
      />

      <div className="relative flex items-center justify-between">
        <p className="font-display text-xs font-bold sm:text-lg">How marketing becomes sales</p>
        <span className="flex items-center gap-2 rounded-full bg-paper/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-paper/80">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Live
        </span>
      </div>

      <svg viewBox="-24 0 448 400" className="relative mt-2 w-full" role="img" aria-label="Sales funnel: reach, clicks, enquiries, customers">
        <defs>
          <linearGradient id="funnel-grad" x1="0" y1={TOP} x2="0" y2={BOTTOM} gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#1b2a6b" />
            <stop offset="0.5" stopColor="#7a2cf5" />
            <stop offset="1" stopColor="#fd7b03" />
          </linearGradient>
          <linearGradient id="funnel-shine" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#fff" stopOpacity="0.18" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Tiers */}
        {tiers.map((t, k) => {
          const d = `M${CX - t.hw0},${t.y0} L${CX + t.hw0},${t.y0} L${CX + t.hw1},${t.y1} L${CX - t.hw1},${t.y1} Z`;
          return (
            <motion.g
              key={k}
              initial={{ opacity: 0, scaleX: 0.3 }}
              whileInView={{ opacity: 1, scaleX: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.8, delay: 0.1 + k * 0.15, ease }}
              style={{ originX: "50%", originY: "50%", transformBox: "fill-box" }}
            >
              <path d={d} fill="url(#funnel-grad)" stroke="url(#funnel-grad)" strokeWidth="14" strokeLinejoin="round" />
              <path d={d} fill="url(#funnel-shine)" />
            </motion.g>
          );
        })}

        {/* Spout + landing pulse */}
        <rect x={CX - 22} y={BOTTOM + 2} width="44" height="20" rx="6" fill="#7a2cf5" />
        <motion.circle
          cx={CX}
          cy={BOTTOM + 44}
          fill="none"
          stroke="#7a2cf5"
          strokeWidth="2"
          initial={{ r: 6, opacity: 0.9 }}
          animate={{ r: [6, 26], opacity: [0.9, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
        />
        <circle cx={CX} cy={BOTTOM + 44} r="7" fill="#7a2cf5" />

        {/* Visitors */}
        {!reduce && visitors.map((v, i) => <Visitor key={i} u={v.u} stop={v.stop} i={i} />)}

        {/* Labels */}
        {tiers.map((t, k) => {
          const f = marketing.funnel[k];
          return (
            <motion.g
              key={f.label}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: 0.5 + k * 0.15, ease }}
            >
              <text x={CX} y={t.mid - 3} textAnchor="middle" className="fill-paper font-display text-[20px] font-bold">
                {f.label}
              </text>
              <text x={CX} y={t.mid + 17} textAnchor="middle" className="fill-paper/60 text-[11px]">
                {f.text}
              </text>
              <text x={CX - (t.hw0 + t.hw1) / 2 - 16} y={t.mid + 5} textAnchor="end" className="fill-paper/40 font-display text-[12px] font-bold">
                {String(k + 1).padStart(2, "0")}
              </text>
            </motion.g>
          );
        })}
      </svg>

      <div className="relative mt-2 hidden sm:block">
        <LiveToast />
      </div>
    </div>
  );
}

export function Marketing() {

  return (
    <section id="marketing" className="relative overflow-hidden border-y border-paper/5 bg-[#070d22] py-8 text-paper sm:py-16 lg:py-8">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-1/3 h-[30rem] w-[30rem] rounded-full bg-flame/20 blur-[130px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-20 h-[26rem] w-[26rem] rounded-full bg-sky-500/10 blur-[120px]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.05] [mask-image:radial-gradient(ellipse_at_50%_40%,black_20%,transparent_70%)]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(247,247,252,1) 1px, transparent 1px), linear-gradient(90deg, rgba(247,247,252,1) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-3 sm:gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <Reveal y={16}>
              <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#b18cff] sm:mb-4">
                <span className="h-px w-8 bg-flame" />
                Digital marketing
              </p>
            </Reveal>
            <SplitText
              text="Marketing built to *convert.*"
              highlightClassName="text-brand"
              className="font-display text-[2rem] font-extrabold leading-[1.02] tracking-tight sm:text-5xl"
            />
          </div>
          <Reveal delay={0.25} className="md:col-span-5">
            <p className="text-sm leading-relaxed text-paper/70 sm:text-lg">
              We plan, run and optimise campaigns across Meta, Google and WhatsApp, with clear tracking so you can see
              exactly what every rupee returns.
            </p>
          </Reveal>
        </div>

        <div className="mt-4 grid items-center gap-3 sm:mt-8 sm:gap-8 lg:mt-6 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <Funnel />
          </Reveal>

          <Stagger className="grid grid-cols-2 gap-2 sm:gap-3 lg:col-span-7">
            {marketing.channels.map((c) => (
              <StaggerItem key={c.title}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="group h-full rounded-2xl border border-paper/10 bg-paper/[0.04] px-2.5 py-2 backdrop-blur-sm lg:!p-4 transition-colors duration-300 hover:border-flame/60 hover:bg-paper/[0.08] sm:rounded-3xl sm:p-5"
                >
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-paper/10 text-base sm:h-9 sm:w-9 sm:rounded-xl sm:text-lg ring-1 ring-paper/10 transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
                      {c.icon}
                    </span>
                    <h3 className="font-display text-sm font-bold leading-tight sm:text-lg">{c.title}</h3>
                  </div>
                  <p className="mt-2 hidden text-sm leading-snug text-paper/60 sm:block transition-colors duration-300 group-hover:text-paper/80">{c.text}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        <Reveal className="mt-3 sm:mt-6">
          <div className="flex flex-col gap-3 rounded-[1.75rem] border border-paper/10 bg-gradient-to-r from-flame/15 via-paper/[0.04] to-paper/[0.04] p-4 text-paper sm:gap-6 sm:px-8 sm:py-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="font-display text-base font-bold sm:text-2xl">What you get every month</p>
              <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs sm:mt-3 sm:flex sm:flex-wrap sm:gap-x-6 sm:gap-y-2 sm:text-base">
                {marketing.monthly.map((m) => (
                  <li key={m} className="flex items-center gap-1.5 text-paper/80 sm:gap-2.5">
                    <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-flame text-[9px] text-white sm:h-5 sm:w-5 sm:text-[10px]">✓</span>
                    {m}
                  </li>
                ))}
              </ul>
            </div>
            <Magnetic className="block shrink-0">
              <a
                href={whatsappLink("Hi Qubex360, I'd like to plan a marketing campaign for my business.")}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-brand px-7 py-2.5 font-semibold text-white sm:py-4 lg:w-auto"
              >
                <span className="absolute inset-0 -translate-x-full bg-paper transition-transform duration-500 ease-out group-hover:translate-x-0" />
                <span className="relative transition-colors duration-500 group-hover:text-ink">Plan my campaign</span>
                <span aria-hidden="true" className="relative transition duration-500 group-hover:translate-x-1 group-hover:text-ink">→</span>
              </a>
            </Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
