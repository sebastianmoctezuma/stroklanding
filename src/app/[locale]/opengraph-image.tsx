import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import { SYMBOL_PIECES, WORDMARK_PATH } from "@/components/logo";
import { routing } from "@/i18n/routing";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "STROK";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

/** Share card: the mark, the wordmark and the main message, in the page's own black and lime. */
export default async function OpenGraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "hero" });
  const tf = await getTranslations({ locale, namespace: "footer" });

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#0B0B0B",
          color: "#F5F5F7",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <svg width="52" height="71" viewBox="0 5 185 254">
            {SYMBOL_PIECES.map((points) => (
              <polygon key={points} points={points} fill="#F5F5F7" />
            ))}
          </svg>
          <svg width="196" height="35" viewBox="0 0 560.4 99.8">
            <path d={WORDMARK_PATH} fill="#F5F5F7" fillRule="evenodd" />
          </svg>
        </div>

        <div style={{ display: "flex", fontSize: 64, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2, maxWidth: 980 }}>
          {t("title")}
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 26 }}>
          <div style={{ display: "flex", padding: "12px 26px", borderRadius: 999, background: "#B6F23A", color: "#0B0B0B", fontWeight: 700 }}>
            {tf("studio")}
          </div>
          <div style={{ display: "flex", color: "#A1A1A6" }}>{tf("location")}</div>
        </div>
      </div>
    ),
    size,
  );
}
