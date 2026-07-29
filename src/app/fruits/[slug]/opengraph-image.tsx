import { ImageResponse } from "next/og";
import { getFruitBySlug } from "@/data/fruits";
import { formatValue } from "@/lib/format";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

interface Props {
  params: Promise<{ slug: string }>;
}

const rarityColors: Record<string, string> = {
  Mythical: "#ff5252",
  Legendary: "#ff4a8d",
  Rare: "#00f2fe",
  Uncommon: "#00e676",
  Common: "#b9cacb",
};

const legacySlugs: Record<string, string> = {
  leopard: "tiger",
  rumble: "lightning",
  falcon: "eagle",
};

export default async function Image({ params }: Props) {
  const { slug } = await params;
  const resolved = legacySlugs[slug] || slug;
  const fruit = getFruitBySlug(resolved);
  if (!fruit) {
    return new ImageResponse(
      (
        <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0a0a0f", color: "#e5e1e6", fontSize: 32 }}>
          Fruit Not Found
        </div>
      ),
      { width: 1200, height: 630 },
    );
  }

  const accent = rarityColors[fruit.rarity] || "#b9cacb";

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
          padding: 48,
        }}
      >
        {/* Background glow matching rarity */}
        <div
          style={{
            position: "absolute",
            top: "-30%",
            left: "-20%",
            width: "70%",
            height: "70%",
            borderRadius: "50%",
            background: `${accent}15`,
            filter: "blur(80px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-20%",
            right: "-10%",
            width: "50%",
            height: "50%",
            borderRadius: "50%",
            background: `${accent}08`,
            filter: "blur(60px)",
          }}
        />

        {/* Rarity badge */}
        <div
          style={{
            padding: "6px 16px",
            borderRadius: 999,
            background: `${accent}15`,
            border: `1px solid ${accent}30`,
            fontSize: 14,
            fontWeight: 700,
            color: accent,
            letterSpacing: "0.15em",
            textTransform: "uppercase" as const,
            marginBottom: 24,
          }}
        >
          {fruit.rarity} &bull; {fruit.type}
        </div>

        {/* Fruit name */}
        <div
          style={{
            fontSize: 72,
            fontWeight: 900,
            color: "#ffffff",
            letterSpacing: "-0.03em",
            marginBottom: 12,
            textAlign: "center" as const,
          }}
        >
          {fruit.name}
          {fruit.altName && (
            <span style={{ fontSize: 36, color: "#b9cacb", fontWeight: 400, marginLeft: 16 }}>
              ({fruit.altName})
            </span>
          )}
        </div>

        {/* Tier & Demand badges */}
        <div style={{ display: "flex", gap: 12, marginTop: 8, marginBottom: 32 }}>
          <div style={{ padding: "8px 24px", borderRadius: 999, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)", fontSize: 18, color: "#b9cacb" }}>
            {fruit.currentTier} Tier
          </div>
          <div style={{ padding: "8px 24px", borderRadius: 999, background: `${accent}12`, border: `1px solid ${accent}30`, fontSize: 18, fontWeight: 600, color: accent }}>
            Value: {formatValue(fruit.tradingValue)}
          </div>
        </div>

        {/* Description */}
        <div style={{ fontSize: 18, color: "#8a8f98", textAlign: "center" as const, maxWidth: 700, lineHeight: 1.5 }}>
          {fruit.description}
        </div>

        {/* Bottom tag */}
        <div style={{ position: "absolute", bottom: 24, fontSize: 14, color: "#4a4d55", letterSpacing: "0.1em" }}>
          BloxFruitsWorth &bull; bloxfruitsworth.example
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
