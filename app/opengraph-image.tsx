import { ImageResponse } from "next/og";

export const alt = "Atelier OG — Thoughtful design. Practical technology.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "radial-gradient(circle at 76% 42%, #3a454e 0%, #20272d 38%, #11171c 76%)",
          color: "#f2f4f5",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 54,
              height: 54,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid #9da8b0",
              color: "#f2f4f5",
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            A<span style={{ color: "#c8a45a" }}>.</span>
          </div>
          <div style={{ display: "flex", fontSize: 24, fontWeight: 700, letterSpacing: 7 }}>
            ATELIER <span style={{ color: "#c8a45a", marginLeft: 10 }}>OG</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 900 }}>
          <div style={{ color: "#c8a45a", fontSize: 17, letterSpacing: 5, marginBottom: 24 }}>
            INDEPENDENT DIGITAL & TECHNOLOGY STUDIO
          </div>
          <div style={{ fontSize: 78, lineHeight: 1.05, fontWeight: 600, letterSpacing: -3 }}>
            Thoughtful design.
          </div>
          <div style={{ fontSize: 78, lineHeight: 1.05, fontWeight: 600, letterSpacing: -3, color: "#aeb8c0" }}>
            Practical technology.
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #65727b", paddingTop: 22, color: "#c3cbd1", fontSize: 16, letterSpacing: 2 }}>
          <span>JAMSHEDPUR · INDIA</span>
          <span>ATELIEROG.CO.IN</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
