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
    <main className="min-h-screen bg-background text-on-surface flex flex-col">
      <Navbar />
      <div className="flex-1 max-w-3xl w-full mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold text-on-surface mb-2">Privacy Policy</h1>
        <p className="text-on-surface-variant mb-8 text-sm">Last updated: July 31, 2026</p>

        <section className="space-y-6 text-sm leading-relaxed text-on-surface-variant">
          <div>
            <h2 className="text-base font-semibold text-on-surface mb-2">1. Introduction</h2>
            <p>
              BloxFruitsWorth (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) provides a Blox Fruits trading value database and
              community tools. This Privacy Policy explains what information we collect when you use our
              website and services, and how we use and protect it.
            </p>
          </div>

          <div>
            <h2 className="text-base font-semibold text-on-surface mb-2">2. Information We Collect</h2>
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

          <div>
            <h2 className="text-base font-semibold text-on-surface mb-2">3. How We Use Your Information</h2>
            <p>
              We use the information we collect to provide and improve our services, allow you to sign in,
              participate in community features, and respond to your requests. We do not sell your personal
              information to third parties.
            </p>
          </div>

          <div>
            <h2 className="text-base font-semibold text-on-surface mb-2">4. Advertising and Analytics</h2>
            <p>
              We may use third-party services such as Google AdSense to display ads. These services may
              use cookies to serve ads based on your prior visits to our website. You can opt out of
              personalized advertising by visiting Google&apos;s Ads Settings.
            </p>
          </div>

          <div>
            <h2 className="text-base font-semibold text-on-surface mb-2">5. Data Retention</h2>
            <p>
              We retain account data only as long as your account remains active. If you stop using our
              services, we delete your account data within a reasonable period.
            </p>
          </div>

          <div>
            <h2 className="text-base font-semibold text-on-surface mb-2">6. Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy, please contact us via the Roblox developer
              page of this application.
            </p>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  );
}
