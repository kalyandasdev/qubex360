import { Reveal, SplitText } from "./motion";

export function SectionHead({
  eyebrow,
  title,
  text,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  dark?: boolean;
}) {
  return (
    <div className="grid gap-3 sm:gap-6 md:grid-cols-12 md:items-end">
      <div className="md:col-span-7">
        <Reveal y={16}>
          <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-flame sm:mb-4">
            <span className="h-px w-8 bg-flame" />
            {eyebrow}
          </p>
        </Reveal>
        <SplitText text={title} className="font-display text-[2rem] font-extrabold leading-[1.02] tracking-tight sm:text-5xl" />
      </div>
      {text && (
        <Reveal delay={0.25} className="md:col-span-5">
          <p className={`text-sm leading-relaxed sm:text-lg ${dark ? "text-paper/70" : "text-ink-2"}`}>{text}</p>
        </Reveal>
      )}
    </div>
  );
}
