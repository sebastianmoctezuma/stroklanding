import type { CSSProperties, ReactNode } from "react";
import { AppWindow, Building2, Check, ServerCog } from "lucide-react";
import { MetalObject } from "@/components/metal/metal-object";
import { useMessages, useTranslations } from "next-intl";
import { contactEmail, socials, whatsappUrl } from "@/lib/contact";
import { StrokLogo } from "./logo";
import { BrandIcon, type Brand } from "./brand-icons";
import { HeroBackdrop } from "./hero-backdrop";
import { ProblemExplorer } from "./problem-explorer";
import { ProcessBuilder } from "./process-builder";
import { FaqList } from "./faq";
import { ProjectButton } from "./project-wizard";
import Image from "next/image";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

type ServiceItem = { name: string; description: string; points: string[] };
type AboutItem = { name: string; description: string };

/**
 * Section rule: a hairline that traces across, with the folio (number and
 * section name) set on the rule itself at its right end.
 */
function SectionRule({ index, name }: { index: number; name: string }) {
  return (
    <div className="flex items-center">
      <div data-rule className="h-px flex-1 bg-line-strong" />
      <p data-reveal="fade" style={delay(200)} className="pl-4 text-[0.75rem] text-faint" data-section={index}>
        {name}
      </p>
    </div>
  );
}

function SectionHead({
  index,
  name,
  id,
  title,
  lead,
}: {
  index: number;
  name: string;
  id: string;
  title: string;
  lead: string;
}) {
  return (
    <>
      <SectionRule index={index} name={name} />
      <div className="grid grid-cols-4 gap-y-6 pt-10 sm:pt-12 lg:grid-cols-12">
        <h2
          id={id}
          data-reveal="title"
          style={delay(80)}
          className="col-span-4 font-display text-[clamp(2.1rem,4.2vw,3.4rem)] font-semibold leading-[1.02] lg:col-span-7"
        >
          {title}
        </h2>
        <p
          data-reveal
          style={delay(160)}
          className="col-span-4 max-w-[30rem] self-end text-[1.0625rem] leading-relaxed text-muted-foreground lg:col-span-4 lg:col-start-9 lg:pl-6"
        >
          {lead}
        </p>
      </div>
    </>
  );
}

export function Hero() {
  const t = useTranslations("hero");
  const tn = useTranslations("nav");
  const messages = useMessages() as { hero: { trust: string[]; marquee: string[] } };
  const { t: ts, frame, panelBody } = usePanelParts();
  const marquee = messages.hero.marquee;

  return (
    <section id="top" className="relative isolate overflow-hidden pt-28 text-center sm:pt-36">
      <HeroBackdrop />
      <div className="shell flex flex-col items-center">
        <Image
          src="/3d/s-icon-v5.png"
          alt={t("figureCaption")}
          width={400}
          height={400}
          priority
          sizes="(min-width: 640px) 136px, 108px"
          className="hero-icon mx-auto block size-[108px] drop-shadow-[0_18px_30px_rgb(0_0_0/0.5)] sm:size-[136px]"
        />
        <h1
          className="enter mt-8 max-w-[24ch] font-display text-[clamp(2rem,3.7vw,3.5rem)] font-semibold leading-[1.04] text-balance text-fg"
          style={delay(120)}
        >
          {t("title")}
        </h1>
        <ul className="enter mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[0.875rem] text-muted-foreground" style={delay(200)}>
          {messages.hero.trust.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-3.5 text-(--dot)">
                <path d="m3.5 8.5 3 3 6-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {item}
            </li>
          ))}
        </ul>
        <p className="enter mt-6 max-w-[40rem] text-[1.0625rem] leading-relaxed text-muted-foreground sm:text-lg" style={delay(260)}>
          {t("lead")}
        </p>
        <div className="enter mt-9 flex flex-wrap items-center justify-center gap-3" style={delay(320)}>
          <ProjectButton label={tn("cta")} size="md" className="btn-glass btn-glass-lime" />
          <a
            href="#process"
            className="btn-glass press inline-flex h-13 items-center justify-center rounded-full px-6 text-[0.9375rem] font-semibold"
          >
            {t("secondary")}
          </a>
        </div>
      </div>

      {/* lo que construimos, en una banda que corre (en lugar de logos de clientes) */}
      <div className="enter relative mt-16 sm:mt-24" style={delay(420)} aria-label={t("marqueeLabel")}>
        <div className="marquee-mask overflow-hidden">
          <ul className="marquee flex w-max items-center gap-12 pr-12 font-display text-[clamp(1.05rem,1.6vw,1.35rem)] font-semibold tracking-[-0.01em] text-fg/45">
            {[...marquee, ...marquee].map((item, k) => (
              <li key={`${item}-${k}`} aria-hidden={k >= marquee.length} className="flex items-center gap-12 whitespace-nowrap">
                {item}
                <span className="size-1.5 rounded-full bg-(--dot) opacity-70" />
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* el producto asomándose, como una ventana real */}
      <div className="shell relative mt-14 sm:mt-20">
        <div className="hero-window enter mx-auto max-w-[64rem] text-left" style={delay(520)}>
          {frame(ts("app"), panelBody)}
        </div>
      </div>
    </section>
  );
}

const SERVICE_ART = [
  { kind: "software", poster: "/3d/metal-software-v1.png" },
  { kind: "web", poster: "/3d/metal-web-v1.png" },
  { kind: "ai", poster: "/3d/metal-ai-v1.png" },
] as const;

export function Services() {
  const t = useTranslations("services");
  const tn = useTranslations("nav");
  const messages = useMessages() as { services: { items: ServiceItem[] } };
  const items = messages.services.items;

  return (
    <section id="services" aria-labelledby="services-title" className="relative pb-28 pt-24 sm:pb-36 sm:pt-32">
      <div className="shell">
        <SectionHead index={1} name={tn("services")} id="services-title" title={t("title")} lead={t("lead")} />

        <ol className="mt-16 sm:mt-24">
          {items.map((item, i) => (
            <li key={item.name} className="group relative">
              <div data-rule style={delay(i * 60)} className="h-px bg-line" />
              {/* Dos columnas: a la izquierda qué es y para qué te sirve; a la derecha qué incluye. */}
              <div className="grid grid-cols-4 gap-y-8 py-10 sm:py-12 lg:grid-cols-12 lg:gap-x-10">
                <div data-reveal style={delay(60 + i * 60)} className="col-span-4 lg:col-span-5">
                  <div className="flex items-center gap-5">
                    <MetalObject
                      kind={(SERVICE_ART[i] ?? SERVICE_ART[0]).kind}
                      poster={(SERVICE_ART[i] ?? SERVICE_ART[0]).poster}
                      sizes="(min-width: 640px) 136px, 104px"
                      phase={i * 2.3}
                      className="-my-5 -ml-4 size-[104px] shrink-0 sm:size-[136px]"
                    />
                    <h3 className="font-display text-[clamp(1.5rem,2.4vw,2.1rem)] font-semibold leading-[1.08] text-fg">
                      {item.name}
                    </h3>
                  </div>
                  <p className="mt-5 max-w-[30rem] text-[1.0625rem] leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
                {/* Lo que incluye: placa con los puntos en rejilla de 2. Sin etiqueta "Incluye" repetida por fila: las palomitas ya lo dicen (el nombre accesible sí la lleva). */}
                <div data-reveal style={delay(120 + i * 60)} className="col-span-4 lg:col-span-7">
                  <ul
                    aria-label={`${t("includes")}: ${item.name}`}
                    className="includes-plate grid overflow-hidden rounded-2xl sm:grid-cols-2"
                  >
                    {item.points.map((point) => (
                      <li key={point} className="includes-cell flex items-start gap-3 px-4 py-4 text-[0.9375rem] leading-snug text-fg/90">
                        <span aria-hidden="true" className="mt-[0.15rem] grid size-[1.05rem] shrink-0 place-items-center rounded-[0.3rem] bg-lime text-[#0b0b0b]">
                          <Check className="size-3" strokeWidth={3.2} />
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>
        <div data-rule className="h-px bg-line" />
      </div>
    </section>
  );
}

type Kpi = { label: string; value: string; delta: string };

/**
 * The visitor's own problems, in their words. Each one sits in a double-bezel
 * card: a hairline tray holding a raised plate.
 */
export function Problems() {
  const t = useTranslations("problems");
  return (
    <section aria-labelledby="problems-title" className="relative py-24 sm:py-36">
      <div className="shell">
        <ProblemExplorer
          lead={t("lead")}
          cta={<ProjectButton label={t("cta")} size="md" />}
        />
      </div>
    </section>
  );
}

/**
 * An illustrative system, drawn in HTML: the kind of operations panel Strok
 * builds. Clearly labelled as an example with sample data.
 */
/** Piezas del panel de operación de ejemplo (se usan en el hero). */
function usePanelParts() {
  const t = useTranslations("showcase");
  const m = useMessages() as {
    showcase: {
      nav: string[];
      kpis: Kpi[];
      cols: string[];
      orders: string[][];
      days: string[];
    };
  };
  const { nav, kpis, cols, orders, days } = m.showcase;
  const bars = [52, 64, 48, 78, 92, 70, 34];
  const statusTone = ["bg-fg", "bg-lime", "bg-faint", "bg-fg"];
  const frame = (title: string, body: ReactNode) => (
          <figure className="relative">
            <div className="rounded-[1.75rem] bg-well p-2 ring-1 ring-line sm:p-2.5">
              <div className="overflow-hidden rounded-[calc(1.75rem-0.5rem)] bg-surface-raised shadow-[inset_0_1px_0_var(--tint)] ring-1 ring-line">
                {/* Window bar */}
                <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <span className="flex gap-1.5" aria-hidden="true">
                      <span className="size-2.5 rounded-full bg-line-strong" />
                      <span className="size-2.5 rounded-full bg-line-strong" />
                      <span className="size-2.5 rounded-full bg-line-strong" />
                    </span>
                    <span className="text-[0.8125rem] font-medium text-fg">{title}</span>
                  </div>
                  <span className="rounded-full bg-well px-3 py-1 text-[0.6875rem] text-muted-foreground ring-1 ring-line">
                    {t("badge")}
                  </span>
                </div>

  {body}
              </div>
            </div>
          </figure>
  );
  const panelBody = (
              <div className="grid md:grid-cols-[11rem_1fr]">
                {/* Sidebar */}
                <nav aria-hidden="true" className="hidden border-r border-line p-3 md:block">
                  {nav.map((item, i) => (
                    <div
                      key={item}
                      className={`rounded-lg px-3 py-2 text-[0.8125rem] ${i === 0 ? "bg-tint text-fg" : "text-muted-foreground"}`}
                    >
                      {item}
                    </div>
                  ))}
                </nav>

                <div className="space-y-4 p-4 sm:p-6">
                  {/* KPIs */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {kpis.map((k, i) => (
                      <div key={k.label} className="rounded-xl bg-well p-4 ring-1 ring-line">
                        <p className="text-[0.75rem] text-muted-foreground">{k.label}</p>
                        <p className="mt-2 font-display text-[2rem] font-semibold leading-none text-fg tabular">{k.value}</p>
                        <p className="mt-2 flex items-center gap-1.5 text-[0.75rem] text-faint">
                          <span className={`size-1.5 rounded-full ${i === 0 ? "bg-lime" : "bg-line-strong"}`} />
                          {k.delta}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
                    {/* Orders table */}
                    <div className="rounded-xl ring-1 ring-line">
                      <p className="border-b border-line px-4 py-3 text-[0.8125rem] font-medium text-fg">{t("ordersTitle")}</p>
                      <table className="w-full text-left text-[0.8125rem]">
                        <thead className="text-faint">
                          <tr>
                            {cols.map((c, i) => (
                              <th
                                key={c}
                                scope="col"
                                className={`px-4 py-2.5 font-normal ${i === 1 ? "hidden sm:table-cell" : ""} ${i === 2 ? "text-right" : ""}`}
                              >
                                {c}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {orders.map((row, r) => (
                            <tr key={row[0]} className="border-t border-line">
                              <td className="px-4 py-3 font-mono text-[0.75rem] text-muted-foreground tabular">{row[0]}</td>
                              <td className="hidden px-4 py-3 text-fg sm:table-cell">{row[1]}</td>
                              <td className="px-4 py-3 text-right text-fg tabular">{row[2]}</td>
                              <td className="px-4 py-3">
                                <span className="inline-flex items-center gap-2 text-muted-foreground">
                                  <span className={`size-1.5 rounded-full ${statusTone[r]}`} />
                                  {row[3]}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Weekly chart */}
                    <div className="flex flex-col rounded-xl p-4 ring-1 ring-line">
                      <p className="text-[0.8125rem] font-medium text-fg">{t("chartTitle")}</p>
                      <div className="mt-5 flex flex-1 items-end gap-2" aria-hidden="true">
                        {bars.map((h, i) => (
                          <div key={i} className="flex flex-1 flex-col items-center gap-2">
                            <div className="flex h-32 w-full items-end">
                              <div
                                className={`w-full rounded-md ${i === 4 ? "bg-lime" : "bg-line-strong"}`}
                                style={{ height: `${h}%` }}
                              />
                            </div>
                            <span className="text-[0.6875rem] text-faint">{days[i]}</span>
                          </div>
                        ))}
                      </div>
                      <p className="mt-4 flex items-center gap-2 border-t border-line pt-3 text-[0.75rem] text-muted-foreground">
                        <svg viewBox="0 0 16 16" fill="none" className="size-3.5 shrink-0" aria-hidden="true">
                          <path d="m3.5 8.5 3 3 6-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        {t("auto")}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
  );

  return { t, frame, panelBody };
}



export function Process() {
  const t = useTranslations("process");
  const tn = useTranslations("nav");

  return (
    <section id="process" aria-labelledby="process-title" className="relative bg-surface-raised/60 pb-24 pt-24 sm:pb-32 sm:pt-32">
      <div className="shell">
        <SectionHead index={2} name={tn("process")} id="process-title" title={t("title")} lead={t("lead")} />
        <ProcessBuilder />
      </div>
    </section>
  );
}

type WhyItem = { name: string; description: string };

/** Line icons for the commitments, one stroke weight, drawn for this page. */
const WHY_ICONS = [
  // price tag
  <path key="0" d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.7 7.7a1 1 0 0 1-1.4 0L3.5 12.2ZM8 8h.01" />,
  // calendar with tick
  <path key="1" d="M4 6.5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6.5ZM4 10h16M8.5 3.5v4M15.5 3.5v4M9 14.5l2 2 4-4" />,
  // fast forward
  <path key="2" d="M4 6.5v11l7-5.5-7-5.5ZM12 6.5v11l7-5.5-7-5.5Z" />,
  // two people
  <path key="3" d="M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3.5 19c.6-3 2.8-4.5 5.5-4.5s4.9 1.5 5.5 4.5M16 5.5a2.6 2.6 0 0 1 0 5.2M17.5 14.6c1.6.6 2.7 2 3 4.4" />,
  // clock
  <path key="4" d="M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17ZM12 7.5V12l3 2" />,
  // shield with tick
  <path key="5" d="M12 3.5 5 6v5.5c0 4.3 3 7.6 7 9 4-1.4 7-4.7 7-9V6l-7-2.5ZM9 12l2 2 4-4" />,
];

export function Why() {
  const t = useTranslations("why");
  const tn = useTranslations("nav");
  const messages = useMessages() as { why: { items: WhyItem[] } };
  const items = messages.why.items;

  return (
    <section id="why" aria-labelledby="why-title" className="relative pb-28 pt-24 sm:pb-36 sm:pt-32">
      <div className="shell">
        <SectionHead index={3} name={tn("why")} id="why-title" title={t("title")} lead={t("lead")} />
        <ul className="mt-14 grid gap-x-12 sm:mt-20 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <li key={item.name} className="relative">
              <div data-rule style={delay((i % 3) * 70)} className="h-px bg-line-strong" />
              <div data-reveal style={delay(80 + (i % 3) * 70)} className="pb-10 pt-7">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="size-7 text-fg"
                >
                  {WHY_ICONS[i]}
                </svg>
                <h3 className="mt-5 font-display text-[1.35rem] font-semibold leading-tight text-fg">{item.name}</h3>
                <p className="mt-3 max-w-[24rem] text-[1rem] leading-relaxed text-muted-foreground">{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// Sistemas en producción · Apps y plataformas web · Distintas industrias
const ABOUT_ICONS = [ServerCog, AppWindow, Building2];

export function About() {
  const t = useTranslations("about");
  const tn = useTranslations("nav");
  const messages = useMessages() as { about: { items: AboutItem[] } };
  const items = messages.about.items;

  return (
    <section id="about" aria-labelledby="about-title" className="relative pb-28 pt-24 sm:pb-36 sm:pt-32">
      <div className="shell">
        <SectionRule index={4} name={tn("about")} />
        <div className="grid grid-cols-4 gap-y-12 pt-10 sm:pt-12 lg:grid-cols-12">
          <div className="col-span-4 lg:col-span-5 lg:pr-10">
            <h2
              id="about-title"
              data-reveal="title"
              style={delay(80)}
              className="font-display text-[clamp(2.1rem,4.2vw,3.4rem)] font-semibold leading-[1.02]"
            >
              {t("title")}
            </h2>
            <p data-reveal style={delay(160)} className="mt-7 max-w-[30rem] text-[1.0625rem] leading-relaxed text-muted-foreground sm:text-lg">
              {t("lead")}
            </p>
          </div>
          <dl className="col-span-4 lg:col-span-6 lg:col-start-7">
            {items.map((item, i) => (
              <div key={item.name} className="relative">
                <div data-rule style={delay(120 + i * 70)} className="h-px bg-line" />
                <div data-reveal style={delay(180 + i * 70)} className="grid grid-cols-[auto_1fr] gap-x-5 py-7">
                  <span aria-hidden="true" className="grid size-11 place-items-center rounded-xl bg-well text-fg ring-1 ring-line">
                    {(() => {
                      const Icon = ABOUT_ICONS[i] ?? ABOUT_ICONS[0];
                      return <Icon className="size-5" strokeWidth={1.6} />;
                    })()}
                  </span>
                  <div className="grid gap-x-8 gap-y-2 sm:grid-cols-[12rem_1fr]">
                    <dt className="font-display text-[1.25rem] font-semibold leading-tight text-fg">{item.name}</dt>
                    <dd className="text-[1.0625rem] leading-relaxed text-muted-foreground">{item.description}</dd>
                  </div>
                </div>
              </div>
            ))}
            <div data-rule style={delay(120 + items.length * 70)} className="h-px bg-line" />
          </dl>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  const t = useTranslations("faq");
  const tn = useTranslations("nav");
  return (
    <section id="faq" aria-labelledby="faq-title" className="relative pb-28 pt-24 sm:pb-36 sm:pt-32">
      <div className="shell">
        <SectionHead index={5} name={tn("faq")} id="faq-title" title={t("title")} lead={t("lead")} />
        <FaqList />
      </div>
    </section>
  );
}

export function Contact() {
  const t = useTranslations("contact");
  const tn = useTranslations("nav");
  const tw = useTranslations("whatsapp");

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-surface-raised/60 pb-28 pt-24 sm:pb-40 sm:pt-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 hidden w-[44%] md:block">
        <MetalObject kind="chat" poster="/3d/metal-chat-v1.png" sizes="34vw" className="absolute! right-[6%] top-[14%] aspect-square w-[min(30vw,26rem)]" />
        <MetalObject kind="coin" poster="/3d/metal-coin-v1.png" sizes="24vw" phase={3.4} className="absolute! right-[40%] top-[58%] aspect-square w-[min(18vw,15rem)]" />
      </div>
      <div className="shell relative">
        <SectionRule index={6} name={tn("contact")} />
        <div className="pt-10 sm:pt-12">
          <h2
            id="contact-title"
            data-reveal="title"
            style={delay(80)}
            className="max-w-[18ch] font-display text-[clamp(2.4rem,5.4vw,4.75rem)] font-semibold leading-[0.98] text-balance"
          >
            {t("title")}
          </h2>
          <p data-reveal style={delay(160)} className="mt-7 max-w-[34rem] text-[1.0625rem] leading-relaxed text-muted-foreground sm:text-lg">
            {t("lead")}
          </p>
          <div data-reveal style={delay(240)} className="mt-11 flex flex-wrap items-center gap-x-8 gap-y-5">
            <ProjectButton label={t("cta")} size="lg" />
            <a
              href={whatsappUrl(tw("message"))}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[0.9375rem] text-muted-foreground underline decoration-line-strong decoration-1 underline-offset-[6px] transition-colors duration-200 hover:text-fg hover:decoration-fg"
            >
              {t("direct")}
            </a>
            {contactEmail && (
              <p className="text-[0.9375rem] text-muted-foreground">
                {t("email")}{" "}
                <a
                  href={`mailto:${contactEmail}`}
                  className="text-fg underline decoration-line-strong underline-offset-[6px] transition-colors duration-200 hover:decoration-fg"
                >
                  {contactEmail}
                </a>
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  const t = useTranslations("footer");
  const tn = useTranslations("nav");
  const tw = useTranslations("whatsapp");
  const year = new Date().getFullYear();
  const links = ["services", "process", "about", "contact"] as const;
  const profiles = [
    ...socials.map((s) => ({ brand: s.brand as Brand, name: s.name, url: s.url })),
    { brand: "whatsapp" as Brand, name: "WhatsApp", url: whatsappUrl(tw("message")) },
  ];

  return (
    <footer className="relative">
      <div className="shell">
        <div className="grid gap-10 border-t border-line py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <StrokLogo className="text-[1.15rem] text-fg" />
            <p className="mt-4 font-display text-[0.9375rem] tracking-[-0.01em] text-muted-foreground">{t("tagline")}</p>
          </div>

          <nav aria-label={t("nav")}>
            <ul className="space-y-2.5 text-[0.9375rem]">
              {links.map((id) => (
                <li key={id}>
                  <a href={`#${id}`} className="text-muted-foreground transition-colors duration-150 hover:text-fg">
                    {tn(id)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-[0.8125rem] text-faint">{t("follow")}</p>
            <ul className="mt-3 flex gap-2">
              {profiles.map((p) => (
                <li key={p.brand}>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer me"
                    aria-label={p.name}
                    title={p.name}
                    className="press grid size-11 place-items-center rounded-full bg-well text-fg ring-1 ring-line hover:bg-tint hover:ring-line-strong"
                  >
                    <BrandIcon brand={p.brand} className="size-[1.125rem]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-1 border-t border-line py-6 text-[0.8125rem] text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            {t("studio")} · {t("location")}
          </p>
          <p className="tabular">
            © {year} Strok. {t("rights")}
          </p>
        </div>
      </div>
    </footer>
  );
}
