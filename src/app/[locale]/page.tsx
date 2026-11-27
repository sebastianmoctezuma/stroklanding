import { setRequestLocale } from "next-intl/server";
import { RevealObserver } from "@/components/reveal-observer";
import { About, Contact, Hero, Problems, Process, Services, Showcase, SiteFooter, Why, Faq } from "@/components/sections";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { ProjectWizard } from "@/components/project-wizard";
import { SiteHeader } from "@/components/site-header";
import { StructuredData } from "@/components/structured-data";
import { WhatsAppDirect } from "@/components/whatsapp-direct";
import { WhatsAppPending } from "@/components/whatsapp-pending";

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <StructuredData locale={locale} />
      <SiteHeader />
      <main id="main" className="relative isolate">
        <Hero />
        <Problems />
        <Services />
        <Showcase />
        <Process />
        <Why />
        <About />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
      <FloatingWhatsApp />
      <ProjectWizard />
      <RevealObserver />
      <WhatsAppDirect />
      <WhatsAppPending />
    </>
  );
}
