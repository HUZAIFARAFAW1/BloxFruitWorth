import Link from "next/link";
import DiscordWidget from "@/components/DiscordWidget";

const socialLinks = [
  { label: "Discord", icon: "hub", hoverColor: "hover:text-brand-discord", url: "https://discord.gg/bloxworth" },
];

export default function Footer() {
  return (
    <footer className="relative w-full bg-surface-container-lowest pt-16 sm:pt-20 pb-12 border-t border-white/5 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary-container/50 via-30% via-tertiary-container/40 to-transparent pointer-events-none" aria-hidden="true"></div>
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary-container/[0.05] blur-[130px] pointer-events-none" aria-hidden="true"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-x-8 gap-y-12 mb-16">
          <div className="col-span-2 lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <img
                alt="BloxFruitsWorth Logo"
                className="h-8 w-auto"
                src="/logo.png"
              />
              <span className="font-semibold text-lg text-on-surface">BloxFruitsWorth</span>
            </div>
            <p className="text-on-surface-variant text-base max-w-xs mb-4 leading-relaxed">
              The most advanced trading hub and value analysis command center for the gaming community.
            </p>
            <div className="max-w-xs">
              <DiscordWidget />
            </div>
            <p className="text-on-surface-variant text-sm mt-4">© {new Date().getFullYear()} BloxFruitsWorth. All rights reserved.</p>
          </div>
          <div>
            <h2 className="font-semibold text-[18px] text-on-surface mb-6">Pages</h2>
            <ul className="space-y-4">
              <li>
                <Link href="/" className="text-sm font-medium text-on-surface-variant hover:text-primary-container transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/trading" className="text-sm font-medium text-on-surface-variant hover:text-primary-container transition-colors">Trade</Link>
              </li>
              <li>
                <Link href="/values" className="text-sm font-medium text-on-surface-variant hover:text-primary-container transition-colors">Values</Link>
              </li>
              <li>
                <Link href="/donators" className="text-sm font-medium text-on-surface-variant hover:text-primary-container transition-colors">Top Donators</Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="font-semibold text-[18px] text-on-surface mb-6">Socials</h2>
            <ul className="space-y-4">
              {socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 text-sm font-medium text-on-surface-variant transition-colors ${social.hoverColor}`}
                  >
                    <span className="material-symbols-outlined text-lg" aria-hidden="true">{social.icon}</span>
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
