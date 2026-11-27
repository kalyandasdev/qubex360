"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { services } from "@/lib/content";
import Link from "next/link";
import { whatsappLink } from "@/lib/site";
import { servicePageFor } from "@/lib/servicePages";
import { SectionHead } from "./SectionHead";
import { ease } from "./motion";

type Service = (typeof services)[number];

/* ------------------------------------------------------------------ */
/* A layer in an illustration. `z` at rest, `hz` when the card is      */
/* hovered, so the illustration "explodes" apart in 3D.                */
/* ------------------------------------------------------------------ */
function L({
  children,
  z,
  hz,
  open,
  className = "",
  style,
}: {
  children?: ReactNode;
  z: number;
  hz: number;
  open: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <motion.div
      className={`absolute ${className}`}
      style={{ ...style, transformStyle: "preserve-3d" }}
      initial={false}
      animate={{ z: open ? hz : z }}
      transition={{ type: "spring", stiffness: 160, damping: 18 }}
    >
      {children}
    </motion.div>
  );
}

/** Tilted 3D stage for an illustration. */
function Stage({ children, open }: { children: ReactNode; open: boolean }) {
  return (
    <div className="pointer-events-none relative h-52 w-full sm:h-60 lg:h-64" style={{ perspective: 900 }} aria-hidden="true">
      <motion.div
        className="absolute inset-0"
        style={{ transformStyle: "preserve-3d" }}
        initial={false}
        animate={{ rotateX: open ? 34 : 28, rotateZ: open ? -14 : -10, scale: open ? 1.04 : 1 }}
        transition={{ type: "spring", stiffness: 120, damping: 18 }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/* ---------------- illustrations ---------------- */

function WebArt({ open }: { open: boolean }) {
  return (
    <Stage open={open}>
      <L z={0} hz={0} open={open} className="left-[8%] top-[10%] h-[72%] w-[70%] rounded-2xl bg-paper/10 ring-1 ring-paper/15">
        <div className="h-full w-full rounded-2xl" style={{ backgroundImage: "radial-gradient(rgba(247,247,252,0.25) 1px, transparent 1px)", backgroundSize: "12px 12px" }} />
      </L>
      <L z={30} hz={70} open={open} className="left-[14%] top-[4%] h-[72%] w-[70%] overflow-hidden rounded-2xl bg-paper shadow-2xl">
        <div className="flex gap-1 px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-rose-400" />
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
        </div>
        <div className="mx-3 h-[42%] rounded-lg bg-gradient-to-br from-sky-400 via-flame to-orange-400" />
        <div className="mx-3 mt-2 h-2 w-2/3 rounded bg-ink/70" />
        <div className="mx-3 mt-1.5 h-2 w-1/2 rounded bg-ink/20" />
      </L>
      <L z={60} hz={130} open={open} className="right-[6%] top-[22%] h-[64%] w-[22%] rounded-xl border-4 border-ink bg-paper shadow-2xl">
        <div className="m-1.5 h-[40%] rounded bg-flame/80" />
        <div className="mx-1.5 h-1.5 rounded bg-ink/50" />
        <div className="mx-1.5 mt-1 h-1.5 w-2/3 rounded bg-ink/20" />
      </L>
      <L z={90} hz={180} open={open} className="left-[46%] top-[52%] text-3xl drop-shadow-lg">
        <span>🖱️</span>
      </L>
    </Stage>
  );
}

function ErpArt({ open }: { open: boolean }) {
  const bars = [40, 65, 50, 85, 70];
  return (
    <Stage open={open}>
      <L z={0} hz={0} open={open} className="left-[6%] top-[8%] h-[80%] w-[84%] rounded-2xl bg-ink shadow-2xl" />
      {[0, 1, 2].map((k) => (
        <L key={k} z={20} hz={60 + k * 25} open={open} className="top-[14%] h-[22%] w-[24%] rounded-xl bg-paper p-2 shadow-xl" style={{ left: `${12 + k * 27}%` }}>
          <div className="h-1.5 w-1/2 rounded bg-ink/30" />
          <div className={`mt-1.5 h-3 w-3/4 rounded ${k === 1 ? "bg-flame" : "bg-ink/80"}`} />
        </L>
      ))}
      <L z={15} hz={45} open={open} className="left-[12%] top-[44%] flex h-[38%] w-[52%] items-end gap-1.5 rounded-xl bg-paper/10 p-2.5">
        {bars.map((h, i) => (
          <motion.div
            key={i}
            className={`flex-1 rounded-t ${i === 3 ? "bg-flame" : "bg-paper/70"}`}
            initial={{ height: "10%" }}
            whileInView={{ height: `${h}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 + i * 0.08, ease }}
          />
        ))}
      </L>
      <L z={40} hz={110} open={open} className="left-[68%] top-[46%] grid h-[32%] w-[18%] place-items-center rounded-full bg-flame shadow-2xl">
        <motion.span className="text-2xl" animate={{ rotate: 360 }} transition={{ duration: 6, repeat: Infinity, ease: "linear" }}>
          ⚙️
        </motion.span>
      </L>
    </Stage>
  );
}

function SeoArt({ open }: { open: boolean }) {
  return (
    <Stage open={open}>
      <L z={0} hz={0} open={open} className="left-[8%] top-[6%] h-[84%] w-[80%] rounded-2xl bg-paper shadow-2xl ring-1 ring-ink/10" />
      <L z={20} hz={50} open={open} className="left-[14%] top-[12%] flex h-[14%] w-[68%] items-center gap-2 rounded-full border border-ink/15 bg-paper px-3 shadow-md">
        <span className="text-[10px]">🔍</span>
        <span className="h-1.5 w-1/2 rounded bg-ink/30" />
      </L>
      {[0, 1, 2].map((k) => (
        <L
          key={k}
          z={k === 0 ? 30 : 10}
          hz={k === 0 ? 140 : 10 - k * 10}
          open={open}
          className={`left-[14%] h-[17%] w-[68%] rounded-xl px-3 py-2 ${k === 0 ? "bg-flame shadow-2xl" : "bg-ink/5"}`}
          style={{ top: `${34 + k * 20}%` }}
        >
          <div className="flex items-center gap-1.5">
            {k === 0 && <span className="rounded bg-ink px-1 text-[8px] font-bold leading-3 text-paper">#1</span>}
            <span className={`h-2 w-1/2 rounded ${k === 0 ? "bg-paper" : "bg-blue-600/50"}`} />
          </div>
          <div className={`mt-1.5 h-1.5 w-3/4 rounded ${k === 0 ? "bg-paper/60" : "bg-ink/15"}`} />
        </L>
      ))}
      <L z={50} hz={170} open={open} className="right-[4%] top-[26%] grid h-12 w-12 place-items-center rounded-full bg-emerald-500 text-lg font-bold text-white shadow-xl">
        ↑
      </L>
    </Stage>
  );
}

function MarketingArt({ open }: { open: boolean }) {
  return (
    <Stage open={open}>
      <L z={0} hz={0} open={open} className="left-[30%] top-[2%] h-[94%] w-[36%] rounded-[1.4rem] border-[5px] border-ink bg-paper shadow-2xl">
        <div className="flex items-center gap-1.5 p-2">
          <span className="h-4 w-4 rounded-full bg-gradient-to-br from-flame to-orange-400" />
          <span className="h-1.5 w-1/2 rounded bg-ink/60" />
        </div>
        <div className="mx-2 h-[52%] rounded-lg bg-gradient-to-br from-sky-400 via-flame to-orange-400" />
        <div className="mx-2 mt-2 h-1.5 w-2/3 rounded bg-ink/30" />
      </L>
      <L z={40} hz={120} open={open} className="left-[6%] top-[20%] rounded-2xl bg-paper px-3 py-2 text-[11px] font-semibold shadow-xl">
        <span className="text-rose-500">♥</span> 1.2k likes
      </L>
      <L z={60} hz={150} open={open} className="right-[4%] top-[12%] rounded-full bg-ink px-3 py-1.5 text-[11px] font-semibold text-paper shadow-xl">
        Sponsored
      </L>
      <L z={80} hz={190} open={open} className="right-[10%] top-[58%] text-4xl drop-shadow-xl">
        📣
      </L>
      <L z={30} hz={90} open={open} className="left-[10%] top-[60%] rounded-2xl bg-ink px-3 py-2 text-[11px] font-semibold text-paper shadow-xl">
        💬 New lead
      </L>
    </Stage>
  );
}

function MobileArt({ open }: { open: boolean }) {
  return (
    <Stage open={open}>
      {/* Android phone (back) */}
      <L z={0} hz={10} open={open} className="left-[14%] top-[8%] h-[84%] w-[30%] rounded-[1.2rem] border-[5px] border-ink bg-paper shadow-2xl">
        <div className="mx-auto mt-1 h-1.5 w-1.5 rounded-full bg-ink/60" />
        <div className="mx-2 mt-2 h-[34%] rounded-lg bg-gradient-to-br from-emerald-300 to-teal-600" />
        <div className="mx-2 mt-2 grid grid-cols-3 gap-1">
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <span key={k} className="aspect-square rounded-md bg-ink/10" />
          ))}
        </div>
      </L>
      {/* iPhone (front) */}
      <L z={40} hz={110} open={open} className="left-[46%] top-[2%] h-[90%] w-[32%] rounded-[1.4rem] border-[5px] border-ink bg-paper shadow-2xl">
        <div className="mx-auto mt-1 h-2 w-8 rounded-full bg-ink" />
        <div className="mx-2 mt-2 h-[38%] rounded-lg bg-gradient-to-br from-sky-400 via-flame to-orange-400" />
        <div className="mx-2 mt-2 h-1.5 w-2/3 rounded bg-ink/60" />
        <div className="mx-2 mt-1 h-1.5 w-1/2 rounded bg-ink/20" />
        <div className="mx-2 mt-2 h-4 rounded-full bg-ink" />
      </L>
      <L z={70} hz={170} open={open} className="right-[4%] top-[12%] rounded-full bg-ink px-3 py-1.5 text-[11px] font-semibold text-paper shadow-xl">
        iOS
      </L>
      <L z={60} hz={150} open={open} className="left-[2%] top-[62%] rounded-full bg-emerald-500 px-3 py-1.5 text-[11px] font-semibold text-white shadow-xl">
        Android
      </L>
      <L z={90} hz={200} open={open} className="right-[6%] top-[56%] rounded-2xl bg-paper px-3 py-2 text-[11px] font-semibold text-ink shadow-xl">
        🔔 Order shipped
      </L>
    </Stage>
  );
}

function DesignArt({ open }: { open: boolean }) {
  const swatches = ["#0a91fc", "#7a2cf5", "#fd7b03", "#fdc300"];
  return (
    <Stage open={open}>
      {/* artboard */}
      <L z={0} hz={0} open={open} className="left-[8%] top-[6%] h-[86%] w-[78%] rounded-2xl bg-paper shadow-2xl ring-1 ring-ink/10">
        <div
          className="h-full w-full rounded-2xl"
          style={{ backgroundImage: "radial-gradient(rgba(10,26,63,0.12) 1px, transparent 1px)", backgroundSize: "12px 12px" }}
        />
      </L>
      {/* logo being designed */}
      <L z={40} hz={110} open={open} className="left-[24%] top-[18%] grid h-[46%] w-[34%] place-items-center rounded-2xl bg-ink shadow-xl">
        <span className="relative grid h-14 w-14 place-items-center">
          <span className="absolute inset-0 rounded-full border-[6px] border-[#7a2cf5] border-r-[#fd7b03] border-t-[#0a91fc]" />
          <span className="absolute -bottom-1 right-0 h-6 w-3 rotate-[-35deg] rounded-full bg-[#fdc300]" />
        </span>
      </L>
      {/* typography card */}
      <L z={60} hz={150} open={open} className="right-[6%] top-[12%] rounded-xl bg-paper px-3 py-2 shadow-xl">
        <span className="block font-display text-2xl font-extrabold leading-none text-ink">Aa</span>
        <span className="mt-1 block text-[9px] font-semibold text-ink/50">Brand font</span>
      </L>
      {/* colour swatches */}
      <L z={50} hz={130} open={open} className="left-[22%] top-[72%] flex gap-1.5 rounded-full bg-paper px-2.5 py-2 shadow-xl">
        {swatches.map((c) => (
          <span key={c} className="h-5 w-5 rounded-full ring-2 ring-paper" style={{ background: c }} />
        ))}
      </L>
      {/* pen tool */}
      <L z={90} hz={200} open={open} className="right-[16%] top-[52%] text-4xl drop-shadow-xl">
        🖋️
      </L>
    </Stage>
  );
}

export const serviceArt: Record<string, (p: { open: boolean }) => ReactNode> = {
  design: DesignArt,
  websites: WebArt,
  software: ErpArt,
  mobile: MobileArt,
  seo: SeoArt,
  marketing: MarketingArt,
};

/** The 3D illustration for one service (used on the service pages). */
export function ServiceIllustration({ id }: { id: string }) {
  const Art = serviceArt[id];
  return Art ? <Art open /> : null;
}

// Look per panel
const looks = [
  { bg: "bg-ink text-paper", sub: "text-paper/70", chip: "border-paper/20 text-paper/80", cta: "bg-flame text-white", bar: "bg-flame", icon: "🖥️" },
  { bg: "bg-[#1a2550] text-paper", sub: "text-paper/70", chip: "border-paper/20 text-paper/80", cta: "bg-flame text-white", bar: "bg-flame", icon: "⚙️" },
  { bg: "bg-gradient-to-br from-[#0a91fc] to-[#4c12b8] text-white", sub: "text-white/85", chip: "border-white/30 text-white", cta: "bg-ink text-paper", bar: "bg-ink", icon: "📱" },
  { bg: "bg-paper text-ink ring-1 ring-ink/10", sub: "text-ink-2", chip: "border-ink/15 text-ink-2", cta: "bg-ink text-paper", bar: "bg-flame", icon: "🔎" },
  { bg: "bg-brand text-white", sub: "text-white/85", chip: "border-white/30 text-white", cta: "bg-ink text-paper", bar: "bg-ink", icon: "📈" },
  { bg: "bg-gradient-to-br from-[#fdc300] to-[#fd7b03] text-ink", sub: "text-ink/80", chip: "border-ink/25 text-ink", cta: "bg-ink text-paper", bar: "bg-ink", icon: "🎨" },
];

const CYCLE_MS = 5500;

function PanelBody({ s, i, wide, compact = false }: { s: Service; i: number; wide: boolean; compact?: boolean }) {
  const look = looks[i];
  const Art = serviceArt[s.id];
  const page = servicePageFor(s.id);
  return (
    <motion.div
      key={s.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.15, ease }}
      className={`relative flex h-full flex-col ${wide ? "lg:flex-row lg:items-center lg:gap-8" : ""}`}
    >
      <div className={wide ? "lg:w-1/2" : ""}>
        {!compact && (
          <>
            <span className="font-display text-sm font-bold opacity-60">Service {s.no}</span>
            <h3 className="mt-2 font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl">{s.title}</h3>
          </>
        )}
        <p className={`leading-relaxed ${compact ? "text-sm sm:text-base" : "mt-3"} ${look.sub}`}>{s.blurb}</p>
        <ul className={`flex flex-wrap gap-2 ${compact ? "mt-3 sm:mt-5" : "mt-5"}`}>
          {s.points.map((p) => (
            <li key={p} className={`rounded-full border px-2.5 py-0.5 text-xs sm:px-3 sm:py-1 sm:text-sm ${look.chip}`}>
              {p}
            </li>
          ))}
        </ul>
        <div className={`flex flex-wrap items-center gap-x-5 gap-y-2 ${compact ? "mt-4 sm:mt-6" : "mt-6"}`}>
          <a
            href={whatsappLink(`Hi Qubex360, I'm interested in ${s.title.toLowerCase()}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-transform duration-300 hover:scale-105 ${look.cta}`}
          >
            Ask about this <span aria-hidden="true">→</span>
          </a>
          {page && (
            <Link href={`/services/${page.slug}`} className="text-sm font-semibold underline decoration-current/40 underline-offset-4 hover:decoration-current">
              Learn more
            </Link>
          )}
        </div>
      </div>
      <div className={`mt-6 ${wide ? "lg:mt-0 lg:flex-1" : ""} ${compact ? "hidden sm:block" : ""}`}>
        <Art open />
      </div>
    </motion.div>
  );
}

export function Services() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [cycleKey, setCycleKey] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });

  // Auto-advance while visible, until the visitor interacts
  useEffect(() => {
    if (paused || !inView) return;
    const id = setTimeout(() => {
      setActive((v) => (v + 1) % services.length);
      setCycleKey((k) => k + 1);
    }, CYCLE_MS);
    return () => clearTimeout(id);
  }, [paused, inView, active, cycleKey]);

  function choose(i: number) {
    setPaused(true);
    setActive(i);
  }

  return (
    <section id="services" className="relative overflow-hidden py-12 sm:py-20 lg:py-14">
      <div className="grain pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead
          eyebrow="What we do"
          title="Six ways we help your business *grow.*"
          text="Pick one service or let us handle the whole thing. Either way, you deal with one team that knows your business."
        />

        {/* Desktop: expanding panels */}
        <motion.div
          ref={ref}
          className="mt-8 hidden h-[28rem] gap-3 lg:flex"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease }}
        >
          {services.map((s, i) => {
            const look = looks[i];
            const isActive = active === i;
            return (
              <motion.div
                key={s.id}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                aria-label={s.title}
                onMouseEnter={() => choose(i)}
                onClick={() => choose(i)}
                onFocus={() => choose(i)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    choose(i);
                  }
                }}
                animate={{ flexGrow: isActive ? 9 : 1 }}
                transition={{ type: "spring", stiffness: 140, damping: 22 }}
                className={`relative min-w-0 basis-0 cursor-pointer overflow-hidden rounded-[2rem] shadow-xl shadow-ink/10 outline-none focus-visible:ring-4 focus-visible:ring-flame/40 ${look.bg}`}
              >
                <motion.span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-6 -right-2 font-display text-[7rem] font-extrabold leading-none"
                  animate={{ opacity: isActive ? 0.07 : 0 }}
                >
                  {s.no}
                </motion.span>

                {/* Collapsed state */}
                <motion.div
                  className="absolute inset-0 flex flex-col items-center justify-between py-8"
                  animate={{ opacity: isActive ? 0 : 1 }}
                  transition={{ duration: 0.25 }}
                  aria-hidden={isActive}
                >
                  <span className="font-display text-sm font-bold opacity-60">{s.no}</span>
                  <span className="whitespace-nowrap font-display text-xl font-bold [writing-mode:vertical-rl] rotate-180">{s.title}</span>
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-paper text-2xl shadow-md">{look.icon}</span>
                </motion.div>

                {/* Expanded state */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div className="absolute inset-0 p-8 xl:p-10" exit={{ opacity: 0, transition: { duration: 0.15 } }}>
                      <PanelBody s={s} i={i} wide />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Auto-play progress */}
                {isActive && !paused && (
                  <motion.span
                    key={cycleKey}
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 h-1 ${look.bar}`}
                    initial={{ width: "0%" }}
                    animate={{ width: inView ? "100%" : "0%" }}
                    transition={{ duration: CYCLE_MS / 1000, ease: "linear" }}
                  />
                )}
              </motion.div>
            );
          })}
        </motion.div>

        {/* Mobile / tablet: stacked accordion */}
        <div className="mt-5 space-y-1.5 sm:mt-8 sm:space-y-3 lg:hidden">
          {services.map((s, i) => {
            const look = looks[i];
            const isActive = active === i;
            return (
              <motion.div
                key={s.id}
                layout
                transition={{ layout: { duration: 0.45, ease } }}
                className={`overflow-hidden rounded-[1.75rem] shadow-lg shadow-ink/10 ${look.bg}`}
              >
                <motion.button
                  layout="position"
                  type="button"
                  aria-expanded={isActive}
                  onClick={() => choose(i)}
                  className="flex w-full items-center gap-3 px-4 py-2.5 text-left sm:gap-4 sm:p-5"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-paper text-lg shadow-sm sm:h-11 sm:w-11 sm:text-xl">{look.icon}</span>
                  <span className="min-w-0 flex-1">
                    <span className="hidden font-display text-xs font-bold opacity-60 sm:block">Service {s.no}</span>
                    <span className="block font-display text-base font-bold leading-tight sm:text-lg">{s.title}</span>
                  </span>
                  <motion.span animate={{ rotate: isActive ? 45 : 0 }} className="text-2xl leading-none">
                    +
                  </motion.span>
                </motion.button>
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      key="body"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-4 pb-4 sm:px-5 sm:pb-6"
                    >
                      <PanelBody s={s} i={i} wide={false} compact />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
