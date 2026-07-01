import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0e0e",
          fontFamily: "monospace",
          fontWeight: 500,
          fontSize: 34,
          letterSpacing: "-0.01em",
          color: "#ffffff",
        }}
      >
        <span style={{ color: "#5fb6c2" }}>{"{"}</span>
        <span>ah</span>
        <span style={{ color: "#5fb6c2" }}>{"}"}</span>
      </div>
    ),
    { ...size }
  );
}
