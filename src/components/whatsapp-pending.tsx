"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { socials, WHATSAPP_PENDING_HREF } from "@/lib/contact";
import { BrandIcon } from "./brand-icons";

/**
 * Pendiente: Strok todavía no tiene número de WhatsApp. Mientras tanto, cada
 * botón de WhatsApp apunta a #whatsapp-pendiente y aquí se intercepta el clic
 * para mostrar un aviso en lugar de abrir un chat. Cuando exista
 * NEXT_PUBLIC_WHATSAPP_NUMBER, los links vuelven a ser wa.me y esto no hace nada.
 */
export function WhatsAppPending() {
  const t = useTranslations("whatsapp");
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const instagram = socials.find((s) => s.brand === "instagram")?.url;

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.(`a[href="${WHATSAPP_PENDING_HREF}"]`);
      if (!link) return;
      e.preventDefault();
      setOpen(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setOpen(false), 7000);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-[60] mx-auto max-w-md transition-[opacity,transform] duration-300 ease-out-expo ${
        open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      {open && (
        <div className="flex items-start gap-4 rounded-2xl bg-surface-raised p-5 text-fg shadow-[0_20px_50px_-15px_rgb(0_0_0/0.6)] ring-1 ring-line-strong">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-lime text-on-lime">
            <BrandIcon brand="whatsapp" className="size-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-display text-[1.0625rem] font-semibold tracking-[-0.01em]">{t("pendingTitle")}</p>
            <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted-foreground">{t("pendingBody")}</p>
            {instagram && (
              <a
                href={instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-fg underline decoration-line-strong underline-offset-[5px] hover:decoration-fg"
              >
                <BrandIcon brand="instagram" className="size-4" />
                {t("pendingCta")}
              </a>
            )}
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={t("close")}
            className="-m-1 grid size-8 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-tint hover:text-fg"
          >
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4">
              <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
