export function formatValue(value: number): string {
  if (value >= 1e9) return (value / 1e9).toFixed(2) + 'B';
  if (value >= 1e6) return (value / 1e6).toFixed(1).replace('.0', '') + 'M';
  if (value >= 1e3) return (value / 1e3).toFixed(1).replace('.0', '') + 'K';
  return value.toString();
}

export function formatDemand(demand: number): string {
  return `${demand}/10`;
}

export function formatTrend(status: string): string {
  if (status === "Rising") return "↑ Rising";
  if (status === "Falling") return "↓ Falling";
  return "→ Stable";
}
