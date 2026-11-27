"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Magnetic, Reveal, SplitText, Stagger, StaggerItem, ease } from "./motion";
import { services } from "@/lib/content";
import { site, whatsappLink } from "@/lib/site";
import { LogoMark } from "./Logo";

type Form = { name: string; business: string; service: string; message: string };

function buildMessage(f: Form) {
  return [
    `Hi Qubex360! I'm ${f.name || "…"}${f.business ? ` from ${f.business}` : ""}.`,
    `I'm interested in: ${f.service}.`,
    f.message && `Details: ${f.message}`,
  ]
    .filter(Boolean)
    .join("\n");
}

/* ------------------------------------------------------------------ */

const tiles = [
  { icon: "💬", label: "WhatsApp", value: site.phoneDisplay, href: whatsappLink(), external: true },
  ...(site.showEmail ? [{ icon: "✉️", label: "Email", value: site.email, href: `mailto:${site.email}` }] : []),
  { icon: "📍", label: "Based in", value: site.city },
  { icon: "🕒", label: "Hours", value: site.hours },
];

function Tile({ t }: { t: (typeof tiles)[number] }) {
  const inner = (
    <>
      <span className="hidden h-9 w-9 shrink-0 place-items-center rounded-xl bg-paper/10 text-lg sm:grid transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110">
        {t.icon}
      </span>
      <span className="min-w-0">
        <span className="block text-[10px] uppercase tracking-[0.16em] text-paper/50 sm:text-[11px]">{t.label}</span>
        <span className="mt-0.5 block truncate text-[13px] font-semibold sm:text-base">{t.value}</span>
      </span>
    </>
  );
  const cls =
    "group flex items-center gap-3 rounded-xl border border-paper/10 bg-paper/[0.04] px-3 py-2 transition-colors sm:rounded-2xl sm:px-4 sm:py-2.5 duration-300 hover:border-flame/60 hover:bg-paper/[0.07]";
  return (
    <motion.div whileHover={{ y: -6, rotateX: 8, rotateY: -6 }} transition={{ type: "spring", stiffness: 260, damping: 18 }} style={{ transformPerspective: 800 }}>
      {t.href ? (
        <a href={t.href} {...(t.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={cls}>
          {inner}
        </a>
      ) : (
        <div className={cls}>{inner}</div>
      )}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */

/** Phone showing the WhatsApp message being written, live. */
function ChatPreview({ text, typing }: { text: string; typing: boolean }) {
  return (
    <div className="w-[260px] rounded-[2.4rem] border-[7px] border-[#1c2444] bg-[#1c2444] shadow-2xl shadow-black/60">
      <div className="overflow-hidden rounded-[1.9rem] bg-[#0b141a]">
        {/* header */}
        <div className="flex items-center gap-2.5 bg-[#1f2c34] px-3 pb-3 pt-6">
          <span className="text-paper/60">‹</span>
          <span className="grid h-8 w-8 place-items-center rounded-full bg-paper">
            <LogoMark className="h-6 w-6" />
          </span>
          <span className="leading-tight">
            <span className="block text-[13px] font-semibold text-paper">Qubex360</span>
            <span className="block text-[10px] text-emerald-400">{typing ? "you are typing…" : "online"}</span>
          </span>
        </div>

        {/* chat */}
        <div
          className="flex h-[330px] flex-col justify-end gap-2 px-3 py-3"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "14px 14px",
          }}
        >
          <div className="max-w-[85%] self-start rounded-xl rounded-tl-sm bg-[#1f2c34] px-3 py-2 text-[12px] leading-snug text-paper/90">
            Hi! 👋 Tell us a bit about your project.
            <span className="mt-1 block text-right text-[9px] text-paper/40">10:02</span>
          </div>
          <motion.div
            layout
            className="max-w-[88%] self-end whitespace-pre-line rounded-xl rounded-tr-sm bg-[#005c4b] px-3 py-2 text-[12px] leading-snug text-paper"
            transition={{ duration: 0.25, ease }}
          >
            {text}
            <span className="mt-1 block text-right text-[9px] text-paper/50">
              now <span className="text-sky-300">✓✓</span>
            </span>
          </motion.div>
          <AnimatePresence>
            {typing && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex gap-1 self-end rounded-full bg-[#005c4b]/60 px-3 py-2"
              >
                {[0, 1, 2].map((d) => (
                  <motion.span
                    key={d}
                    className="h-1.5 w-1.5 rounded-full bg-paper/80"
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 0.6, delay: d * 0.15, repeat: Infinity }}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* input bar */}
        <div className="flex items-center gap-2 bg-[#0b141a] px-2.5 pb-4 pt-1">
          <span className="flex-1 rounded-full bg-[#1f2c34] px-3 py-2 text-[11px] text-paper/40">Message</span>
          <span className="grid h-8 w-8 place-items-center rounded-full bg-[#00a884] text-[12px] text-white">➤</span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

export function Contact() {
  const [form, setForm] = useState<Form>({ name: "", business: "", service: services[0].title, message: "" });
  const [focused, setFocused] = useState(false);
  const [typing, setTyping] = useState(false);
  const typingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function update(patch: Partial<Form>) {
    setForm((f) => ({ ...f, ...patch }));
    setTyping(true);
    if (typingTimer.current) clearTimeout(typingTimer.current);
    typingTimer.current = setTimeout(() => setTyping(false), 900);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    window.open(whatsappLink(buildMessage(form)), "_blank", "noopener,noreferrer");
  }

  // Stage tilt follows the cursor, but settles flat while someone is typing.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const k = focused ? 0.25 : 1;
  const rotY = useSpring(useTransform(px, (v) => v * 8 * k - 6 * k), { stiffness: 90, damping: 18 });
  const rotX = useSpring(useTransform(py, (v) => -v * 5 * k + 3 * k), { stiffness: 90, damping: 18 });

  const field =
    "w-full rounded-xl border border-paper/15 bg-ink/60 px-3.5 py-2.5 text-paper sm:rounded-2xl sm:px-4 sm:py-3.5 placeholder:text-paper/35 outline-none transition focus:border-flame focus:bg-ink/80 focus:shadow-[0_0_0_4px_rgba(122,44,245,0.15)]";

  return (
    <section id="contact" className="relative overflow-hidden bg-ink py-10 text-paper sm:py-20 lg:py-14">
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-flame/20 blur-[120px]"
        animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06] [mask-image:radial-gradient(ellipse_at_70%_60%,black_10%,transparent_65%)]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(247,247,252,1) 1px, transparent 1px), linear-gradient(90deg, rgba(247,247,252,1) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="relative mx-auto grid max-w-7xl gap-5 px-5 sm:gap-14 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: heading + contact tiles */}
        <div className="lg:col-span-4">
          <Reveal y={16}>
            <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#b18cff] sm:mb-4">
              <span className="h-px w-8 bg-flame" />
              Contact
            </p>
          </Reveal>
          <SplitText text="Let's build *something.*" className="font-display text-[2rem] font-extrabold leading-[0.98] tracking-tight sm:text-5xl" />
          <Reveal delay={0.2}>
            <p className="mt-3 text-[15px] leading-relaxed text-paper/70 sm:mt-5 sm:text-lg">
              <span className="hidden md:inline">Fill in the form and watch your message appear on the right. One tap sends it to us on WhatsApp, and we usually reply within a couple of hours.</span>
              <span className="md:hidden">Fill in the form and send it to us on WhatsApp in one tap. We usually reply within a couple of hours.</span>
            </p>
          </Reveal>

          <Stagger className="mt-4 grid grid-cols-2 gap-2 sm:mt-6 sm:gap-2.5 lg:grid-cols-1">
            {tiles.map((t, i) => (
              // an odd last tile spans the full row so nothing sits alone
              <StaggerItem key={t.label} className={tiles.length % 2 && i === tiles.length - 1 ? "col-span-2 lg:col-span-1" : ""}>
                <Tile t={t} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        {/* Right: 3D stage with the form and the live phone preview */}
        <div
          className="lg:col-span-8"
          style={{ perspective: 1600 }}
          onPointerMove={(e) => {
            if (e.pointerType !== "mouse") return;
            const r = e.currentTarget.getBoundingClientRect();
            px.set(((e.clientX - r.left) / r.width) * 2 - 1);
            py.set(((e.clientY - r.top) / r.height) * 2 - 1);
          }}
          onPointerLeave={() => {
            px.set(0);
            py.set(0);
          }}
        >
          <motion.div
            className="relative flex items-center gap-6"
            style={{ rotateY: rotY, rotateX: rotX, transformStyle: "preserve-3d" }}
            initial={{ opacity: 0, y: 80, rotateX: 25 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1, ease }}
          >
            {/* Form panel with a glowing back plate for thickness */}
            <div className="relative min-w-0 flex-1" style={{ transformStyle: "preserve-3d" }}>
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-flame/40 to-sky-500/10 blur-md"
                style={{ transform: "translateZ(-40px) scale(0.98)" }}
              />
              <form
                onSubmit={submit}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                className="relative space-y-3 rounded-[1.5rem] border border-paper/15 bg-[#111b3a]/95 p-4 shadow-2xl sm:space-y-4 sm:rounded-[2rem] shadow-black/50 backdrop-blur sm:p-8"
              >
                <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
                  <label className="block">
                    <span className="mb-1 block text-xs text-paper/70 sm:mb-2 sm:text-sm">Your name *</span>
                    <input required className={field} value={form.name} onChange={(e) => update({ name: e.target.value })} placeholder="Rahul Sharma" />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-xs text-paper/70 sm:mb-2 sm:text-sm">Business name</span>
                    <input className={field} value={form.business} onChange={(e) => update({ business: e.target.value })} placeholder="Sharma Electronics" />
                  </label>
                </div>

                <fieldset>
                  <legend className="mb-1.5 text-xs text-paper/70 sm:mb-3 sm:text-sm">What do you need?</legend>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {services.map((s) => {
                      const active = form.service === s.title;
                      return (
                        <motion.button
                          key={s.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => update({ service: s.title })}
                          whileTap={{ scale: 0.94 }}
                          className={`rounded-full border px-3 py-1.5 text-xs transition-colors sm:px-4 sm:py-2 sm:text-sm ${
                            active ? "border-flame bg-flame text-white shadow-lg shadow-flame/30" : "border-paper/20 text-paper/80 hover:border-paper/50"
                          }`}
                        >
                          {s.title}
                        </motion.button>
                      );
                    })}
                  </div>
                </fieldset>

                <label className="block">
                  <span className="mb-1 block text-xs text-paper/70 sm:mb-2 sm:text-sm">Tell us more</span>
                  <textarea
                    rows={3}
                    className={`${field} resize-none`}
                    value={form.message}
                    onChange={(e) => update({ message: e.target.value })}
                    placeholder="What you'd like built, your timeline and budget (if you have one)."
                  />
                </label>

                <Magnetic className="block" strength={0.15}>
                  <motion.button
                    type="submit"
                    whileTap={{ scale: 0.97 }}
                    className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-brand px-7 py-3 font-semibold text-white shadow-lg shadow-flame/30 sm:py-4"
                  >
                    <span className="absolute inset-0 -translate-x-full bg-paper transition-transform duration-500 ease-out group-hover:translate-x-0" />
                    <span className="relative transition-colors duration-500 group-hover:text-ink">Send on WhatsApp</span>
                    <span aria-hidden="true" className="relative transition duration-500 group-hover:translate-x-1 group-hover:text-ink">→</span>
                  </motion.button>
                </Magnetic>
              </form>
            </div>

            {/* Live preview phone, floating in front */}
            <motion.div
              aria-hidden="true"
              className="hidden shrink-0 md:block"
              style={{ transform: "translateZ(90px) rotateY(-14deg)" }}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChatPreview text={buildMessage(form)} typing={typing} />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
