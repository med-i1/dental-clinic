import { ImageResponse } from "next/og";
import { clinic, has } from "@/config/clinic";

export const alt = "Dental clinic";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The OG renderer can't shape Arabic text, so the card uses the English name for both languages.
export default async function Image() {
  const name = has.name() ? clinic.name.en : "Dental clinic";
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#12304a", padding: "80px", color: "#fff", fontFamily: "sans-serif" }}>
        <svg width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.3" strokeLinejoin="round">
          <path d="M8 3.5C5.6 3.5 4 5.3 4 7.9c0 2.1.8 3.7 1.4 5.5.6 1.9.8 4 1.3 5.9.3 1.3.9 2.2 1.7 2.2 1 0 1.3-1.1 1.6-2.6.3-1.6.7-3.4 2-3.4s1.7 1.8 2 3.4c.3 1.5.6 2.6 1.6 2.6.8 0 1.4-.9 1.7-2.2.5-1.9.7-4 1.3-5.9.6-1.8 1.4-3.4 1.4-5.5 0-2.6-1.6-4.4-4-4.4-1.8 0-2.6.9-4 .9s-2.2-.9-4-.9z" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ width: 72, height: 3, background: "#c6a66b", marginBottom: 28 }} />
          <div style={{ fontSize: 68, fontWeight: 700, letterSpacing: -1.5 }}>{name}</div>
          <div style={{ fontSize: 32, color: "rgba(255,255,255,0.72)", marginTop: 12 }}>Implants · Cosmetic · Orthodontics · Family dentistry</div>
        </div>
      </div>
    ),
    size,
  );
}
