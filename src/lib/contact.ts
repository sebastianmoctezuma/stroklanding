const DEFAULT_WHATSAPP = "528334394627";

/** Digits only, country code included (52 + 10 digits for México). */
export const whatsappNumber = (
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? DEFAULT_WHATSAPP
).replace(/\D/g, "");

/** Empty until the domain exists; the UI hides email when unset. */
export const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "";

export function whatsappUrl(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Public site URL for metadata, sitemap and structured data. Empty until the domain exists. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
  "http://localhost:3000"
).replace(/\/$/, "");

/**
 * STROK's own profiles. A network only appears in the site once its URL exists:
 * Instagram is live; LinkedIn and Facebook show up when their env vars are set.
 */
export const socials = [
  { brand: "instagram", name: "Instagram", url: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "https://www.instagram.com/strokmx/" },
  { brand: "linkedin", name: "LinkedIn", url: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "" },
  { brand: "facebook", name: "Facebook", url: process.env.NEXT_PUBLIC_FACEBOOK_URL ?? "" },
].filter((s) => s.url) as { brand: "instagram" | "linkedin" | "facebook"; name: string; url: string }[];
