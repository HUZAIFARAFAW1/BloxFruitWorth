'use client';

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { DISCORD_URL } from "@/lib/constants";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [communityOpen, setCommunityOpen] = useState(false);
  const { user } = useAuth();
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
    { href: "/team-finder", label: "Team Finder" },
    { href: "/chat", label: "Chat" },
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
          <a
            href={DISCORD_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Join our Discord server"
            title="Join our Discord server"
            className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#5865F2]/10 text-[#5865F2] hover:bg-[#5865F2]/20 hover:shadow-[0_0_20px_rgba(88,101,242,0.25)] transition-all"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189z"/>
            </svg>
          </a>
          {user && (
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
            </div>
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
                  <a
                    href={DISCORD_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 rounded-xl px-4 py-3.5 text-sm font-medium text-[#5865F2] hover:bg-white/5 transition-colors"
                  >
                    <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189z"/>
                    </svg>
                    Discord Server
                  </a>
            </div>
            {user && (
              <div className="pt-2 border-t border-white/5 mt-2">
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
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
