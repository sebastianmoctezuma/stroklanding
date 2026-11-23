"use client";

import { useEffect } from "react";

// Phones and tablets, including iPadOS (reports itself as a Mac with touch).
const isMobile = () =>
  /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const APP_KEY = "strok-wa-app"; // set once WhatsApp Desktop has opened on this computer
// The first time, the browser asks "Open WhatsApp?" and the visitor needs a moment to accept.
const FALLBACK_MS = 4000;

const remember = () => {
  try {
    localStorage.setItem(APP_KEY, "1");
  } catch {}
};
const known = () => {
  try {
    return localStorage.getItem(APP_KEY) === "1";
  } catch {
    return false;
  }
};

/**
 * Skips the wa.me "Continue to chat" page, for every visitor.
 *
 * Every WhatsApp link keeps a plain https://wa.me/… href (works without JS and
 * for crawlers). What happens on click:
 *   - Phone or tablet: nothing is intercepted. wa.me is a universal/app link
 *     there, so it already opens the WhatsApp app straight into the chat, and
 *     if the app is missing it shows WhatsApp's own install page. (A raw
 *     whatsapp:// link would make iPhone show an "invalid address" error.)
 *   - Computer: try WhatsApp Desktop first with whatsapp://send. If it does not
 *     take focus in time (not installed), open the chat in WhatsApp Web.
 *     Once the desktop app has opened on a computer, the fallback is skipped.
 */
export function WhatsAppDirect() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.('a[href^="https://wa.me/"]') as HTMLAnchorElement | null;
      if (!link) return;

      const url = new URL(link.href);
      const phone = url.pathname.replace(/\D/g, "");
      const text = url.searchParams.get("text") ?? "";
      const query = `phone=${phone}${text ? `&text=${encodeURIComponent(text)}` : ""}`;
      if (isMobile()) return; // let wa.me open the app natively

      e.preventDefault();

      // The app opening moves focus away from the page: that is our signal it worked.
      let opened = false;
      const onLeave = () => {
        opened = true;
        remember();
      };
      window.addEventListener("blur", onLeave, { once: true });
      document.addEventListener("visibilitychange", onLeave, { once: true });

      window.location.href = `whatsapp://send?${query}`;

      if (known()) return;

      window.setTimeout(
        () => {
          window.removeEventListener("blur", onLeave);
          document.removeEventListener("visibilitychange", onLeave);
          if (opened || document.visibilityState !== "visible" || !document.hasFocus()) return;
          window.open(`https://web.whatsapp.com/send?${query}`, "_blank", "noopener,noreferrer");
        },
        FALLBACK_MS,
      );
    };

    // Capture phase so it runs before component handlers (e.g. the wizard closing itself).
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
