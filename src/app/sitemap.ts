import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/contact";

/** One page, two languages. Spanish lives at the root; each entry declares its alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { "es-MX": `${siteUrl}/`, en: `${siteUrl}/en`, "x-default": `${siteUrl}/` };
  const lastModified = new Date();
  return [
    { url: `${siteUrl}/`, lastModified, changeFrequency: "monthly", priority: 1, alternates: { languages } },
    { url: `${siteUrl}/en`, lastModified, changeFrequency: "monthly", priority: 0.9, alternates: { languages } },
  ];
}
