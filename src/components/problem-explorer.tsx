"use client";

import { useMessages, useTranslations } from "next-intl";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

const ITEM_MS = 650; // one problem every 0.65 s: quick enough to feel like a list piling up
const LEAD_MS = 700; // beat before the cost line lands
const CTA_MS = 900; // and before the action appears

/**
 * Plays itself once the section is on screen; the visitor does nothing.
 *   1. The problems arrive one by one. Each lands bright, then settles as the
 *      next one arrives, so they pile up like a list of grievances.
 *   2. A beat. Then the cost line, word by word: what this is costing you.
 *   3. Then the way out: the button.
 * Without JS or with reduced motion everything is simply visible.
 */
export function ProblemExplorer({ lead, cta }: { lead: string; cta: ReactNode }) {
  const t = useTranslations("problems");
  const m = useMessages() as { problems: { short: string[] } };
  const endings = m.problems.short;
  const n = endings.length;
  const words = lead.split(" ");

  // step: -1 idle · 0..n-1 problems · n cost line · n+1 button
  const [step, setStep] = useState(-1);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = window.setTimeout(() => setStep(n + 1), 0);
      return () => window.clearTimeout(id);
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setStep((s) => (s < 0 ? 0 : s));
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [n]);

  useEffect(() => {
    if (step < 0 || step > n) return;
    const wait = step < n - 1 ? ITEM_MS : step === n - 1 ? LEAD_MS : CTA_MS + words.length * 40;
    const id = window.setTimeout(() => setStep((s) => s + 1), wait);
    return () => window.clearTimeout(id);
  }, [step, n, words.length]);

  return (
    <div ref={ref}>
      <h2
        id="problems-title"
        data-reveal="title"
        className="font-display text-[clamp(2.1rem,5vw,4.5rem)] font-semibold leading-[1.04] text-fg"
      >
        {t("intro")}
      </h2>

      <ul className="mt-10 grid gap-x-12 sm:mt-14 md:grid-cols-2">
        {endings.map((e, i) => {
          const shown = step >= i;
          const current = step === i;
          return (
            <li key={e} data-seq data-shown={shown || undefined} className="seq-item group border-t border-line">
              <p className="flex items-baseline gap-4 py-5 sm:py-6">
                <span
                  aria-hidden="true"
                  className={`seq-dot size-2.5 shrink-0 -translate-y-[0.15em] rounded-full ${
                    current ? "bg-(--dot) shadow-[0_0_14px_var(--dot-glow)]" : "bg-(--dot) opacity-70"
                  }`}
                />
                <span
                  className={`font-display text-[clamp(1.3rem,2.4vw,2rem)] font-semibold leading-[1.15] transition-colors duration-700 group-hover:text-fg ${
                    current ? "text-fg" : "text-fg/70"
                  }`}
                >
                  {e}
                </span>
              </p>
            </li>
          );
        })}
      </ul>

      <div className="mt-2 flex flex-col gap-8 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[38rem] text-[1.125rem] leading-relaxed text-fg sm:text-xl">
          {words.map((w, i) => (
            <span
              key={`${w}-${i}`}
              data-seq
              data-shown={step >= n || undefined}
              className="seq-word inline-block whitespace-pre"
              style={{ "--w": `${i * 40}ms` } as CSSProperties}
            >
              {w}{" "}
            </span>
          ))}
        </p>
        <div data-seq data-shown={step >= n + 1 || undefined} className="seq-cta shrink-0">
          {cta}
        </div>
      </div>
    </div>
  );
}
