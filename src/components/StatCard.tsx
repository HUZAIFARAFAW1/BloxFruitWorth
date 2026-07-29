'use client';

import { useReveal } from "@/hooks/useReveal";

interface StatCardProps {
  label: string;
  value: string;
  accent?: string;
  icon?: string;
  delay?: number;
}

export default function StatCard({ label, value, accent = "text-accent-gold", icon, delay = 0 }: StatCardProps) {
  const { ref, isVisible } = useReveal();

  return (
    <div
      ref={ref}
      className={`rounded-2xl border border-gray-800 bg-[#11131b] p-5 transition-all duration-500 hover:border-gray-700 hover:bg-[#151725] ${
        isVisible ? "animate-fade-in-up" : "opacity-0"
      }`}
      style={{ animationDelay: `${delay}ms`, animationFillMode: "both" }}
    >
      {icon && (
        <span className="material-symbols-outlined text-[20px] text-primary-container/60 mb-2 block">{icon}</span>
      )}
      <p className="text-[10px] uppercase tracking-[0.15em] text-gray-500 mb-1">{label}</p>
      <p className={`text-xl font-bold ${accent}`}>{value}</p>
    </div>
  );
}
