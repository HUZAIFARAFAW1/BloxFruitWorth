import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function DonatorsPage() {
  return (
    <main className="min-h-screen bg-background text-on-surface pt-16">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent-gold/5 blur-[100px] rounded-full" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-primary/5 blur-[80px] rounded-full" />
      </div>
      <Navbar />
      <div className="flex flex-col items-center justify-center min-h-[70vh] px-6 relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-container/10 rounded-full border border-primary-container/20 mb-6">
          <span className="w-2 h-2 bg-primary-container rounded-full animate-pulse"></span>
          <span className="font-label-md text-label-md text-primary-container uppercase tracking-widest">Coming Soon</span>
        </div>
        <h1 className="text-4xl font-bold text-on-surface mb-3">Donators</h1>
        <p className="text-on-surface-variant text-center max-w-md">Support BloxFruitsWorth and get recognized. This feature is under development.</p>
      </div>
      <Footer />
    </main>
  );
}
