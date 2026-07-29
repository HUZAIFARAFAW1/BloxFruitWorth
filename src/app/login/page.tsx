'use client';

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";

const ERROR_MESSAGES: Record<string, string> = {
  denied: "You denied the authorization request. Please try again.",
  no_code: "No authorization code was received.",
  state_mismatch: "Security check failed. Please try again.",
  callback_failed: "Something went wrong during sign in. Please try again.",
};

function LoginContent() {
  const { login } = useAuth();
  const searchParams = useSearchParams();
  const error = searchParams.get("error");
  const errorMessage = error ? ERROR_MESSAGES[error] || "An unknown error occurred." : null;

  return (
    <div className="flex-1 flex items-center justify-center px-6 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] pointer-events-none mix-blend-screen opacity-50" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-secondary-container/20 rounded-full blur-[100px] pointer-events-none mix-blend-screen opacity-40" />
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at center, transparent 0%, var(--tw-colors-background) 100%), linear-gradient(to right, rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.02) 1px, transparent 1px)", backgroundSize: "100% 100%, 40px 40px, 40px 40px" }} />

      <div className="w-full max-w-[440px] relative z-10">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-surface-container-high/80 backdrop-blur-[20px] shadow-[0_0_30px_rgba(0,242,254,0.15)] flex items-center justify-center mb-6 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <span className="material-symbols-outlined text-4xl text-primary font-bold">swap_calls</span>
            <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10 pointer-events-none" />
          </div>
          <h1 className="text-3xl font-bold text-on-surface text-center tracking-tight mb-2">BloxFruitsWorth</h1>
          <p className="text-base text-on-surface-variant text-center opacity-80">The premier trading hub.</p>
        </div>

        <div className="bg-surface-alt/60 backdrop-blur-[24px] rounded-3xl p-8 relative overflow-hidden shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)]">
          <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/5 pointer-events-none" />
          <h2 className="text-lg font-semibold text-on-surface text-center mb-8">Sign In</h2>

          {errorMessage && (
            <div className="mb-6 px-4 py-3 rounded-xl bg-status-error/10 border border-status-error/20 text-sm text-status-error text-center">
              {errorMessage}
            </div>
          )}

          <div className="flex flex-col gap-4">
            <button
              onClick={login}
              className="group relative w-full h-[56px] rounded-xl bg-brand-roblox flex items-center justify-center gap-3 overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(0,162,255,0.4)]"
            >
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <svg className="w-6 h-6 fill-white relative z-10" viewBox="0 0 512 512">
                <path d="M256 0C114.6 0 0 114.6 0 256s114.6 256 256 256 256-114.6 256-256S397.4 0 256 0zm0 96c35.3 0 64 28.7 64 64s-28.7 64-64 64-64-28.7-64-64 28.7-64 64-64zm0 384c-53 0-101.9-21.5-137-56.3 5.7-39.7 39.7-71.7 80.9-71.7h112.2c41.2 0 75.2 32 80.9 71.7C357.9 458.5 309 480 256 480z"/>
              </svg>
              <span className="text-sm text-white relative z-10 tracking-wide uppercase font-medium">Login with Roblox</span>
            </button>
          </div>

          <div className="flex items-center gap-4 my-6 opacity-30">
            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-on-surface" />
            <span className="text-xs text-on-surface uppercase tracking-widest font-medium">or</span>
            <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-on-surface" />
          </div>

          <Link
            href="/"
            className="w-full h-[56px] rounded-xl bg-surface-container/50 backdrop-blur-md flex items-center justify-center gap-2 transition-colors duration-200 hover:bg-surface-container-high/60 group ring-1 ring-inset ring-white/5"
          >
            <span className="text-sm text-on-surface-variant group-hover:text-on-surface transition-colors">Browse as Guest</span>
            <span className="material-symbols-outlined text-[18px] text-on-surface-variant group-hover:text-primary transition-colors">arrow_forward</span>
          </Link>
        </div>

        <div className="mt-8 text-center flex flex-col gap-3">
          <div className="inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-full bg-surface-container-low/50 backdrop-blur-sm border border-white/5 mx-auto">
            <span className="w-2 h-2 rounded-full bg-status-success animate-pulse" />
            <span className="text-xs text-on-surface-variant font-medium">You must be 13+ to trade</span>
          </div>
          <p className="text-xs text-on-surface-variant/60 leading-relaxed max-w-[80%] mx-auto">
            By connecting your Roblox account, you agree to our{' '}
            <Link href="/" className="text-primary hover:text-primary-fixed transition-colors underline decoration-primary/30 underline-offset-2">Terms of Service</Link> and{' '}
            <Link href="/" className="text-primary hover:text-primary-fixed transition-colors underline decoration-primary/30 underline-offset-2">Privacy Policy</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <main className="min-h-screen flex flex-col bg-background pt-16">
      <Navbar />
      <Suspense fallback={<div className="flex-1 flex items-center justify-center"><p className="text-on-surface-variant">Loading...</p></div>}>
        <LoginContent />
      </Suspense>
      <Footer />
    </main>
  );
}
