import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | BloxFruitsWorth",
  description: "Privacy Policy for BloxFruitsWorth — how we handle your data when you use our Blox Fruits trading value tools.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background text-on-surface flex flex-col heavenly-bg">
      <Navbar />
      <div className="flex-1 max-w-3xl w-full mx-auto px-6 py-16 relative">
        <div className="absolute top-8 -left-20 w-72 h-72 bg-primary/5 blur-[100px] rounded-full pointer-events-none animate-halo-pulse" />
        <div className="absolute bottom-24 -right-20 w-64 h-64 bg-accent-gold/5 blur-[90px] rounded-full pointer-events-none animate-halo-pulse" style={{ animationDelay: "-3s" }} />
        <div className="relative">
          <div className="divine-ring bg-surface-container-low/60 backdrop-blur-xl rounded-3xl p-8 sm:p-10 mb-10 relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-56 h-56 bg-primary-container/10 blur-[90px] rounded-full animate-halo-pulse pointer-events-none" />
            <p className="section-kicker text-xs font-semibold uppercase tracking-widest text-primary mb-3">Legal</p>
            <h1 className="text-4xl font-bold text-on-surface text-glow mb-2">
              <span className="bg-gradient-to-r from-primary-container via-primary to-accent-gold bg-clip-text text-transparent">Privacy Policy</span>
            </h1>
            <p className="text-on-surface-variant text-sm">Last updated: July 31, 2026</p>
          </div>

          <section className="space-y-6 text-sm leading-relaxed text-on-surface-variant">
            <div className="divine-ring glass-card rounded-2xl p-6 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,242,254,0.06)]">
              <h2 className="text-base font-semibold text-on-surface mb-2"><span className="text-primary-container">1.</span> Introduction</h2>
            <p>
              BloxFruitsWorth (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) provides a Blox Fruits trading value database and
              community tools. This Privacy Policy explains what information we collect when you use our
              website and services, and how we use and protect it.
            </p>
          </div>

          <div className="divine-ring glass-card rounded-2xl p-6 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,242,254,0.06)]">
            <h2 className="text-base font-semibold text-on-surface mb-2"><span className="text-primary-container">2.</span> Information We Collect</h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong className="text-on-surface">Account information:</strong> If you sign in with
                Roblox, we receive your Roblox user ID, username, display name, avatar image, and
                verified badge status from Roblox&apos;s OAuth authorization service.
              </li>
              <li>
                <strong className="text-on-surface">Usage data:</strong> We may collect anonymous,
                aggregated information such as pages visited and device type to help us understand how
                our site is used.
              </li>
              <li>
                <strong className="text-on-surface">Cookies:</strong> We use cookies to keep you signed
                in and to remember your preferences. You can clear cookies in your browser at any time.
              </li>
            </ul>
          </div>

          <div className="divine-ring glass-card rounded-2xl p-6 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,242,254,0.06)]">
            <h2 className="text-base font-semibold text-on-surface mb-2"><span className="text-primary-container">3.</span> How We Use Your Information</h2>
            <p>
              We use the information we collect to provide and improve our services, allow you to sign in,
              participate in community features, and respond to your requests. We do not sell your personal
              information to third parties.
            </p>
          </div>

          <div className="divine-ring glass-card rounded-2xl p-6 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,242,254,0.06)]">
            <h2 className="text-base font-semibold text-on-surface mb-2"><span className="text-primary-container">4.</span> Advertising and Analytics</h2>
            <p>
              We may use third-party services such as Google AdSense to display ads. These services may
              use cookies to serve ads based on your prior visits to our website. You can opt out of
              personalized advertising by visiting Google&apos;s Ads Settings.
            </p>
          </div>

          <div className="divine-ring glass-card rounded-2xl p-6 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,242,254,0.06)]">
            <h2 className="text-base font-semibold text-on-surface mb-2"><span className="text-primary-container">5.</span> Data Retention</h2>
            <p>
              We retain account data only as long as your account remains active. If you stop using our
              services, we delete your account data within a reasonable period.
            </p>
          </div>

          <div className="divine-ring glass-card rounded-2xl p-6 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,242,254,0.06)]">
            <h2 className="text-base font-semibold text-on-surface mb-2"><span className="text-primary-container">6.</span> Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy, please contact us via the Roblox developer
              page of this application.
            </p>
          </div>
        </section>
        </div>
      </div>
      <Footer />
    </main>
  );
}
