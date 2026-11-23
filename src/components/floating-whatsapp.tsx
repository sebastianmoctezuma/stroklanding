"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { whatsappUrl } from "@/lib/contact";
import { BrandIcon } from "./brand-icons";

/**
 * Mobile-only WhatsApp button. It appears once the hero's CTA has scrolled
 * away and steps aside while the contact section (which has its own CTA) is
 * on screen, so there is always exactly one obvious way to write.
 */
export function FloatingWhatsApp() {
  const t = useTranslations("whatsapp");
  const [heroGone, setHeroGone] = useState(false);
  const [contactIn, setContactIn] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    const contact = document.getElementById("contact");
    const ios: IntersectionObserver[] = [];
    if (hero) {
      const io = new IntersectionObserver(([e]) => setHeroGone(!e.isIntersecting), { rootMargin: "-35% 0px 0px 0px" });
      io.observe(hero);
      ios.push(io);
    }
    if (contact) {
      const io = new IntersectionObserver(([e]) => setContactIn(e.isIntersecting), { threshold: 0.15 });
      io.observe(contact);
      ios.push(io);
    }
    return () => ios.forEach((io) => io.disconnect());
  }, []);

  const visible = heroGone && !contactIn;

  return (
    <a
      href={whatsappUrl(t("message"))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("float")}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 grid size-14 place-items-center rounded-full bg-lime text-on-lime shadow-[0_1px_0_rgb(255_255_255/0.45)_inset,0_12px_30px_-10px_rgb(0_0_0/0.55)] transition-[opacity,transform] duration-300 ease-out-expo active:scale-95 lg:hidden ${
        visible ? "translate-y-0 scale-100 opacity-100" : "pointer-events-none translate-y-4 scale-90 opacity-0"
      }`}
    >
      <BrandIcon brand="whatsapp" className="size-7" />
    </a>
  );
}
