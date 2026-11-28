import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { siteUrl, socials, whatsappNumber, whatsappReady } from "@/lib/contact";

/**
 * schema.org data for search engines: who Strok is, where it is, what it
 * offers and how to reach it. Everything comes from the same copy and config
 * the page renders, so it can never claim something the page does not.
 */
export async function StructuredData({ locale }: { locale: string }) {
  const meta = await getTranslations({ locale, namespace: "meta" });
  const footer = await getTranslations({ locale, namespace: "footer" });
  const messages = (await import(`../../messages/${locale}.json`)).default as {
    services: { items: { name: string; description: string; points: string[] }[] };
    faq: { items: { q: string; a: string }[] };
  };
  const url = locale === routing.defaultLocale ? `${siteUrl}/` : `${siteUrl}/${locale}`;

  const graph = [
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#organization`,
      name: "Strok",
      alternateName: footer("studio"),
      description: meta("description"),
      slogan: footer("tagline"),
      url: `${siteUrl}/`,
      logo: `${siteUrl}/icon.svg`,
      image: `${siteUrl}/${locale}/opengraph-image`,
      ...(whatsappReady ? { telephone: `+${whatsappNumber}` } : {}),
      address: {
        "@type": "PostalAddress",
        addressLocality: "Tampico",
        addressRegion: "Tamaulipas",
        addressCountry: "MX",
      },
      // Based in Tampico, but the work is remote: Mexico first, and abroad.
      areaServed: [
        { "@type": "City", name: "Tampico" },
        { "@type": "State", name: "Tamaulipas" },
        { "@type": "Country", name: "México" },
        { "@type": "Place", name: "Worldwide" },
      ],
      knowsLanguage: ["es", "en"],
      ...(whatsappReady
        ? {
            contactPoint: {
              "@type": "ContactPoint",
              contactType: "sales",
              telephone: `+${whatsappNumber}`,
              url: `https://wa.me/${whatsappNumber}`,
              availableLanguage: ["Spanish", "English"],
            },
          }
        : {}),
      sameAs: socials.map((s) => s.url),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: footer("studio"),
        itemListElement: messages.services.items.map((item) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: item.name,
            // La frase visible habla del beneficio; para buscadores se suma lo que incluye.
            description: `${item.description} ${item.points.join(", ")}.`,
            provider: { "@id": `${siteUrl}/#organization` },
            areaServed: { "@type": "Country", name: "México" },
          },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: "Strok",
      inLanguage: ["es-MX", "en"],
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: meta("title"),
      description: meta("description"),
      inLanguage: locale === "es" ? "es-MX" : "en",
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      inLanguage: locale === "es" ? "es-MX" : "en",
      mainEntity: messages.faq.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
