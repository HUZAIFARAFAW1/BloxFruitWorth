import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms of Service | BloxFruitsWorth",
  description: "Terms of Service for BloxFruitsWorth — the rules for using our Blox Fruits trading value tools and community features.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-background text-on-surface flex flex-col">
      <Navbar />
      <div className="flex-1 max-w-3xl w-full mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold text-on-surface mb-2">Terms of Service</h1>
        <p className="text-on-surface-variant mb-8 text-sm">Last updated: July 31, 2026</p>

        <section className="space-y-6 text-sm leading-relaxed text-on-surface-variant">
          <div>
            <h2 className="text-base font-semibold text-on-surface mb-2">1. Acceptance of Terms</h2>
            <p>
              By accessing or using BloxFruitsWorth (&quot;the Service&quot;), you agree to be bound by these Terms
              of Service. If you do not agree, please do not use the Service.
            </p>
          </div>

          <div>
            <h2 className="text-base font-semibold text-on-surface mb-2">2. Eligibility</h2>
            <p>
              You must be at least 13 years old to use the Service. By using the Service you represent
              that you meet this requirement and that you comply with Roblox&apos;s Terms of Use.
            </p>
          </div>

          <div>
            <h2 className="text-base font-semibold text-on-surface mb-2">3. The Service</h2>
            <p>
              The Service provides Blox Fruits trading value information, demand trends, and community
              tools. All values and information are provided for informational purposes only and may not
              always be accurate or up to date. Trading decisions are made at your own risk.
            </p>
          </div>

          <div>
            <h2 className="text-base font-semibold text-on-surface mb-2">4. Acceptable Use</h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Do not attempt to disrupt, overload, or exploit the Service.</li>
              <li>Do not use the Service for any unlawful purpose.</li>
              <li>Do not impersonate others or misrepresent your identity.</li>
              <li>Do not copy or redistribute our content without permission.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-base font-semibold text-on-surface mb-2">5. Account Termination</h2>
            <p>
              We may suspend or terminate your account if you violate these Terms. Roblox account linking
              is managed by Roblox&apos;s OAuth services, and Roblox may revoke authorization at any time.
            </p>
          </div>

          <div>
            <h2 className="text-base font-semibold text-on-surface mb-2">6. Disclaimer and Limitation of Liability</h2>
            <p>
              The Service is provided &quot;as is&quot; without warranties of any kind. To the maximum
              extent permitted by law, we are not liable for any damages arising from your use of the
              Service.
            </p>
          </div>

          <div>
            <h2 className="text-base font-semibold text-on-surface mb-2">7. Contact</h2>
            <p>
              For questions about these Terms, please contact us via the Roblox developer page of this
              application.
            </p>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  );
}
