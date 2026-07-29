'use client';

interface SortDropdownProps {
  value: string;
  onChange: (value: string) => void;
}

const options = [
  { value: "highest-value", label: "By value" },
  { value: "highest-demand", label: "By demand" },
  { value: "az", label: "Alphabetically" },
  { value: "rarity", label: "By rarity" },
  { value: "release", label: "By release" },
  { value: "type", label: "By type" },
];

export default function SortDropdown({ value, onChange }: SortDropdownProps) {
  return (
    <label className="flex items-center gap-2 rounded-2xl border border-gray-800 bg-[#11131b] px-4 py-2.5 text-sm text-gray-300 transition focus-within:border-purple-500/40">
      <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7h6M3 12h10M3 17h14" />
      </svg>
      <select value={value} onChange={(event) => onChange(event.target.value)} className="bg-transparent outline-none">
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
