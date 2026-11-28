"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useTransition,
} from "react";
import { getPathname, usePathname } from "@/i18n/navigation";
import { useRouter } from "next/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { TooltipProvider } from "@/components/ui/tooltip";
import { StrokLogo } from "./logo";
import { ProjectButton } from "./project-wizard";

const SECTIONS = ["services", "process", "about", "contact"] as const;
type Section = (typeof SECTIONS)[number];

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const EASE_DRAWER = [0.32, 0.72, 0, 1] as const;
// Apple-style spring: quick, barely any bounce. Interruptible when the pointer changes its mind.

/** El sitio es solo oscuro: se limpia la preferencia de tema claro que haya quedado guardada. */
function useDarkOnly() {
  useLayoutEffect(() => {
    document.documentElement.removeAttribute("data-theme");
    try {
      localStorage.removeItem("strok-theme");
    } catch {}
  }, []);
}

export function SiteHeader() {
  useDarkOnly();
  const t = useTranslations("nav");
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<Section | null>(null);
  const reduce = useReducedMotion();
  const glassRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  // The lens filter is sized in pixels, so it follows the bar as it resizes or the menu opens.
  useEffect(() => {
    const el = glassRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      setSize({
        width: Math.round(el.offsetWidth),
        height: Math.round(el.offsetHeight),
      });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const hero = document.getElementById("top");
      const limit = hero ? hero.offsetTop + hero.offsetHeight * 0.55 : 400;
      setPastHero(window.scrollY > limit);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track which section sits under the reading line.
  useEffect(() => {
    const els = SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as Section);
          else if (
            entry.target.id === "services" &&
            entry.boundingClientRect.top > 0
          )
            setActive(null);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <TooltipProvider delay={400}>
      <header className="fixed inset-x-0 top-0 z-50">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-sm focus:text-surface"
        >
          {t("skip")}
        </a>
        <LiquidFilter width={size.width} height={size.height} />
        <div className={`header-wrap ${pastHero || open ? "is-floating" : ""}`}>
        <div
          ref={glassRef}
          data-scrolled={scrolled}
          data-hero={!pastHero && !open}
          data-open={open}
          className="glass header-glass"
        >
          <div className="header-row flex h-(--header-h) items-center gap-2 lg:grid lg:grid-cols-[1fr_auto_1fr]">
            <nav aria-label={t("label")} className="hidden lg:block">
              <ul className="flex items-center gap-1">
                {SECTIONS.map((id) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      aria-current={active === id ? "location" : undefined}
                      className={`on-glass block px-3 py-2 text-[0.9375rem] transition-colors duration-150 hover:text-fg ${
                        active === id ? "text-fg" : "text-muted-foreground"
                      }`}
                    >
                      {t(id)}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <a
              href="#top"
              aria-label={t("home")}
              className="mr-auto rounded-md text-fg lg:mr-0 lg:justify-self-center"
            >
              <StrokLogo className="text-[1.15rem] sm:text-[1.4rem]" />
            </a>

            <div className="hidden items-center justify-end gap-1.5 lg:flex">
              <LanguageSwitch group="desktop" />
              <span className="ml-1">
                <ProjectButton label={t("cta")} size="sm" className="btn-glass btn-glass-lime" />
              </span>
            </div>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t("menuClose") : t("menuOpen")}
              className="press grid size-10 place-items-center rounded-lg text-fg hover:bg-tint lg:hidden"
            >
              <span className="relative block h-3 w-4">
                <span
                  className={`absolute left-0 h-[1.5px] w-4 rounded-full bg-current transition-transform duration-200 ease-out-expo ${
                    open ? "top-[5px] rotate-45" : "top-0.5"
                  }`}
                />
                <span
                  className={`absolute left-0 h-[1.5px] w-4 rounded-full bg-current transition-transform duration-200 ease-out-expo ${
                    open ? "top-[5px] -rotate-45" : "top-[8.5px]"
                  }`}
                />
              </span>
            </button>
          </div>

          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                id="mobile-menu"
                key="menu"
                initial={{ height: 0, opacity: 0 }}
                animate={{
                  height: "auto",
                  opacity: 1,
                  transition: {
                    duration: reduce ? 0 : 0.32,
                    ease: EASE_DRAWER,
                  },
                }}
                // Exit faster than enter: the system is responding, not presenting.
                exit={{
                  height: 0,
                  opacity: 0,
                  transition: { duration: reduce ? 0 : 0.2, ease: EASE_OUT },
                }}
                className="overflow-hidden lg:hidden"
              >
                <nav
                  aria-label={t("label")}
                  className="border-t border-line px-5 pb-4 pt-2 sm:px-8"
                >
                  <ul>
                    {SECTIONS.map((id, i) => (
                      <motion.li
                        key={id}
                        initial={{ opacity: 0, transform: "translateY(-6px)" }}
                        animate={{ opacity: 1, transform: "translateY(0px)" }}
                        transition={{
                          duration: reduce ? 0 : 0.28,
                          delay: reduce ? 0 : 0.04 + i * 0.04,
                          ease: EASE_OUT,
                        }}
                      >
                        <a
                          href={`#${id}`}
                          onClick={() => setOpen(false)}
                          className="-mx-3 flex items-center justify-between rounded-lg px-3 py-3.5 text-[1.0625rem] text-fg transition-colors duration-150 active:bg-tint"
                        >
                          {t(id)}
                        </a>
                      </motion.li>
                    ))}
                  </ul>
                  <div className="mt-2 flex items-center justify-between border-t border-line pt-3">
                    <LanguageSwitch group="mobile" />
                        </div>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        </div>
      </header>
    </TooltipProvider>
  );
}

const LIP = 30; // px of the bottom edge that act as the lens

/*
 * Lens map for the bar, built for its measured height. Green drives vertical
 * displacement. The body of the pane is neutral (no distortion, so content
 * reads clearly through it); the last LIP pixels fall away on an eased curve,
 * so the bottom edge samples the backdrop from higher up, the way a thick
 * convex edge compresses what is behind it. The top stays neutral: it sits on
 * the viewport edge, and sampling past it tears. The map only varies in Y.
 */
function lensMap(height: number) {
  const at = (px: number) => Math.max(0, (height - px) / height).toFixed(4);
  const stops = [
    [0, 128],
    [at(LIP), 128],
    [at(LIP * 0.62), 116],
    [at(LIP * 0.34), 88],
    [at(LIP * 0.14), 44],
    [1, 0],
  ]
    .map(([o, g]) => `<stop offset="${o}" stop-color="rgb(128,${g},128)"/>`)
    .join("");
  return (
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="8" height="${height}" viewBox="0 0 8 ${height}" preserveAspectRatio="none"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">${stops}</linearGradient></defs><rect width="8" height="${height}" fill="url(#g)"/></svg>`,
    )
  );
}

const ONLY_R = "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0";
const ONLY_G = "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0";
const ONLY_B = "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0";

/**
 * The lens bends red, green and blue by slightly different amounts and adds
 * them back together, which leaves a thin colour fringe where content crosses
 * the lip: the dispersion that makes glass read as glass rather than as blur.
 * Filter primitives are sized in pixels from the measured bar; percentages
 * would resolve against this zero-size <svg> and collapse the map.
 */
function LiquidFilter({ width, height }: { width: number; height: number }) {
  if (!width || !height) return null;
  return (
    <svg aria-hidden="true" className="pointer-events-none absolute size-0">
      <defs>
        <filter
          id="strok-liquid"
          filterUnits="userSpaceOnUse"
          x="0"
          y="0"
          width={width}
          height={height}
          colorInterpolationFilters="sRGB"
        >
          <feImage
            href={lensMap(height)}
            x="0"
            y="0"
            width={width}
            height={height}
            preserveAspectRatio="none"
            result="map"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="map"
            scale="50"
            xChannelSelector="R"
            yChannelSelector="G"
            result="dr"
          />
          <feColorMatrix in="dr" type="matrix" values={ONLY_R} result="r" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="map"
            scale="46"
            xChannelSelector="R"
            yChannelSelector="G"
            result="dg"
          />
          <feColorMatrix in="dg" type="matrix" values={ONLY_G} result="g" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="map"
            scale="42"
            xChannelSelector="R"
            yChannelSelector="G"
            result="db"
          />
          <feColorMatrix in="db" type="matrix" values={ONLY_B} result="b" />
          <feBlend in="r" in2="g" mode="screen" result="rg" />
          <feBlend in="rg" in2="b" mode="screen" />
        </filter>
      </defs>
    </svg>
  );
}

const LANG_SWITCH_CSS = `
::view-transition-old(root),::view-transition-new(root){animation-duration:180ms;animation-timing-function:cubic-bezier(0.2,0,0,1)}
.enter,.hero-icon,.hero-dunes,.assemble-piece,.assemble-ghost{animation:none!important;opacity:1!important}`;

function LanguageSwitch({ group }: { group: string }) {
  const t = useTranslations("nav");
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();
  // Optimista: el indicador se mueve en el mismo frame del clic, sin esperar a la navegación.
  const [shown, setShown] = useState<Locale>(locale);
  const [seen, setSeen] = useState<Locale>(locale);
  if (seen !== locale) {
    setSeen(locale);
    setShown(locale);
  }
  const idx = Math.max(0, routing.locales.indexOf(shown));

  const change = (next: Locale) => {
    if (next === locale) return;
    setShown(next);
    const root = document.documentElement;
    const hash = window.location.hash;
    // React reescribe los atributos de <html> al cambiar de locale, así que las reglas del
    // cambio viven en un <style> propio: fundido corto y sin repetir las entradas del hero.
    const style = document.createElement("style");
    style.textContent = LANG_SWITCH_CSS;
    document.head.appendChild(style);
    const navigate = () =>
      new Promise<void>((resolve) => {
        const done = () => {
          mo.disconnect();
          clearTimeout(timer);
          resolve();
        };
        // <html lang> trae región (es-MX), así que basta con que cambie.
        const from = root.lang;
        const mo = new MutationObserver(() => root.lang !== from && done());
        const timer = setTimeout(done, 1500);
        mo.observe(root, { attributes: true, attributeFilter: ["lang"] });
        // Se fija la cookie aquí y se navega directo a la URL final: sin el rebote /es → 307 → /
        // que hace el middleware cuando se pasa por el router de next-intl (2 viajes menos).
        document.cookie = `NEXT_LOCALE=${next}; path=/; SameSite=Lax`;
        startTransition(() => {
          router.replace(`${getPathname({ href: pathname, locale: next })}${hash}`, { scroll: false });
        });
      });
    const finish = () => setTimeout(() => style.remove(), 400);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Deja pintar el indicador ya movido y después un solo fundido corto de la página.
    requestAnimationFrame(() => {
      if (!reduceMotion && "startViewTransition" in document) {
        document.startViewTransition(navigate).finished.finally(finish);
      } else navigate().then(finish);
    });
  };

  return (
    <div
      role="group"
      aria-label={t("language")}
      aria-busy={pending}
      data-group={group}
      className="lang-switch relative grid grid-cols-2 rounded-lg bg-well p-0.5"
    >
      <span
        aria-hidden="true"
        className="lang-thumb pointer-events-none absolute inset-y-0.5 left-0.5 w-[calc(50%-0.125rem)] rounded-md bg-tint-strong shadow-[0_1px_2px_rgb(0_0_0/0.25)]"
        style={{ transform: `translateX(${idx * 100}%)` }}
      />
      {routing.locales.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          onClick={() => change(l)}
          aria-pressed={l === shown}
          className={`relative h-9 min-w-10 rounded-md px-2.5 text-[0.75rem] font-medium uppercase tracking-[0.06em] transition-colors duration-200 ${
            l === shown ? "text-fg" : "text-faint hover:text-fg"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

