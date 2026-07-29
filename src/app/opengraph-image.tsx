import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "BloxFruitsWorth — Blox Fruits Trading Values";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 50%, #0f1118 100%)",
          position: "relative",
        }}
      >
        {/* Glow */}
        <div
          style={{
            position: "absolute",
            top: "-50%",
            left: "-25%",
            width: "80%",
            height: "80%",
            borderRadius: "50%",
            background: "rgba(0, 242, 254, 0.08)",
            filter: "blur(80px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-30%",
            right: "-20%",
            width: "60%",
            height: "60%",
            borderRadius: "50%",
            background: "rgba(255, 74, 141, 0.06)",
            filter: "blur(60px)",
          }}
        />

        {/* Logo */}
        <div
          style={{
            fontSize: 64,
            fontWeight: 900,
            color: "#e5e1e6",
            letterSpacing: "-0.02em",
            marginBottom: 8,
          }}
        >
          BloxFruitsWorth
        </div>
        <div
          style={{
            fontSize: 24,
            color: "#00f2fe",
            fontWeight: 600,
            letterSpacing: "0.1em",
            textTransform: "uppercase" as const,
          }}
        >
          Premium Blox Fruits Trading Values
        </div>
        <div
          style={{
            marginTop: 24,
            display: "flex",
            gap: 16,
          }}
        >
          {["Value List", "Trade Ads", "Calculator", "Tier List"].map((label) => (
            <div
              key={label}
              style={{
                padding: "8px 20px",
                borderRadius: 999,
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.08)",
                fontSize: 16,
                color: "#b9cacb",
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
