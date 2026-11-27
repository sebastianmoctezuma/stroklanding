"use client";

import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  useTransition,
} from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { StrokLogo } from "./logo";
import { ProjectButton } from "./project-wizard";

const SECTIONS = ["services", "process", "about", "contact"] as const;
type Section = (typeof SECTIONS)[number];

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const EASE_DRAWER = [0.32, 0.72, 0, 1] as const;
// Apple-style spring: quick, barely any bounce. Interruptible when the pointer changes its mind.
const PILL_SPRING = { type: "spring", duration: 0.32, bounce: 0.12 } as const;

/**
 * Switching locale re-renders <html> from the server layout, which drops the
 * data-theme attribute the toggle set. Re-apply the stored choice before paint.
 */
function useThemePersistence() {
  const locale = useLocale();
  useLayoutEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem("strok-theme");
    } catch {}
    const root = document.documentElement;
    if (stored === "light") root.setAttribute("data-theme", "light");
    else root.removeAttribute("data-theme");
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", stored === "light" ? "#f5f5f7" : "#0b0b0b");
  }, [locale]);
}

export function SiteHeader() {
  useThemePersistence();
  const t = useTranslations("nav");
  const [scrolled, setScrolled] = useState(false);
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
    const onScroll = () => setScrolled(window.scrollY > 8);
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
        <div
          ref={glassRef}
          data-scrolled={scrolled}
          data-open={open}
          className="glass"
        >
          <div className="shell flex h-(--header-h) items-center gap-2">
            <a
              href="#top"
              aria-label={t("home")}
              className="mr-auto rounded-md text-fg"
            >
              <StrokLogo className="text-[1.15rem] sm:text-[1.4rem]" />
            </a>

            <nav aria-label={t("label")} className="hidden lg:block">
              <ul className="flex items-center gap-1">
                {SECTIONS.map((id) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      aria-current={active === id ? "location" : undefined}
                      className={`on-glass block px-3 py-2 text-[0.875rem] transition-colors duration-150 hover:text-fg ${
                        active === id ? "text-fg" : "text-muted-foreground"
                      }`}
                    >
                      {t(id)}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="hidden items-center gap-1.5 lg:flex lg:pl-2">
              <LanguageSwitch group="desktop" />
              <ThemeToggle />
            </div>

            <span className="ml-1 hidden lg:block">
              <ProjectButton label={t("cta")} size="sm" />
            </span>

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
                  className="shell border-t border-line pb-4 pt-2"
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
                          <span className="text-[0.8125rem] text-faint tabular">
                            0{i + 1}
                          </span>
                        </a>
                      </motion.li>
                    ))}
                  </ul>
                  <div className="mt-2 flex items-center justify-between border-t border-line pt-3">
                    <LanguageSwitch group="mobile" />
                    <ThemeToggle />
                  </div>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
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

function LanguageSwitch({ group }: { group: string }) {
  const t = useTranslations("nav");
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();
  const reduce = useReducedMotion();

  const change = (next: Locale) => {
    if (next === locale) return;
    const hash = window.location.hash;
    startTransition(() => {
      router.replace(`${pathname}${hash}`, { locale: next, scroll: false });
    });
  };

  return (
    <LayoutGroup id={`lang-${group}`}>
      <div
        role="group"
        aria-label={t("language")}
        aria-busy={pending}
        className="relative flex rounded-lg bg-well p-0.5"
      >
        {routing.locales.map((l) => (
          <button
            key={l}
            type="button"
            lang={l}
            onClick={() => change(l)}
            aria-pressed={l === locale}
            className={`relative h-9 min-w-10 rounded-md px-2.5 text-[0.75rem] font-medium uppercase tracking-[0.06em] transition-colors duration-200 ${
              l === locale ? "text-fg" : "text-faint hover:text-fg"
            }`}
          >
            {l === locale && (
              <motion.span
                layoutId="lang-thumb"
                className="absolute inset-0 rounded-md bg-tint-strong shadow-[0_1px_2px_rgb(0_0_0/0.25)]"
                transition={reduce ? { duration: 0 } : PILL_SPRING}
              />
            )}
            <span className="relative">{l}</span>
          </button>
        ))}
      </div>
    </LayoutGroup>
  );
}

type Theme = "dark" | "light";

function subscribeTheme(onChange: () => void) {
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => mo.disconnect();
}
const readTheme = (): Theme =>
  document.documentElement.getAttribute("data-theme") === "light"
    ? "light"
    : "dark";

function ThemeToggle() {
  const t = useTranslations("nav");
  const theme = useSyncExternalStore<Theme>(
    subscribeTheme,
    readTheme,
    () => "dark",
  );

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    const apply = () => {
      document.documentElement.setAttribute("data-theme", next);
      document
        .querySelector('meta[name="theme-color"]')
        ?.setAttribute("content", next === "dark" ? "#0b0b0b" : "#f5f5f7");
      try {
        localStorage.setItem("strok-theme", next);
      } catch {}
    };
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    // One page-level crossfade instead of every element transitioning its own colours.
    if (!reduceMotion && "startViewTransition" in document)
      document.startViewTransition(apply);
    else apply();
  };

  const isLight = theme === "light";

  const label = isLight ? t("themeDark") : t("themeLight");

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <button
            type="button"
            onClick={toggle}
            aria-label={label}
            className="press relative grid size-10 place-items-center rounded-lg text-muted-foreground hover:bg-tint hover:text-fg"
          >
            {/* Both icons stay mounted; they trade places with scale, blur and opacity. */}
            <svg
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
              className={`absolute size-[1.125rem] transition-[opacity,transform,filter] duration-200 ease-out-expo ${
                isLight
                  ? "scale-50 opacity-0 blur-[3px]"
                  : "scale-100 opacity-100 blur-0"
              }`}
            >
              <path
                d="M16.5 11.2A6.7 6.7 0 0 1 8.8 3.5a6.7 6.7 0 1 0 7.7 7.7Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
            <svg
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
              className={`absolute size-[1.125rem] transition-[opacity,transform,filter] duration-200 ease-out-expo ${
                isLight
                  ? "scale-100 opacity-100 blur-0"
                  : "scale-50 opacity-0 blur-[3px]"
              }`}
            >
              <circle
                cx="10"
                cy="10"
                r="3.25"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M10 2.5v1.75M10 15.75v1.75M2.5 10h1.75M15.75 10h1.75M4.7 4.7l1.24 1.24M14.06 14.06l1.24 1.24M4.7 15.3l1.24-1.24M14.06 5.94l1.24-1.24"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        }
      />
      <TooltipContent side="bottom">{label}</TooltipContent>
    </Tooltip>
  );
}
