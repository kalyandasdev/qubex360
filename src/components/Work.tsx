"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { work } from "@/lib/content";
import { whatsappLink } from "@/lib/site";
import { SplitText, Tilt } from "./motion";

type Project = (typeof work)[number];

/** Social post mock for marketing projects. */
function SocialMock() {
  return (
    <div className="absolute bottom-0 left-1/2 h-32 w-40 -translate-x-1/2 translate-y-3 rounded-t-2xl bg-paper/95 p-2.5 shadow-2xl transition-all duration-500 ease-out group-hover:h-36 group-hover:translate-y-0">
      <div className="flex items-center gap-1.5">
        <span className="h-4 w-4 rounded-full bg-gradient-to-br from-flame to-fuchsia-500" />
        <span className="h-1.5 w-12 rounded bg-ink/70" />
      </div>
      <div className="mt-2 h-14 rounded-lg bg-gradient-to-br from-violet-300 to-fuchsia-400" />
      <div className="mt-2 flex items-center gap-2 text-[10px] leading-none text-ink/70">
        <span className="text-rose-500 transition-transform duration-300 group-hover:scale-150">♥</span>
        <span className="h-1.5 w-10 rounded bg-ink/20" />
        <span className="ml-auto rounded bg-flame px-1.5 py-1 font-semibold text-white">Ad</span>
      </div>
    </div>
  );
}

/** Search-result mock for Google Ads / SEO projects. */
function SearchMock() {
  return (
    <div className="absolute bottom-0 left-8 right-8 h-24 translate-y-2 rounded-t-xl bg-paper/95 px-4 pt-3 shadow-2xl transition-all duration-500 ease-out group-hover:h-32 group-hover:translate-y-0">
      <div className="flex h-6 items-center gap-2 rounded-full border border-ink/15 px-3">
        <span className="text-[10px] text-ink/50">🔍</span>
        <span className="h-1.5 w-24 rounded bg-ink/25" />
      </div>
      <div className="mt-2.5 space-y-1.5">
        <div className="flex items-center gap-1.5">
          <span className="rounded bg-ink px-1 text-[8px] font-bold leading-3 text-paper">Ad</span>
          <span className="h-2 w-1/2 rounded bg-blue-600/80" />
        </div>
        <div className="h-1.5 w-3/4 rounded bg-ink/20" />
        <div className="flex items-center gap-1.5 pt-1 opacity-0 transition-opacity delay-150 duration-500 group-hover:opacity-100">
          <span className="text-[10px]">📍</span>
          <span className="h-2 w-1/3 rounded bg-emerald-600/70" />
          <span className="text-[9px] text-amber-500">★★★★★</span>
        </div>
      </div>
    </div>
  );
}

function CardBody({ w, i }: { w: Project; i: number }) {
  return (
    <article className="flex h-full flex-col">
      <div className={`relative h-28 overflow-hidden bg-gradient-to-br sm:h-36 ${w.tone}`}>
        <span className="absolute left-5 top-4 font-display text-6xl font-extrabold text-black/15 transition-transform duration-700 group-hover:scale-125">
          {String(i + 1).padStart(2, "0")}
        </span>
        {/* Mock-ups (browser / social post / search result) in place of a screenshot. Swap for a real image later. */}
        {w.mock === "social" ? <SocialMock /> : w.mock === "search" ? <SearchMock /> : (
        <div className="absolute bottom-0 left-8 right-8 h-24 translate-y-2 rounded-t-xl bg-paper/95 shadow-2xl transition-all duration-500 ease-out group-hover:h-32 group-hover:translate-y-0">
          <div className="flex gap-1.5 px-3 py-2.5">
            <span className="h-2 w-2 rounded-full bg-rose-400/70" />
            <span className="h-2 w-2 rounded-full bg-amber-400/70" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
          </div>
          <div className="space-y-2 px-4">
            <div className="h-2.5 w-2/3 rounded bg-ink/80" />
            <div className="h-2 w-1/2 rounded bg-ink/20" />
            <div className="h-2 w-3/4 rounded bg-ink/20" />
            <div className="flex gap-2 pt-1 opacity-0 transition-opacity delay-150 duration-500 group-hover:opacity-100">
              <div className="h-6 w-14 rounded-md bg-flame/80" />
              <div className="h-6 w-10 rounded-md bg-ink/10" />
            </div>
          </div>
        </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-flame">{w.kind}</p>
        <h3 className="mt-1.5 font-display text-xl font-bold sm:mt-2 sm:text-2xl">{w.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-paper/70 sm:mt-3 sm:text-base">{w.text}</p>
        <ul className="mt-3 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2">
          {w.tags.map((t) => (
            <li key={t} className="rounded-full bg-paper/10 px-3 py-1 text-xs text-paper/80">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

const cardShell =
  "group relative flex flex-col overflow-hidden rounded-3xl border border-paper/15 bg-[#131d3c] shadow-2xl shadow-black/60 transition-colors duration-500 hover:border-flame/60";

function MoreLink() {
  return (
    <p className="text-center text-paper/70">
      Have a project in mind?{" "}
      <a
        href={whatsappLink("Hi Qubex360, I have a project in mind.")}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-paper underline decoration-flame decoration-2 underline-offset-4 transition-colors hover:text-flame"
      >
        Let&apos;s talk
      </a>
    </p>
  );
}

const filters = [
  { key: "all", label: "All" },
  { key: "web", label: "Websites" },
  { key: "software", label: "Software" },
  { key: "marketing", label: "Marketing" },
] as const;
type FilterKey = (typeof filters)[number]["key"];

function category(w: Project): FilterKey {
  if (w.kind.startsWith("Digital marketing")) return "marketing";
  if (w.kind.startsWith("ERP") || w.kind.startsWith("Web app")) return "software";
  return "web";
}

const AUTO_MS = 4500;

/** Shortest signed distance on a loop of n items, e.g. -1 for the card just left of centre. */
function circular(d: number, n: number) {
  const half = Math.floor(n / 2);
  return ((((d + half) % n) + n) % n) - half;
}

/** Card width in px, from the container width (so the spread fits every screen). */
function useCardWidth(ref: React.RefObject<HTMLDivElement | null>) {
  const [w, setW] = useState(380);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width < 640 ? Math.min(330, e.contentRect.width * 0.84) : Math.min(400, Math.max(260, e.contentRect.width * 0.32))));
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return w;
}

function CoverCard({
  w,
  number,
  d,
  cardW,
  onPick,
}: {
  w: Project;
  number: number;
  d: number; // distance from the active card (negative = left)
  cardW: number;
  onPick: () => void;
}) {
  const a = Math.abs(d);
  const hidden = a > 3;
  const active = d === 0;
  return (
    <motion.div
      className="absolute left-1/2 top-0"
      style={{ width: cardW, marginLeft: -cardW / 2, zIndex: 50 - a, transformStyle: "preserve-3d" }}
      initial={false}
      animate={{
        x: d * cardW * 0.62,
        z: -a * 170,
        rotateY: Math.max(-55, Math.min(55, -d * 38)),
        scale: active ? 1 : 0.92,
        opacity: hidden ? 0 : active ? 1 : 1 - a * 0.22,
      }}
      transition={{ type: "spring", stiffness: 160, damping: 22 }}
      aria-hidden={!active}
    >
      <div
        onClick={active ? undefined : onPick}
        className={`${active ? "" : "cursor-pointer"} ${hidden ? "pointer-events-none" : ""}`}
      >
        {active ? (
          <Tilt className={cardShell}>
            <CardBody w={w} i={number} />
          </Tilt>
        ) : (
          <div className={`${cardShell} brightness-[0.6]`}>
            <CardBody w={w} i={number} />
          </div>
        )}
      </div>
      {/* Reflection */}
      <div
        aria-hidden="true"
        className="hidden"
        style={{ opacity: active ? 1 : 0.4 }}
      />
    </motion.div>
  );
}

export function Work() {
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<FilterKey>("all");
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardW = useCardWidth(stageRef);
  const inView = useInView(stageRef, { amount: 0.4 });

  const list = work
    .map((w, i) => ({ w, number: i }))
    .filter(({ w }) => filter === "all" || category(w) === filter);
  const n = list.length;
  const current = Math.min(index, n - 1);

  const go = useCallback(
    (to: number) => {
      setIndex(((to % n) + n) % n);
    },
    [n],
  );

  // Auto-advance until the visitor interacts
  useEffect(() => {
    if (paused || !inView || reduce || n < 2) return;
    const id = setTimeout(() => go(current + 1), AUTO_MS);
    return () => clearTimeout(id);
  }, [paused, inView, reduce, n, current, go]);

  function user(fn: () => void) {
    setPaused(true);
    fn();
  }

  return (
    <section id="work" className="relative overflow-hidden bg-ink py-12 text-paper sm:py-20 lg:py-12">
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-1/4 h-[28rem] w-[28rem] rounded-full bg-flame/15 blur-[120px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 bottom-0 h-[24rem] w-[24rem] rounded-full bg-sky-400/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-4 sm:gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#b18cff] sm:mb-4">
              <span className="h-px w-8 bg-flame" />
              Selected work
            </p>
            <SplitText
              text="Things we've built and *shipped.*"
              className="font-display text-[2rem] font-extrabold leading-[1.02] tracking-tight sm:text-5xl"
            />
          </div>

          {/* Filter tabs */}
          <div className="flex shrink-0 flex-wrap gap-2 lg:flex-nowrap" role="tablist" aria-label="Filter projects">
            {filters.map((f) => {
              const on = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() =>
                    user(() => {
                      setFilter(f.key);
                      setIndex(0);
                    })
                  }
                  className={`relative rounded-full px-3 py-1.5 text-sm font-semibold sm:px-4 sm:py-2 transition-colors ${on ? "text-ink" : "text-paper/70 hover:text-paper"}`}
                >
                  {on && (
                    <motion.span
                      layoutId="work-filter"
                      className="absolute inset-0 rounded-full bg-paper"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative">{f.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Coverflow stage */}
        <motion.div
          ref={stageRef}
          className="relative mt-5 h-[23rem] touch-pan-y select-none outline-none sm:mt-8 sm:h-[26rem]"
          style={{ perspective: 1400 }}
          tabIndex={0}
          aria-roledescription="carousel"
          aria-label="Projects"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") user(() => go(current + 1));
            if (e.key === "ArrowLeft") user(() => go(current - 1));
          }}
          onMouseEnter={() => setPaused(true)}
          onPanEnd={(_, info) => {
            if (info.offset.x < -50) user(() => go(current + 1));
            else if (info.offset.x > 50) user(() => go(current - 1));
          }}
        >
          <div className="absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
            {list.map(({ w, number }, k) => (
              <CoverCard
                key={w.title}
                w={w}
                number={number}
                d={circular(k - current, n)}
                cardW={cardW}
                onPick={() => user(() => go(k))}
              />
            ))}
          </div>
        </motion.div>

        {/* Controls */}
        <div className="mt-2 flex items-center justify-center gap-5">
          <button
            type="button"
            aria-label="Previous project"
            onClick={() => user(() => go(current - 1))}
            className="grid h-10 w-10 place-items-center rounded-full border border-paper/20 text-lg sm:h-12 sm:w-12 transition-colors hover:border-flame hover:bg-flame"
          >
            ←
          </button>
          <div className="flex items-center gap-2" aria-hidden="true">
            {list.map(({ w }, k) => (
              <button
                key={w.title}
                type="button"
                tabIndex={-1}
                onClick={() => user(() => go(k))}
                className={`h-1.5 rounded-full transition-all duration-300 ${k === current ? "w-8 bg-flame" : "w-1.5 bg-paper/25 hover:bg-paper/50"}`}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label="Next project"
            onClick={() => user(() => go(current + 1))}
            className="grid h-10 w-10 place-items-center rounded-full border border-paper/20 text-lg sm:h-12 sm:w-12 transition-colors hover:border-flame hover:bg-flame"
          >
            →
          </button>
        </div>
        <p className="mt-2 text-center font-display text-sm font-bold tabular-nums" aria-live="polite">
          <span className="text-flame">{String(current + 1).padStart(2, "0")}</span>
          <span className="text-paper/40"> / {String(n).padStart(2, "0")}</span>
        </p>

        <div className="mt-3 sm:mt-4">
          <MoreLink />
        </div>
      </div>
    </section>
  );
}
