"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useSpring, useTransform, type MotionValue } from "motion/react";
import { ease } from "./motion";

/* ------------------------------------------------------------------ */
/* Pieces of the scene. Everything is decorative (aria-hidden).        */
/* ------------------------------------------------------------------ */

const code = [
  [["k", "export default function "], ["f", "Store"], ["p", "() {"]],
  [["p", "  const "], ["v", "leads"], ["p", " = "], ["f", "useLeads"], ["p", "();"]],
  [["p", "  return ("]],
  [["p", "    <"], ["f", "Shop"], ["a", " seo"], ["p", "="], ["s", '"page-1"']],
  [["a", "      ads"], ["p", "={"], ["v", "meta"], ["p", "} "], ["a", "fast"], ["p", " />"]],
  [["p", "  );"]],
  [["p", "}"]],
] as const;

const tone: Record<string, string> = {
  k: "text-[#ffa24d]",
  f: "text-[#7dd3fc]",
  v: "text-[#fde68a]",
  a: "text-[#c4b5fd]",
  s: "text-[#86efac]",
  p: "text-paper/70",
};

function CodeWindow() {
  return (
    <div className="w-[380px] overflow-hidden rounded-2xl border border-paper/10 bg-[#0c1530] shadow-2xl shadow-ink/40">
      <div className="flex items-center gap-2 border-b border-paper/10 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        <span className="ml-3 rounded-md bg-paper/10 px-2.5 py-1 font-mono text-[11px] text-paper/70">app/store.tsx</span>
      </div>
      <div className="space-y-1.5 px-4 py-4 font-mono text-[12.5px] leading-5">
        {code.map((line, i) => (
          <div key={i} className="flex gap-4">
            <span className="w-4 select-none text-right text-paper/25">{i + 1}</span>
            <motion.span
              className="inline-block overflow-hidden whitespace-pre"
              initial={{ width: 0 }}
              animate={{ width: "auto" }}
              transition={{ duration: 0.5, delay: 0.6 + i * 0.35, ease: "linear" }}
            >
              {line.map(([t, txt], j) => (
                <span key={j} className={tone[t]}>
                  {txt}
                </span>
              ))}
            </motion.span>
            {i === code.length - 1 && (
              <motion.span
                className="-ml-3 inline-block h-4 w-[7px] bg-flame"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
            )}
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-paper/10 px-4 py-2 font-mono text-[10px] text-paper/45">
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Deployed
        </span>
        <span>Lighthouse 100</span>
      </div>
    </div>
  );
}

function Phone() {
  const [likes, setLikes] = useState(1204);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setLikes((v) => v + 1 + Math.floor(Math.random() * 3)), 900);
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <div className="w-[190px] rounded-[2.2rem] border-[6px] border-ink bg-ink p-1 shadow-2xl shadow-ink/50">
      <div className="overflow-hidden rounded-[1.7rem] bg-paper">
        <div className="mx-auto mt-2 h-4 w-16 rounded-full bg-ink" />
        <div className="flex items-center gap-2 px-3 pb-2 pt-3">
          <span className="h-7 w-7 rounded-full bg-gradient-to-br from-flame via-fuchsia-500 to-amber-400 p-[2px]">
            <span className="block h-full w-full rounded-full border-2 border-paper bg-ink" />
          </span>
          <span className="leading-tight">
            <span className="block text-[11px] font-semibold">your.brand</span>
            <span className="block text-[9px] text-muted">Sponsored</span>
          </span>
          <span className="ml-auto text-xs text-muted">•••</span>
        </div>
        <div className="relative grid h-36 place-items-center overflow-hidden bg-gradient-to-br from-sky-400 via-flame to-orange-400">
          <motion.div
            className="h-16 w-16 rounded-2xl bg-paper/90 shadow-xl"
            animate={{ rotate: [0, 8, -6, 0], y: [0, -6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />
          <span className="absolute bottom-2 left-2 rounded-md bg-ink/70 px-1.5 py-0.5 text-[9px] font-semibold text-paper">−20% today</span>
        </div>
        <div className="flex items-center gap-3 px-3 pt-2 text-[15px]">
          <motion.span key={likes} initial={{ scale: 1.4 }} animate={{ scale: 1 }} className="text-rose-500">
            ♥
          </motion.span>
          <span>💬</span>
          <span>↗</span>
        </div>
        <p className="px-3 pt-1 text-[10px] font-semibold tabular-nums">{likes.toLocaleString("en-IN")} likes</p>
        <div className="px-3 pb-4 pt-2">
          <div className="rounded-lg bg-ink py-1.5 text-center text-[10px] font-semibold text-paper">Shop now</div>
        </div>
      </div>
    </div>
  );
}

function ChartCard() {
  return (
    <div className="w-[230px] rounded-2xl border border-ink/10 bg-paper/90 p-4 shadow-xl shadow-ink/15 backdrop-blur">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-muted">Enquiries</span>
        <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">↑ growing</span>
      </div>
      <svg viewBox="0 0 200 80" className="mt-3 h-20 w-full overflow-visible">
        <defs>
          <linearGradient id="hv-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7a2cf5" stopOpacity="0.35" />
            <stop offset="1" stopColor="#7a2cf5" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d="M0 70 C 25 66, 35 58, 55 60 S 90 44, 110 46 S 145 26, 165 22 S 190 10, 200 6 L 200 80 L 0 80 Z"
          fill="url(#hv-area)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.8 }}
        />
        <motion.path
          d="M0 70 C 25 66, 35 58, 55 60 S 90 44, 110 46 S 145 26, 165 22 S 190 10, 200 6"
          fill="none"
          stroke="#7a2cf5"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.9, duration: 1.4, ease }}
        />
        <motion.circle
          cx="200"
          cy="6"
          r="5"
          fill="#7a2cf5"
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.4, 1] }}
          transition={{ delay: 2.2, duration: 0.5 }}
        />
      </svg>
      <div className="mt-2 flex justify-between text-[9px] text-muted">
        <span>Jan</span>
        <span>Mar</span>
        <span>May</span>
        <span>Jul</span>
      </div>
    </div>
  );
}

function SearchCard() {
  return (
    <div className="w-[250px] rounded-2xl border border-ink/10 bg-paper p-3.5 shadow-xl shadow-ink/15">
      <div className="flex items-center gap-2 rounded-full border border-ink/15 px-3 py-1.5 text-[11px] text-ink-2">
        <span>🔍</span>
        <span className="truncate">web design guwahati</span>
      </div>
      <div className="mt-3 space-y-1">
        <div className="flex items-center gap-1.5 text-[10px] text-muted">
          <span className="rounded bg-ink px-1 font-bold text-paper">#1</span> yourbusiness.in
        </div>
        <div className="text-[13px] font-semibold text-blue-700">Your Business · Official Site</div>
        <div className="h-1.5 w-11/12 rounded bg-ink/10" />
        <div className="h-1.5 w-2/3 rounded bg-ink/10" />
      </div>
    </div>
  );
}

/** Mobile app build: Android & iOS bars fill, then go live. */
function AppCard() {
  const stores = [
    {
      name: "Google Play",
      icon: (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5">
          <path d="M5 3.5v17l9-8.5z" fill="#0a91fc" />
          <path d="M5 3.5l9 8.5 3-2.8L7.2 3.2C6.4 2.8 5.6 2.9 5 3.5z" fill="#34d399" />
          <path d="M5 20.5l9-8.5 3 2.8-9.8 6c-.8.4-1.6.3-2.2-.3z" fill="#f43f5e" />
          <path d="M17 9.2l2.6 1.5c1 .6 1 2 0 2.6L17 14.8 14 12z" fill="#fdc300" />
        </svg>
      ),
      tint: "bg-emerald-50",
      delay: 1.4,
    },
    {
      name: "App Store",
      icon: <span className="text-[11px] font-black leading-none text-white">A</span>,
      tint: "bg-gradient-to-br from-sky-400 to-blue-600",
      delay: 1.9,
    },
  ];
  return (
    <div className="w-[180px] rounded-2xl border border-ink/10 bg-paper p-3 shadow-2xl shadow-ink/25">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-muted">📱 Mobile app</span>
        <span className="rounded-full bg-ink px-2 py-0.5 font-mono text-[9px] font-semibold text-paper">v1.0</span>
      </div>
      <div className="mt-3 space-y-2.5">
        {stores.map((st) => (
          <div key={st.name} className="flex items-center gap-2">
            <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-md ${st.tint}`}>{st.icon}</span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between text-[10px] font-semibold text-ink">
                <span>{st.name}</span>
                <motion.span
                  className="rounded-full bg-emerald-100 px-1.5 text-[9px] text-emerald-700"
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: st.delay + 1.1, duration: 0.3 }}
                >
                  ✓ Live
                </motion.span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-ink/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-sky-400 via-flame to-orange-400"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ delay: st.delay, duration: 1.1, ease }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-2.5 text-[9px] text-muted">Flutter · iOS + Android</p>
    </div>
  );
}

const leads = [
  { icon: "📩", text: "Qualified lead from Meta Ads" },
  { icon: "🛒", text: "Order confirmed" },
  { icon: "📍", text: "Inbound call via Google Maps" },
  { icon: "💬", text: "New WhatsApp enquiry" },
];

function LeadToast() {
  const [k, setK] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setK((v) => (v + 1) % leads.length), 2600);
    return () => clearInterval(id);
  }, []);
  const l = leads[k];
  return (
    <div className="relative h-14 w-[250px]">
      <AnimatePresence initial={false}>
        <motion.div
          key={l.text}
          initial={{ y: 30, opacity: 0, scale: 0.9 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: -30, opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.5, ease }}
          className="absolute inset-0 flex items-center gap-3 rounded-2xl bg-ink px-3 text-paper shadow-2xl shadow-ink/40"
        >
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-flame text-base">{l.icon}</span>
          <span className="leading-tight">
            <span className="block text-[12px] font-semibold">{l.text}</span>
            <span className="block text-[10px] text-paper/50">just now</span>
          </span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

const tags = [
  { t: "Next.js", x: 12, y: 2, d: 0 },
  { t: "Meta Ads", x: 470, y: 100, d: 0.6 },
  { t: "SEO", x: -10, y: 300, d: 1.2 },
  { t: "Flutter", x: 300, y: -10, d: 1.8 },
  { t: "Google Ads", x: 455, y: 470, d: 2.4 },
  { t: "Laravel", x: 150, y: 520, d: 3 },
];

/* ------------------------------------------------------------------ */
/* Layer: positions a piece at a depth; nearer layers move more with   */
/* the cursor, which is what gives the scene its 3D parallax.          */
/* ------------------------------------------------------------------ */

function Layer({
  children,
  x,
  y,
  z,
  mx,
  my,
  delay,
  float = 0,
}: {
  children: React.ReactNode;
  x: number;
  y: number;
  z: number;
  mx: MotionValue<number>;
  my: MotionValue<number>;
  delay: number;
  float?: number;
}) {
  const reduce = useReducedMotion();
  const px = useTransform(mx, (v) => v * z * 0.18);
  const py = useTransform(my, (v) => v * z * 0.18);
  return (
    <motion.div className="absolute" style={{ left: x, top: y, z, x: px, y: py, transformStyle: "preserve-3d" }}>
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, delay, ease }}
      >
        <motion.div
          animate={reduce || !float ? undefined : { y: [0, -float, 0] }}
          transition={{ duration: 5 + delay, repeat: Infinity, ease: "easeInOut" }}
        >
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function HeroVisual({ mx, my }: { mx: MotionValue<number>; my: MotionValue<number> }) {
  // Whole stage tilts toward the cursor
  const rotY = useSpring(useTransform(mx, [-1, 1], [-22, -6]), { stiffness: 80, damping: 18 });
  const rotX = useSpring(useTransform(my, [-1, 1], [14, 4]), { stiffness: 80, damping: 18 });
  const lx = useSpring(mx, { stiffness: 80, damping: 18 });
  const ly = useSpring(my, { stiffness: 80, damping: 18 });

  return (
    <div className="relative flex h-[350px] min-w-0 justify-center sm:h-[470px] lg:h-[580px] [@media(min-width:1024px)_and_(max-height:860px)]:h-[470px]" aria-hidden="true">
      <div className="origin-top scale-[0.6] sm:scale-[0.8] lg:scale-100 [@media(min-width:1024px)_and_(max-height:860px)]:scale-[0.8]" style={{ perspective: 1400 }}>
        <motion.div
          className="relative h-[580px] w-[580px]"
          style={{ rotateY: rotY, rotateX: rotX, transformStyle: "preserve-3d" }}
        >
          {/* Glow plate behind everything */}
          <div
            className="absolute inset-10 rounded-[3rem] bg-gradient-to-br from-flame/25 via-sky-200/30 to-transparent blur-2xl"
            style={{ transform: "translateZ(-120px)" }}
          />

          <Layer x={20} y={40} z={0} mx={lx} my={ly} delay={0.3} float={6}>
            <CodeWindow />
          </Layer>
          <Layer x={300} y={20} z={70} mx={lx} my={ly} delay={0.6} float={8}>
            <SearchCard />
          </Layer>
          <Layer x={0} y={330} z={110} mx={lx} my={ly} delay={0.8} float={10}>
            <ChartCard />
          </Layer>
          <Layer x={208} y={292} z={165} mx={lx} my={ly} delay={0.9} float={9}>
            <AppCard />
          </Layer>
          <Layer x={350} y={170} z={150} mx={lx} my={ly} delay={0.5} float={12}>
            <Phone />
          </Layer>
          <Layer x={170} y={480} z={190} mx={lx} my={ly} delay={1.1} float={6}>
            <LeadToast />
          </Layer>

          {tags.map((t) => (
            <Layer key={t.t} x={t.x} y={t.y} z={220} mx={lx} my={ly} delay={1.3 + t.d * 0.15} float={14}>
              <span className="whitespace-nowrap rounded-full border border-ink/10 bg-paper/90 px-3 py-1.5 text-[11px] font-semibold text-ink-2 shadow-md backdrop-blur">
                <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-flame align-middle" />
                {t.t}
              </span>
            </Layer>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
