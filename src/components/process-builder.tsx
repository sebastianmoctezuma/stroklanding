import { useMessages, useTranslations } from "next-intl";
import { ProjectButton } from "./project-wizard";

type Step = { name: string; title: string; description: string };

/**
 * Tres pasos en clave de inbound: cada uno responde una duda real del cliente (¿cuánto cuesta?,
 * ¿y si no es lo que pedí?, ¿y después?) con un compromiso, y la sección cierra invitando a la
 * sesión sin costo. Estático: se entiende de un vistazo. En celular van apilados.
 */
export function ProcessBuilder() {
  const t = useTranslations("process");
  const m = useMessages() as { process: { steps: Step[] } };
  return (
    <>
      <ol className="mt-14 grid gap-x-10 gap-y-10 sm:mt-20 md:grid-cols-3">
        {m.process.steps.map((step, i) => (
          <li key={step.name} className="border-t border-line-strong pt-6">
            <p className="flex items-center gap-3 text-[0.8125rem] text-faint">
              <span aria-hidden="true" className="font-mono tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-medium uppercase tracking-[0.14em]">{step.name}</span>
            </p>
            <h3 className="mt-4 font-display text-[clamp(1.4rem,2vw,1.75rem)] font-semibold leading-[1.12] text-fg">{step.title}</h3>
            <p className="mt-3 max-w-[23rem] text-[1.0625rem] leading-relaxed text-muted-foreground">{step.description}</p>
          </li>
        ))}
      </ol>
      <div className="mt-14 flex flex-col items-start gap-5 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-display text-[clamp(1.25rem,1.8vw,1.5rem)] font-semibold text-fg">{t("ctaLead")}</p>
        <ProjectButton label={t("cta")} size="md" />
      </div>
    </>
  );
}
