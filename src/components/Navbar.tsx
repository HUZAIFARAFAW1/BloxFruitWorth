'use client';

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [communityOpen, setCommunityOpen] = useState(false);
  const { user, logout } = useAuth();
  const pathname = usePathname();

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const navLinks = [
    { href: "/trading", label: "Trade Ads" },
    { href: "/values", label: "Value List" },
    { href: "/items", label: "All Items" },
    { href: "/calculator", label: "Calculator" },
  ];

  const communityLinks = [
    { href: "/rate", label: "Ratings" },
    { href: "/giveaways", label: "Giveaways" },
    { href: "/donators", label: "Donators" },
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <header className="sticky top-0 w-full z-50 bg-[#08080b]/80 backdrop-blur-md border-b border-white/5">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary-container/60 to-transparent pointer-events-none" aria-hidden="true"></div>
      <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-primary-container/[0.07] to-transparent pointer-events-none" aria-hidden="true"></div>
      <div className="h-16 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <img
            alt="BloxFruitsWorth Logo"
            className="h-8 w-auto object-contain"
            src="/logo.png"
          />
          <span className="font-semibold text-lg tracking-tight text-on-surface">BloxFruitsWorth</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1.5 px-6 flex-1 justify-center">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive(link.href)
                  ? "text-primary-container bg-primary-container/10"
                  : "text-on-surface-variant hover:text-primary-container hover:bg-white/5"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="relative">
            <button
              onClick={() => setCommunityOpen(!communityOpen)}
              onKeyDown={(e) => { if (e.key === "Escape") setCommunityOpen(false); }}
              aria-expanded={communityOpen}
              aria-haspopup="true"
              className={`flex items-center gap-1 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                communityOpen || communityLinks.some((l) => isActive(l.href))
                  ? "text-primary-container bg-primary-container/10"
                  : "text-on-surface-variant hover:text-primary-container hover:bg-white/5"
              }`}
            >
              Community
              <span className={`material-symbols-outlined text-sm transition-transform ${communityOpen ? "rotate-180" : ""}`}>expand_more</span>
            </button>
            {communityOpen && (
              <div
                className="absolute top-full left-0 mt-2 w-48 bg-surface-container-highest backdrop-blur-2xl rounded-xl shadow-2xl shadow-black/40 border border-white/5 overflow-hidden animate-fade-in"
                role="menu"
              >
                {communityLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setCommunityOpen(false)}
                    className={`block px-4 py-3 text-sm font-medium transition-colors ${
                      isActive(link.href)
                        ? "text-primary-container bg-white/5"
                        : "text-on-surface-variant hover:text-primary-container hover:bg-white/5"
                    }`}
                    role="menuitem"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        <div className="flex items-center gap-3">
          {user ? (
            <div className="hidden sm:flex items-center gap-3">
              <Link
                href="/profile"
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary-container/10 text-primary-container hover:bg-primary-container/20 transition-all"
              >
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold bg-primary-container/30">
                  {user.username.charAt(0).toUpperCase()}
                </div>
                <span className="text-sm font-medium">{user.username}</span>
              </Link>
              <button onClick={logout} className="text-sm font-medium text-on-surface-variant hover:text-status-error transition-colors">Log Out</button>
            </div>
          ) : (
            <>
              <Link
                href="/login"
                className="hidden sm:inline-flex text-sm font-medium text-on-surface-variant hover:text-primary-container transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                className="hidden sm:inline-flex px-4 py-2 text-sm font-medium rounded-lg bg-primary-container/10 text-primary-container hover:bg-primary-container/20 transition-all min-h-10 flex items-center"
              >
                Sign Up
              </Link>
            </>
          )}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden p-2 rounded-xl hover:bg-white/5 transition-colors material-symbols-outlined text-on-surface min-w-11 min-h-11 flex items-center justify-center"
          >
            {mobileOpen ? "close" : "menu"}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-white/5 bg-[#08080b]/95 backdrop-blur-xl shadow-2xl shadow-black/40 animate-fade-in">
          <div className="px-4 sm:px-6 lg:px-8 py-4 space-y-1 max-h-[calc(100dvh-4rem)] overflow-y-auto no-scrollbar">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-medium transition-colors ${
                  isActive(link.href)
                    ? "text-primary-container bg-primary-container/10"
                    : "text-on-surface-variant hover:text-primary-container hover:bg-white/5"
                }`}
              >
                {link.label}
                {isActive(link.href) && <span className="w-1.5 h-1.5 rounded-full bg-primary-container" aria-hidden="true" />}
              </Link>
            ))}
            <div className="pt-2 border-t border-white/5 mt-2">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-on-surface-variant/60 px-4 pb-2">Community</p>
              {communityLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-medium transition-colors ${
                    isActive(link.href)
                      ? "text-primary-container bg-primary-container/10"
                      : "text-on-surface-variant hover:text-primary-container hover:bg-white/5"
                  }`}
                >
                  {link.label}
                  {isActive(link.href) && <span className="w-1.5 h-1.5 rounded-full bg-primary-container" aria-hidden="true" />}
                </Link>
              ))}
            </div>
            <div className="pt-2 border-t border-white/5 mt-2 flex gap-2">
              {user ? (
                <div className="flex-1 flex flex-col gap-2">
                  <Link
                    href="/profile"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center gap-2 text-center text-sm font-medium py-3 rounded-lg bg-primary-container/10 text-primary-container hover:bg-primary-container/20 transition-all min-h-11"
                  >
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold bg-primary-container/30">
                      {user.username.charAt(0).toUpperCase()}
                    </div>
                    {user.username}
                  </Link>
                  <button onClick={() => { logout(); setMobileOpen(false); }}
                    className="text-center text-sm font-medium py-3 rounded-lg bg-white/5 text-on-surface-variant hover:text-status-error transition-colors min-h-11"
                  >
                    Log Out
                  </button>
                </div>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 text-center text-sm font-medium py-3 rounded-lg bg-white/5 text-on-surface-variant hover:text-primary-container transition-colors min-h-11 flex items-center justify-center"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 text-center text-sm font-medium py-3 rounded-lg bg-primary-container/10 text-primary-container hover:bg-primary-container/20 transition-all min-h-11 flex items-center justify-center"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
