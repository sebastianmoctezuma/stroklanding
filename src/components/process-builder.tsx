"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useMessages } from "next-intl";
import { useEffect, useRef, useState } from "react";

type Card = { title: string; rows: string[]; tag: string };
type Step = { name: string; description: string; card: Card };

const TRAVEL_S = 1.1; // time the spark takes to run from one step to the next
const PAUSE_MS = 650; // beat on each step before moving on
const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const EASE_IN_OUT = [0.77, 0, 0.175, 1] as const;

/**
 * Three steps joined by one continuous track. A lime spark runs along it from
 * step to step; as it arrives, that step's numbered node fills with a small
 * spring, turns into a check and sends out a ripple, and the sample of what
 * the client receives appears. Plays once when the section is on screen.
 */
export function ProcessBuilder() {
  const m = useMessages() as { process: { steps: Step[] } };
  const steps = m.process.steps;
  const n = steps.length;
  const reduce = useReducedMotion() ?? false;

  // target: the step the spark is heading to. arrived: the last step it reached.
  const [target, setTarget] = useState(-1);
  const [arrived, setArrived] = useState(-1);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduce) {
      const id = window.setTimeout(() => {
        setTarget(n - 1);
        setArrived(n - 1);
      }, 0);
      return () => window.clearTimeout(id);
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setTarget((t) => (t < 0 ? 0 : t));
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [n, reduce]);

  // The first node lights at once; later ones light when the spark gets there.
  useEffect(() => {
    if (reduce || target < 0 || arrived >= target) return;
    const id = window.setTimeout(() => setArrived(target), target === 0 ? 150 : TRAVEL_S * 1000);
    return () => window.clearTimeout(id);
  }, [target, arrived, reduce]);

  // After a beat on the reached step, send the spark on to the next one.
  useEffect(() => {
    if (reduce || arrived < 0 || arrived !== target || target >= n - 1) return;
    const id = window.setTimeout(() => setTarget((t) => t + 1), PAUSE_MS);
    return () => window.clearTimeout(id);
  }, [arrived, target, n, reduce]);

  const progress = target <= 0 ? 0 : target / (n - 1);
  const travel = reduce ? { duration: 0 } : { duration: TRAVEL_S, ease: EASE_IN_OUT };

  return (
    <div ref={ref} className="relative mt-14 sm:mt-20">
      {/* Track (md+): one line from the first node's centre to the last one's. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[22px] top-[22px] hidden h-[2px] w-[calc((100%+2rem)*2/3)] md:block"
      >
        <span className="absolute inset-0 rounded-full bg-line-strong" />
        <motion.span
          className="absolute inset-y-0 left-0 rounded-full bg-fg"
          initial={false}
          animate={{ width: `${progress * 100}%` }}
          transition={travel}
        />
        {/* The spark at the head of the fill */}
        <motion.span
          className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime shadow-[0_0_0_4px_rgb(182_242_58/0.18),0_0_18px_4px_rgb(182_242_58/0.55)]"
          initial={false}
          animate={{ left: `${progress * 100}%`, opacity: target >= 0 && arrived < n - 1 ? 1 : 0 }}
          transition={{ left: travel, opacity: { duration: 0.3 } }}
        />
      </div>

      <ol className="grid gap-12 md:grid-cols-3 md:gap-8">
        {steps.map((step, i) => {
          const on = i <= arrived;
          const last = i === n - 1;
          return (
            <li key={step.name} className="relative pl-16 md:pl-0">
              {/* Track (phones): vertical segment from this node to the next. */}
              {!last && (
                <span aria-hidden="true" className="absolute left-[22px] top-[44px] h-[calc(100%+3rem-44px)] w-[2px] md:hidden">
                  <span className="absolute inset-0 rounded-full bg-line-strong" />
                  <motion.span
                    className="absolute inset-x-0 top-0 rounded-full bg-fg"
                    initial={false}
                    animate={{ height: target > i ? "100%" : "0%" }}
                    transition={travel}
                  />
                </span>
              )}

              <Node index={i} on={on} reduce={reduce} />

              <h3 className="font-display text-[clamp(1.6rem,2.6vw,2.1rem)] font-semibold leading-tight text-fg md:mt-8">
                {step.name}
              </h3>
              <p className="mt-3 max-w-[22rem] text-[1.0625rem] leading-relaxed text-muted-foreground">{step.description}</p>

              {/* What the client receives at this step */}
              <motion.div
                initial={false}
                animate={on ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 12, scale: 0.98 }}
                transition={reduce ? { duration: 0 } : { duration: 0.5, ease: EASE_OUT, delay: 0.15 }}
                className="mt-6 max-w-[20rem] rounded-2xl bg-well p-4 ring-1 ring-line"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[0.875rem] font-medium text-fg">{step.card.title}</p>
                  <span className="rounded-full bg-tint px-2.5 py-0.5 text-[0.75rem] text-muted-foreground">{step.card.tag}</span>
                </div>
                {i === 1 ? (
                  <div className="mt-3">
                    <div className="h-1.5 overflow-hidden rounded-full bg-line">
                      <motion.div
                        className="h-full rounded-full bg-(--dot)"
                        initial={false}
                        animate={{ width: on ? "50%" : "0%" }}
                        transition={reduce ? { duration: 0 } : { duration: 0.9, ease: EASE_OUT, delay: 0.35 }}
                      />
                    </div>
                    <p className="mt-2 text-[0.8125rem] text-muted-foreground">{step.card.rows[0]}</p>
                  </div>
                ) : (
                  <ul className="mt-3 space-y-1.5">
                    {step.card.rows.map((row, r) => (
                      <motion.li
                        key={row}
                        initial={false}
                        animate={on ? { opacity: 1, x: 0 } : { opacity: 0, x: -6 }}
                        transition={reduce ? { duration: 0 } : { duration: 0.35, ease: EASE_OUT, delay: 0.3 + r * 0.1 }}
                        className="flex items-center gap-2 text-[0.8125rem] text-muted-foreground"
                      >
                        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-3.5 text-(--dot)">
                          <path d="m3.5 8.5 3 3 6-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        {row}
                      </motion.li>
                    ))}
                  </ul>
                )}
              </motion.div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/**
 * Numbered node. Waiting: an outlined circle with its number. Reached: it
 * fills with a spring, the number gives way to a drawn check, and one ripple
 * expands and fades.
 */
function Node({ index, on, reduce }: { index: number; on: boolean; reduce: boolean }) {
  return (
    <div aria-hidden="true" className="absolute left-0 top-0 md:relative">
      <div className="relative grid size-11 place-items-center">
        {/* ripple */}
        <AnimatePresence>
          {on && !reduce && (
            <motion.span
              key="ripple"
              className="absolute inset-0 rounded-full ring-2 ring-lime"
              initial={{ scale: 1, opacity: 0.7 }}
              animate={{ scale: 1.9, opacity: 0 }}
              transition={{ duration: 0.8, ease: EASE_OUT }}
            />
          )}
        </AnimatePresence>
        {/* body */}
        <motion.span
          className="absolute inset-0 rounded-full"
          initial={false}
          animate={
            on
              ? { scale: [0.85, 1.08, 1], backgroundColor: "var(--fg)", boxShadow: "0 0 0 1px var(--fg)" }
              : { scale: 1, backgroundColor: "var(--surface)", boxShadow: "0 0 0 1px var(--line-strong)" }
          }
          transition={reduce ? { duration: 0 } : { duration: 0.5, ease: EASE_OUT }}
        />
        {/* number → check */}
        <AnimatePresence mode="popLayout" initial={false}>
          {on ? (
            <motion.svg
              key="check"
              viewBox="0 0 16 16"
              fill="none"
              className="relative size-[18px] text-surface"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={reduce ? { duration: 0 } : { type: "spring", duration: 0.45, bounce: 0.4, delay: 0.08 }}
            >
              <motion.path
                d="m3.5 8.5 3 3 6-7"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: reduce ? 1 : 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.3, delay: 0.15, ease: EASE_OUT }}
              />
            </motion.svg>
          ) : (
            <motion.span
              key="num"
              className="relative font-display text-[0.9375rem] font-semibold text-muted-foreground tabular"
              exit={{ scale: 0.6, opacity: 0, transition: { duration: 0.12 } }}
            >
              {index + 1}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
