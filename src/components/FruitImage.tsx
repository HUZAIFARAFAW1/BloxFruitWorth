'use client';

import { useState } from "react";
import Image from "next/image";
import type { Fruit } from "@/types/fruit";

interface FruitImageProps {
  fruit: Fruit;
  className?: string;
  priority?: boolean;
}

const rarityColors: Record<string, string> = {
  Common: "#94a3b8",
  Uncommon: "#34d399",
  Rare: "#38bdf8",
  Legendary: "#f472b6",
  Mythical: "#fb7185",
};

export default function FruitImage({ fruit, className = "", priority = false }: FruitImageProps) {
  const [error, setError] = useState(false);
  const accent = rarityColors[fruit.rarity] || "#94a3b8";
  const initial = fruit.name.slice(0, 2).toUpperCase();

  if (error) {
    const fallbackSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256">
      <rect width="256" height="256" rx="42" fill="#06070b" />
      <circle cx="128" cy="128" r="96" fill="${accent}" opacity="0.18" />
      <circle cx="128" cy="128" r="68" fill="${accent}" opacity="0.28" />
      <circle cx="128" cy="128" r="34" fill="${accent}" opacity="0.9" />
      <rect x="74" y="60" width="108" height="136" rx="24" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.16)" />
      <text x="128" y="118" text-anchor="middle" font-family="system-ui, sans-serif" font-size="28" font-weight="700" fill="white">${initial}</text>
      <text x="128" y="208" text-anchor="middle" font-family="system-ui, sans-serif" font-size="20" font-weight="700" fill="white">${fruit.name}</text>
    </svg>`;
    return (
      <div className={`relative flex items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#0b0f17] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] ${className}`.trim()}>
        <img
          src={`data:image/svg+xml;charset=UTF-8,${encodeURIComponent(fallbackSvg)}`}
          alt={fruit.name}
          className="h-full w-full object-contain"
          draggable={false}
        />
      </div>
    );
  }

  return (
    <div className={`relative flex items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#0b0f17] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] ${className}`.trim()}>
      <Image
        src={fruit.image || `/fruits/${fruit.slug}.png`}
        alt={fruit.name}
        width={96}
        height={96}
        className="h-full w-full object-contain transition duration-300"
        draggable={false}
        priority={priority}
        onError={() => {
          if (!error) setError(true);
        }}
      />
    </div>
  );
}
