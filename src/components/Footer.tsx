import Link from "next/link";

const socialLinks = [
  { label: "Discord", icon: "hub", hoverColor: "hover:text-brand-discord", url: "https://discord.gg/bloxworth" },
  { label: "YouTube", icon: "smart_display", hoverColor: "hover:text-status-error", url: "#" },
  { label: "Twitter / X", icon: "alternate_email", hoverColor: "hover:text-accent-gold", url: "#" },
  { label: "Roblox", icon: "sports_esports", hoverColor: "hover:text-brand-roblox", url: "#" },
];

export default function Footer() {
  return (
    <footer className="w-full bg-surface-container-lowest pt-20 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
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
            <p className="text-on-surface-variant text-sm">© 2024 BloxFruitsWorth. All rights reserved.</p>
          </div>
          <div>
            <h4 className="font-semibold text-[18px] text-on-surface mb-6">Pages</h4>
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
            <h4 className="font-semibold text-[18px] text-on-surface mb-6">Socials</h4>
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
