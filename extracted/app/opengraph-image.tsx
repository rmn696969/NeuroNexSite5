import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "NeuroXen";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "space-between",
        background: "linear-gradient(135deg, #050816 0%, #091223 100%)",
        padding: 80,
        color: "#F5F8FF",
        fontFamily: "Inter, sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div
          style={{
            width: 24,
            height: 24,
            borderRadius: 999,
            background: "linear-gradient(135deg, #29B6FF, #6B4DFF)",
          }}
        />
        <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: 2 }}>
          NEUROXEN
        </div>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 12,
          maxWidth: 860,
        }}
      >
        <div style={{ fontSize: 60, fontWeight: 700, lineHeight: 1.05 }}>
          Интеллектуальная цифровая инфраструктура для роста бизнеса.
        </div>
        <div style={{ fontSize: 24, color: "#AEB7D1" }}>
          Premium technology brand
        </div>
      </div>
    </div>,
    { ...size },
  );
}
