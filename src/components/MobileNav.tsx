'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/values", label: "Values", icon: "local_fire_department" },
  { href: "/items", label: "Items", icon: "inventory_2" },
  { href: "/calculator", label: "Calculator", icon: "calculate" },
  { href: "/trading", label: "Trade", icon: "currency_exchange" },
];

const ACCENT_HREF = "/trading";

export default function MobileNav() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav aria-label="Mobile navigation" className="lg:hidden fixed bottom-0 inset-x-0 z-40">
      <div className="relative border-t border-white/10 bg-surface-container/95 backdrop-blur-xl pt-2 pb-[max(env(safe-area-inset-bottom),0.5rem)] grid grid-cols-5">
        {TABS.map((tab) => {
          const active = isActive(tab.href);
          if (tab.href === ACCENT_HREF) {
            return (
              <Link
                key={tab.href}
                href={tab.href}
                aria-current={active ? "page" : undefined}
                aria-label={tab.label}
                className="relative flex items-start justify-center"
              >
                <span
                  className={`w-14 h-14 -mt-5 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                    active
                      ? "bg-primary-container text-on-primary-container scale-105 shadow-[0_10px_28px_rgba(0,242,254,0.45)]"
                      : "bg-surface-container-high text-primary-container border border-primary-container/40 shadow-[0_8px_20px_rgba(0,0,0,0.45)]"
                  }`}
                >
                  <span
                    className="material-symbols-outlined text-[26px]"
                    style={{ fontVariationSettings: "'wght' 600" }}
                    aria-hidden="true"
                  >
                    {tab.icon}
                  </span>
                </span>
              </Link>
            );
          }
          return (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={active ? "page" : undefined}
              className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[52px] transition-colors ${
                active ? "text-primary-container" : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              {active && (
                <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full bg-primary-container" />
              )}
              <span
                className={`material-symbols-outlined text-[22px] transition-transform ${active ? "scale-110" : ""}`}
                style={{ fontVariationSettings: "'wght' 500" }}
                aria-hidden="true"
              >
                {tab.icon}
              </span>
              <span className="text-[10px] font-medium tracking-wide">{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
