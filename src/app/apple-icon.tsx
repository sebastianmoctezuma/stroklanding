import { ImageResponse } from "next/og";
import { SYMBOL_PIECES } from "@/components/logo";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0B0B0B" }}>
        <svg width="84" height="115" viewBox="0 5 185 254">
          {SYMBOL_PIECES.map((points) => (
            <polygon key={points} points={points} fill="#FFFFFF" />
          ))}
        </svg>
      </div>
    ),
    size,
  );
}
