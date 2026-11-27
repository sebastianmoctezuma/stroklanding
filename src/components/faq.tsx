"use client";

import { useMessages } from "next-intl";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

type QA = { q: string; a: string };

/** FAQ built on shadcn's Accordion. Only answers the owner has confirmed. */
export function FaqList() {
  const m = useMessages() as { faq: { items: QA[] } };
  return (
    <Accordion
      className="mt-12 border-t border-border sm:mt-16"
      defaultValue={[0]}
    >
      {m.faq.items.map((item, i) => (
        <AccordionItem
          key={item.q}
          value={i}
          className="border-b border-border"
        >
          <AccordionTrigger className="py-6 font-display text-[clamp(1.15rem,1.8vw,1.4rem)] font-semibold leading-snug hover:no-underline">
            {item.q}
          </AccordionTrigger>
          <AccordionContent className="pb-6">
            <p className="max-w-[46rem] text-[1.0625rem] leading-relaxed text-muted-foreground">
              {item.a}
            </p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
