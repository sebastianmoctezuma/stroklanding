
/**
 * Digits only, country code included (52 + 10 digits for México).
 * Pendiente: mientras no haya número de Strok, los botones de WhatsApp muestran
 * un aviso de "en camino" en lugar de abrir un chat (ver whatsapp-pending.tsx).
 */
export const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
export const whatsappReady = whatsappNumber.length >= 10;
export const WHATSAPP_PENDING_HREF = "#whatsapp-pendiente";

/** Empty until the domain exists; the UI hides email when unset. */
export const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "";

export function whatsappUrl(message: string) {
  if (!whatsappReady) return WHATSAPP_PENDING_HREF;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Dominio de producción (strok.com.mx redirige a www). */
const PRODUCTION_SITE = "https://www.strok.com.mx";

/** Public site URL for metadata, sitemap and structured data. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_ENV === "production" ? PRODUCTION_SITE : "") ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "") ||
  "http://localhost:3000"
).replace(/\/$/, "");

/**
 * Strok's own profiles. A network only appears in the site once its URL exists:
 * Instagram and TikTok are live; LinkedIn and Facebook show up when their env vars are set.
 */
export const socials = [
  { brand: "instagram", name: "Instagram", url: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "https://www.instagram.com/strokhq/" },
  { brand: "tiktok", name: "TikTok", url: process.env.NEXT_PUBLIC_TIKTOK_URL ?? "https://www.tiktok.com/@strokhq" },
  { brand: "linkedin", name: "LinkedIn", url: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "" },
  { brand: "facebook", name: "Facebook", url: process.env.NEXT_PUBLIC_FACEBOOK_URL ?? "" },
].filter((s) => s.url) as { brand: "instagram" | "tiktok" | "linkedin" | "facebook"; name: string; url: string }[];
