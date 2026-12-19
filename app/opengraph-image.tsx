import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Yogesh Chhikara — Software Engineering, Full-Stack Development and AI/ML";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "66px 76px", background: "linear-gradient(135deg, #f7f8fc 0%, #efedf8 58%, #f8f5f2 100%)", color: "#1a1a2e", fontFamily: "Arial, sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: "#49338f" }}>
          <div style={{ width: 48, height: 48, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 13, background: "#49338f", color: "#fff", fontSize: 27 }}>Y</div>
          YOGESH CHHIKARA
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: 5, color: "#59586b" }}>SOFTWARE ENGINEERING · FULL-STACK · AI/ML</div>
          <div style={{ fontSize: 76, lineHeight: 1.05, fontWeight: 800, letterSpacing: -3 }}>Ideas deserve<br />thoughtful engineering.</div>
          <div style={{ fontSize: 25, color: "#45445a" }}>Building useful software, intelligent workflows and clear digital experiences.</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, fontWeight: 700, color: "#49338f" }}>
          <span>SELECTED WORK · SYSTEMS · EXPERIMENTS</span><span>YOGESHCHHIKARA</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
