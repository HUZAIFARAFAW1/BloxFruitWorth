'use client';

import { useMemo } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatValue } from "@/lib/format";

interface PriceHistoryChartProps {
  name: string;
  value: number;
  trend: string;
  days?: number;
}

interface HistoryPoint {
  day: string;
  value: number;
}

function seededNoise(seed: string, index: number): number {
  let hash = 0;
  const str = `${seed}:${index}`;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash) % 1000 / 1000;
}

function buildHistory(name: string, value: number, trend: string, days: number): HistoryPoint[] {
  const points: HistoryPoint[] = [];
  const slope = trend === "Rising" ? 0.02 : trend === "Dropping" ? -0.015 : 0;
  const drift = (1 - slope) / (days - 1);

  for (let i = days - 1; i >= 0; i--) {
    const noise = (seededNoise(name, i) - 0.5) * 0.04;
    const t = (days - 1 - i) / (days - 1);
    const progress = 1 - drift + drift * (1 - t);
    const date = new Date();
    date.setDate(date.getDate() - i);
    points.push({
      day: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      value: Math.max(1, Math.round(value * progress * (1 + noise))),
    });
  }

  const last = points[points.length - 1];
  if (last) last.value = value;
  return points;
}

function formatAxisValue(v: number): string {
  if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(1)}M`;
  if (v >= 1_000) return `${(v / 1_000).toFixed(0)}K`;
  return `${v}`;
}

export default function PriceHistoryChart({ name, value, trend, days = 7 }: PriceHistoryChartProps) {
  const data = useMemo(() => buildHistory(name, value, trend, days), [name, value, trend, days]);

  const isUp = trend === "Rising";
  const lineColor = isUp ? "#00e676" : trend === "Dropping" ? "#ff5252" : "#00f2fe";
  const gradientId = `history-${name.replace(/[^a-zA-Z0-9]/g, "").toLowerCase()}`;

  return (
    <div className="divine-ring rounded-2xl border border-white/10 bg-surface-container-low p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px] text-primary-container/60">monitoring</span>
          <p className="text-xs text-on-surface-variant/70 uppercase tracking-wider font-medium">7-Day Price History</p>
        </div>
        <span className={`text-[11px] font-semibold uppercase tracking-wider ${isUp ? "text-status-success" : trend === "Dropping" ? "text-status-error" : "text-on-surface-variant"}`}>
          {trend === "Rising" ? "▲ Trending Up" : trend === "Dropping" ? "▼ Trending Down" : "— Stable"}
        </span>
      </div>
      <div className="h-40 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={lineColor} stopOpacity={0.35} />
                <stop offset="100%" stopColor={lineColor} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
            <XAxis
              dataKey="day"
              tick={{ fill: "#8b8b94", fontSize: 10 }}
              axisLine={false}
              tickLine={false}
              interval="preserveStartEnd"
            />
            <YAxis
              tick={{ fill: "#8b8b94", fontSize: 10 }}
              axisLine={false}
              tickLine={false}
              width={44}
              tickFormatter={formatAxisValue}
              domain={["dataMin - 1000", "dataMax + 1000"]}
            />
            <Tooltip
              cursor={{ stroke: "rgba(255,255,255,0.15)" }}
              contentStyle={{
                background: "#0b0f17",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 12,
                fontSize: 12,
                boxShadow: "0 0 30px rgba(0,242,254,0.08)",
              }}
              labelStyle={{ color: "#e5e1e6", fontWeight: 600 }}
              formatter={(val) => [formatValue(Number(val)), "Value"]}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke={lineColor}
              strokeWidth={2}
              fill={`url(#${gradientId})`}
              isAnimationActive={true}
              animationDuration={800}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
