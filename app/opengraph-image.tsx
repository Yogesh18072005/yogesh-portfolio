import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Yogesh Chhikara — Software Engineering, Full-Stack Development and AI/ML";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "66px 76px",
        background: "linear-gradient(135deg, #f7f8fc 0%, #efedf8 58%, #f8f5f2 100%)",
        color: "#1a1a2e",
        fontFamily: "Arial, sans-serif",
      }}>
        <span style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 22, fontWeight: 700, letterSpacing: 3, color: "#49338f" }}>
          <span style={{ width: 48, height: 48, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 13, background: "#49338f", color: "#fff", fontSize: 27 }}>Y</span>
          YOGESH CHHIKARA
        </span>
        <span style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <span style={{ fontSize: 22, fontWeight: 700, letterSpacing: 5, color: "#59586b" }}>SOFTWARE ENGINEERING · FULL-STACK · AI/ML</span>
          <span style={{ display: "flex", flexDirection: "column", fontSize: 76, lineHeight: 1.05, fontWeight: 800, letterSpacing: -3 }}>
            <span>Ideas deserve</span>
            <span>thoughtful engineering.</span>
          </span>
          <span style={{ fontSize: 25, color: "#45445a" }}>Building useful software, intelligent workflows and clear digital experiences.</span>
        </span>
        <span style={{ display: "flex", justifyContent: "space-between", fontSize: 18, fontWeight: 700, color: "#49338f" }}>
          <span>SELECTED WORK · SYSTEMS · EXPERIMENTS</span>
          <span>YOGESHCHHIKARA</span>
        </span>
      </div>
    ),
    { ...size },
  );
}
