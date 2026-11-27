"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { faqs } from "@/lib/content";
import { whatsappLink } from "@/lib/site";
import { SectionHead } from "./SectionHead";
import { ease } from "./motion";
import { LogoMark } from "./Logo";


function TypingDots() {
  return (
    <span className="flex gap-1 py-1" aria-label="Typing">
      {[0, 1, 2].map((d) => (
        <motion.span
          key={d}
          className="h-2 w-2 rounded-full bg-ink/40"
          animate={{ y: [0, -4, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 0.7, delay: d * 0.15, repeat: Infinity }}
        />
      ))}
    </span>
  );
}

/** One question and its answer. Re-mounted (via key) each time a new question is picked. */
function Thread({ q, a }: { q: string; a: string }) {
  const reduce = useReducedMotion();
  const [typing, setTyping] = useState(!reduce);

  useEffect(() => {
    if (reduce) return;
    const id = setTimeout(() => setTyping(false), 1100);
    return () => clearTimeout(id);
  }, [reduce]);

  return (
    <div className="flex flex-col gap-3">
      {/* Visitor's question */}
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35, ease }}
        className="max-w-[85%] self-end rounded-2xl rounded-br-md bg-[#d9fdd3] px-4 py-3 text-sm leading-snug text-ink shadow-sm sm:text-[15px]"
      >
        {q}
        <span className="mt-1 block text-right text-[10px] text-ink/45">
          now <span className="text-sky-500">✓✓</span>
        </span>
      </motion.div>

      {/* Qubex360's reply */}
      <div className="flex items-end gap-2">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-paper shadow-sm ring-1 ring-ink/10">
          <LogoMark className="h-5 w-5" />
        </span>
        <AnimatePresence mode="wait" initial={false}>
          {typing ? (
            <motion.div
              key="typing"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2, delay: 0.3 }}
              className="rounded-2xl rounded-bl-md bg-paper px-4 py-2.5 shadow-sm"
            >
              <TypingDots />
            </motion.div>
          ) : (
            <motion.div
              key="answer"
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.4, ease }}
              className="max-w-[88%] rounded-2xl rounded-bl-md bg-paper px-4 py-3 text-sm leading-relaxed text-ink shadow-sm sm:text-[15px]"
            >
              {a}
              <span className="mt-1 block text-right text-[10px] text-ink/40">Qubex360 · now</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function Faq() {
  const [active, setActive] = useState(0);
  const [draft, setDraft] = useState("");
  const f = faqs[active];

  function ask(e: React.FormEvent) {
    e.preventDefault();
    const text = draft.trim() ? `Hi Qubex360, ${draft.trim()}` : "Hi Qubex360, I have a question.";
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
  }

  return (
    <section id="faq" className="relative overflow-hidden py-12 sm:py-20 lg:py-14">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-flame/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead
          eyebrow="FAQ"
          title="Questions we get a *lot.*"
          text="Pick a question and see how we'd answer it on WhatsApp. Don't see yours? Type it in the chat and send it to us."
        />

        <div className="mt-5 grid grid-cols-1 gap-3 sm:mt-8 sm:gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Question list (desktop) / chips (mobile) */}
          <div className="min-w-0 lg:col-span-5">
            <ul className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] lg:mx-0 lg:block lg:space-y-2 lg:overflow-visible lg:px-0 lg:pb-0">
              {faqs.map((x, i) => {
                const on = i === active;
                return (
                  <li key={x.q} className="shrink-0 lg:shrink">
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      aria-pressed={on}
                      className={`group relative flex w-full items-center gap-4 overflow-hidden rounded-full border px-4 py-2.5 text-left text-sm font-semibold transition-colors lg:rounded-2xl lg:px-5 lg:py-4 lg:text-lg ${
                        on ? "border-ink bg-ink text-paper" : "border-ink/15 bg-paper hover:border-ink/40"
                      }`}
                    >
                      <span className={`hidden font-display text-xs font-bold lg:inline ${on ? "text-flame" : "text-ink/35"}`}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="whitespace-nowrap lg:flex-1 lg:whitespace-normal">{x.q}</span>
                      <span
                        aria-hidden="true"
                        className={`hidden h-8 w-8 shrink-0 place-items-center rounded-full transition-all duration-300 lg:grid ${
                          on ? "bg-flame text-white" : "bg-paper-2 text-ink/50 group-hover:translate-x-1"
                        }`}
                      >
                        →
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Chat window */}
          <motion.div
            className="min-w-0 lg:col-span-7"
            initial={{ opacity: 0, y: 50, rotateX: 12 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, ease }}
            style={{ transformPerspective: 1200 }}
          >
            <div className="overflow-hidden rounded-[2rem] border border-ink/10 bg-paper-2 shadow-2xl shadow-ink/15">
              {/* header */}
              <div className="flex items-center gap-3 border-b border-ink/10 bg-ink px-4 py-2.5 text-paper sm:px-5 sm:py-4">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-paper sm:h-10 sm:w-10">
                  <LogoMark className="h-6 w-6" />
                </span>
                <span className="leading-tight">
                  <span className="block font-semibold">Qubex360</span>
                  <span className="flex items-center gap-1.5 text-xs text-paper/60">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Usually replies within a couple of hours
                  </span>
                </span>
              </div>

              {/* messages */}
              <div
                className="flex min-h-[15rem] flex-col justify-end px-3 py-3 sm:min-h-[18rem] sm:px-6 sm:py-5"
                style={{
                  backgroundImage: "radial-gradient(rgba(10,26,63,0.06) 1px, transparent 1px)",
                  backgroundSize: "16px 16px",
                }}
                aria-live="polite"
              >
                <p className="mb-auto self-center rounded-full bg-paper/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-ink/45">
                  Today
                </p>
                <div className="mt-3 sm:mt-6">
                  <Thread key={active} q={f.q} a={f.a} />
                </div>
              </div>

              {/* composer: really sends to WhatsApp */}
              <form onSubmit={ask} className="flex items-center gap-2 border-t border-ink/10 bg-paper px-3 py-2 sm:px-4 sm:py-3">
                <label htmlFor="faq-ask" className="sr-only">
                  Ask your own question
                </label>
                <input
                  id="faq-ask"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Ask your own question…"
                  className="min-w-0 flex-1 rounded-full bg-paper-2 px-4 py-2.5 text-sm sm:py-3 outline-none ring-flame/40 transition focus:ring-2"
                />
                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.9 }}
                  aria-label="Send on WhatsApp"
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#00a884] sm:h-11 sm:w-11 text-white shadow-md transition-transform hover:scale-105"
                >
                  ➤
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
