import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Mundo Sonoro — Marketplace de beats y licencias musicales";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ background: "#0b0d0b", color: "#f4f3ec", display: "flex", flexDirection: "column", height: "100%", justifyContent: "center", padding: "80px", width: "100%" }}>
      <div style={{ color: "#d8fa6d", fontSize: 30, fontWeight: 800, letterSpacing: 8 }}>MUNDO SONORO</div>
      <div style={{ fontSize: 76, fontWeight: 900, letterSpacing: -4, marginTop: 28 }}>Tu sonido. Tu mundo.</div>
      <div style={{ color: "#ffffff99", fontSize: 30, marginTop: 28 }}>Beats, licencias y tiendas para productores.</div>
    </div>,
    size,
  );
}
