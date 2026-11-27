"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useMessages, useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { whatsappUrl } from "@/lib/contact";

const OPEN_EVENT = "strok:wizard-open";
const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const EASE_DRAWER = [0.32, 0.72, 0, 1] as const;

type Step = { q: string; label: string; options: string[] };

// One spring drives everything that moves between steps (slide, crossfade and
// the sheet's height), so they travel together and settle at the same instant.
const FLOW = { type: "spring", duration: 0.5, bounce: 0 } as const;

/**
 * Step transition: a carousel. The outgoing question slides out toward the
 * side it came from while the incoming one slides in from the direction of
 * travel, both at once and on the same spring. No blur, no empty frame.
 */
const STEP_VARIANTS = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 56 }),
  center: { opacity: 1, x: 0, transition: { ...FLOW, opacity: { duration: 0.28, delay: 0.06 } } },
  exit: (dir: number) => ({ opacity: 0, x: dir * -56, transition: { ...FLOW, opacity: { duration: 0.16 } } }),
  fade: { opacity: 0, transition: { duration: 0.15 } },
};

/** Any button that should start the conversation. Looks like the primary CTA; opens the wizard. */
export function ProjectButton({ label, size = "lg", className = "" }: { label: string; size?: "sm" | "md" | "lg"; className?: string }) {
  const sizes = { sm: "h-10 px-4 text-[0.8125rem] gap-2", md: "h-13 px-6 text-[0.9375rem] gap-2.5", lg: "h-15 px-7 text-base sm:text-[1.0625rem] gap-3" };
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      className={`press group inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full bg-lime font-semibold text-on-lime hover:bg-lime-press ${sizes[size]} ${className}`}
    >
      <span>{label}</span>
      <svg
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
        className="size-[1em] transition-transform duration-200 ease-out-expo group-hover:translate-x-0.5"
      >
        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

/**
 * Three tap-only questions in a liquid-glass sheet, then WhatsApp opens with
 * the answers already written. The visitor never types a phone number: sending
 * the message is what gives it to us. Nothing is stored by this site.
 */
export function ProjectWizard() {
  const t = useTranslations("wizard");
  const m = useMessages() as { wizard: { steps: Step[] } };
  const steps = m.wizard.steps;
  const total = steps.length;
  const reduce = useReducedMotion() ?? false;

  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [answers, setAnswers] = useState<(number | null)[]>(() => steps.map(() => null));
  const [name, setName] = useState("");
  const bodyRef = useRef<HTMLDivElement>(null);
  const [bodyHeight, setBodyHeight] = useState<number | null>(null);

  // Measure the step content so the sheet can animate to its exact height.
  useEffect(() => {
    if (!open) return;
    const el = bodyRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setBodyHeight(entry.borderBoxSize[0]?.blockSize ?? el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, [open]);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onOpen = () => {
      setStep(0);
      setDir(1);
      setAnswers(steps.map(() => null));
      setOpen(true);
      dialogRef.current?.showModal();
      document.documentElement.style.overflow = "hidden";
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, [steps]);

  const finishClose = () => {
    dialogRef.current?.close();
    document.documentElement.style.overflow = "";
  };

  const choose = (option: number) => {
    setAnswers((a) => a.map((v, i) => (i === step ? option : v)));
    setDir(1);
    // A short beat so the selection registers before the next question slides in.
    window.setTimeout(() => setStep((s) => Math.min(total, s + 1)), reduce ? 0 : 200);
  };

  const back = () => {
    setDir(-1);
    setStep((s) => Math.max(0, s - 1));
  };

  const done = step >= total;
  const trimmed = name.trim();
  const message = [
    `${t("greeting")}${trimmed ? t("iam", { name: trimmed }) : ""}.`,
    ...steps.map((s, i) => (answers[i] !== null ? `${s.label}: ${s.options[answers[i] as number]}.` : "")),
    t("closing"),
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="wizard-title"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      className="wizard-dialog fixed inset-0 m-0 size-full max-h-none max-w-none bg-transparent p-0 backdrop:bg-transparent"
    >
      <AnimatePresence onExitComplete={finishClose}>
        {open && (
          <motion.div
            key="scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            transition={{ duration: 0.3 }}
            onClick={close}
            className="wizard-scrim absolute inset-0"
          />
        )}
        {open && (
          <div key="frame" className="pointer-events-none absolute inset-0 flex items-end justify-center sm:items-center sm:p-6">
            <motion.div
              initial={reduce ? { opacity: 0 } : { opacity: 0, transform: "translateY(28px) scale(0.97)" }}
              animate={{ opacity: 1, transform: "translateY(0px) scale(1)" }}
              exit={
                reduce
                  ? { opacity: 0 }
                  : { opacity: 0, transform: "translateY(20px) scale(0.98)", transition: { duration: 0.2, ease: EASE_OUT } }
              }
              transition={{ duration: 0.42, ease: EASE_DRAWER }}
              className="glass-modal pointer-events-auto relative flex max-h-[92svh] w-full flex-col overflow-hidden rounded-t-[1.75rem] sm:max-w-[34rem] sm:rounded-[1.75rem]"
            >
              {/* Header: title, close, progress */}
              <div className="relative px-6 pt-5 sm:px-8 sm:pt-7">
                <div className="flex items-center justify-between gap-4">
                  <h2 id="wizard-title" className="text-[0.875rem] font-medium text-muted-foreground">
                    {t("title")}
                  </h2>
                  <button
                    type="button"
                    onClick={close}
                    aria-label={t("close")}
                    className="press -mr-2 grid size-10 cursor-pointer place-items-center rounded-full text-muted-foreground hover:bg-tint hover:text-fg"
                  >
                    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4">
                      <path d="m4 4 8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>
                <div
                  className="mt-3 flex gap-1.5"
                  role="progressbar"
                  aria-valuemin={1}
                  aria-valuemax={total + 1}
                  aria-valuenow={Math.min(step + 1, total + 1)}
                  aria-label={t("progress", { current: Math.min(step + 1, total + 1), total: total + 1 })}
                >
                  {Array.from({ length: total + 1 }, (_, i) => (
                    <span key={i} className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-line-strong">
                      <span
                        className={`absolute inset-0 origin-left rounded-full bg-fg transition-transform duration-500 ease-out-expo ${
                          i <= step ? "scale-x-100" : "scale-x-0"
                        }`}
                      />
                    </span>
                  ))}
                </div>
              </div>

              {/* Body: one question at a time. The sheet's height follows the content
                  on a drawer curve, so it reshapes instead of jumping between steps. */}
              <motion.div
                className="relative overflow-hidden"
                initial={false}
                animate={{ height: bodyHeight ?? "auto" }}
                transition={reduce ? { duration: 0 } : FLOW}
              >
              <div ref={bodyRef} className="relative px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-7 sm:px-8 sm:pb-8">
                <AnimatePresence mode="popLayout" initial={false} custom={dir}>
                  <motion.div
                    key={step}
                    custom={dir}
                    variants={STEP_VARIANTS}
                    initial={reduce ? "fade" : "enter"}
                    animate="center"
                    exit={reduce ? "fade" : "exit"}
                  >
                    {!done ? (
                      <Question step={steps[step]} selected={answers[step]} onChoose={choose} />
                    ) : (
                      <Summary
                        steps={steps}
                        answers={answers}
                        title={t("summaryTitle")}
                        name={name}
                        onName={setName}
                        nameLabel={t("nameLabel")}
                        send={
                          <a
                            href={whatsappUrl(message)}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={close}
                            className="press group inline-flex h-15 w-full items-center justify-center gap-3 rounded-full bg-lime text-[1.0625rem] font-semibold text-on-lime hover:bg-lime-press"
                          >
                            {t("send")}
                            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-[1em] transition-transform duration-200 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                              <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </a>
                        }
                        note={t("note")}
                      />
                    )}
                  </motion.div>
                </AnimatePresence>

                {step > 0 && (
                  <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.25, delay: 0.15 }}
                    type="button"
                    onClick={back}
                    className="press mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full py-2 pl-2 pr-3 text-[0.875rem] text-muted-foreground hover:bg-tint hover:text-fg"
                  >
                    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-3.5 rotate-180">
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {t("back")}
                  </motion.button>
                )}
              </div>
              </motion.div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </dialog>
  );
}

function Question({ step, selected, onChoose }: { step: Step; selected: number | null; onChoose: (i: number) => void }) {
  return (
    <fieldset>
      <legend className="font-display text-[clamp(1.5rem,4vw,1.9rem)] font-semibold leading-[1.1] text-fg">{step.q}</legend>
      <div className="mt-6 grid gap-2">
        {step.options.map((option, i) => {
          const on = selected === i;
          return (
            <motion.button
              key={option}
              type="button"
              onClick={() => onChoose(i)}
              aria-pressed={on}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.04 + i * 0.025, ease: EASE_OUT }}
              className={`press group flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 rounded-2xl px-5 py-3.5 text-left text-[1rem] ring-1 transition-[background-color,color,box-shadow] duration-200 ${
                on ? "bg-fg text-surface ring-fg" : "bg-well text-fg ring-line hover:bg-tint hover:ring-line-strong"
              }`}
            >
              <span>{option}</span>
              <span
                aria-hidden="true"
                className={`relative grid size-6 shrink-0 place-items-center rounded-full ring-1 transition-[box-shadow,transform] duration-200 ease-out-expo ${
                  on ? "ring-transparent" : "ring-line-strong group-hover:scale-105"
                }`}
              >
                <AnimatePresence>
                  {on && (
                    <motion.span
                      initial={{ scale: 0.4, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.6, opacity: 0, transition: { duration: 0.12 } }}
                      transition={{ type: "spring", duration: 0.35, bounce: 0.35 }}
                      className="absolute inset-0 grid place-items-center rounded-full bg-lime text-on-lime"
                    >
                      <svg viewBox="0 0 16 16" fill="none" className="size-3.5">
                        <motion.path
                          d="m3.5 8.5 3 3 6-7"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.22, delay: 0.06, ease: EASE_OUT }}
                        />
                      </svg>
                    </motion.span>
                  )}
                </AnimatePresence>
              </span>
            </motion.button>
          );
        })}
      </div>
    </fieldset>
  );
}

function Summary({
  steps,
  answers,
  title,
  name,
  onName,
  nameLabel,
  send,
  note,
}: {
  steps: Step[];
  answers: (number | null)[];
  title: string;
  name: string;
  onName: (v: string) => void;
  nameLabel: string;
  send: ReactNode;
  note: string;
}) {
  return (
    <div>
      <p className="font-display text-[clamp(1.4rem,3.6vw,1.75rem)] font-semibold leading-[1.12] text-fg">{title}</p>
      <dl className="mt-5 overflow-hidden rounded-2xl bg-well ring-1 ring-line">
        {steps.map((s, i) => (
          <motion.div
            key={s.q}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.08 + i * 0.05, ease: EASE_OUT }}
            className={`grid grid-cols-[5.5rem_1fr] gap-3 px-5 py-3.5 text-[0.9375rem] ${i > 0 ? "border-t border-line" : ""}`}
          >
            <dt className="text-faint">{s.label}</dt>
            <dd className="text-fg">{answers[i] !== null ? s.options[answers[i] as number] : "—"}</dd>
          </motion.div>
        ))}
      </dl>
      <label className="mt-4 block">
        <span className="sr-only">{nameLabel}</span>
        <input
          type="text"
          value={name}
          onChange={(e) => onName(e.target.value)}
          placeholder={nameLabel}
          autoComplete="given-name"
          maxLength={60}
          className="h-13 w-full rounded-2xl bg-well px-5 text-[1rem] text-fg ring-1 ring-line placeholder:text-faint focus:outline-none focus:ring-2 focus:ring-(--focus)"
        />
      </label>
      <motion.div
        className="mt-5"
        initial={{ opacity: 0, y: 8, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.36, delay: 0.28, ease: EASE_OUT }}
      >
        {send}
      </motion.div>
      <p className="mt-4 text-center text-[0.8125rem] leading-relaxed text-faint">{note}</p>
    </div>
  );
}
