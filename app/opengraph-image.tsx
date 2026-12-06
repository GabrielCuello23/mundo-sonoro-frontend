import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Mundo Sonoro";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ background: "#0b0d0b", color: "#f4f3ec", display: "flex", flexDirection: "column", height: "100%", justifyContent: "center", padding: "80px", width: "100%" }}>
      <div style={{ color: "#d8fa6d", fontSize: 30, fontWeight: 800, letterSpacing: 8 }}>MUNDO SONORO</div>
      <div aria-hidden="true" style={{ display: "flex", alignItems: "center", gap: 12, height: 128, marginTop: 52 }}>
        {[54, 92, 126, 72, 112, 48, 104, 132, 68, 96, 58, 118].map((height, index) => (
          <div key={index} style={{ width: 18, height, borderRadius: 12, background: index % 3 === 0 ? "#9eece0" : "#d8fa6d" }} />
        ))}
      </div>
    </div>,
    size,
  );
}
