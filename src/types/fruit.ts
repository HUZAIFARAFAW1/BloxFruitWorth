export type Trend = "Rising" | "Stable" | "Falling";
export type FruitType = "Natural" | "Elemental" | "Beast";
export type Rarity = "Common" | "Uncommon" | "Rare" | "Legendary" | "Mythical";
export type ValueStatus = "Rising" | "Stable" | "Falling";

export interface Move {
  key: string;
  name: string;
  mastery: number;
  description: string;
  damage: number;
  cooldown: string;
}

export interface Fruit {
  id: number;
  slug: string;
  name: string;
  altName?: string;
  image: string;
  rarity: Rarity;
  type: FruitType;
  physicalValue: number;
  permanentValue: number;
  demand: number;
  tradingValue: number;
  valueStatus: ValueStatus;
  stockChance: number;
  spawnChance: number;
  beliPrice: number;
  robuxPrice: number;
  releaseUpdate: string;
  currentTier: string;
  popularity: number;
  pvpRating: number;
  grindingRating: number;
  seaEventRating: number;
  comboRating: number;
  description: string;
  pros: string[];
  cons: string[];
  passive: string;
  moves: Move[];
  awakening: string;
  trivia: string;
  bestFightingStyles: string[];
  bestSwords: string[];
  bestGuns: string[];
  bestAccessories: string[];
  recommendedCombos: string[];
  bestRace: string;
  trend: Trend;
}
