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
  no_client_id: "Roblox sign-in is not configured yet. Check back soon!",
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

            <div className="relative flex items-center justify-center py-1">
              <div className="h-px w-full bg-white/5 absolute" />
              <span className="relative px-3 text-[10px] uppercase tracking-widest text-on-surface-variant bg-surface-alt/60 rounded-full py-1 border border-white/5">More options coming soon</span>
            </div>

            <button
              type="button"
              disabled
              title="Discord OAuth is coming soon — will be enabled with the next-auth integration"
              aria-disabled="true"
              className="group relative w-full h-[56px] rounded-xl bg-brand-discord/10 border border-brand-discord/30 flex items-center justify-center gap-3 transition-all duration-300 cursor-not-allowed opacity-70"
            >
              <svg className="w-6 h-6 fill-brand-discord" viewBox="0 0 127.14 96.36" aria-hidden="true">
                <path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,46,96.12,53,91.08,65.69,84.69,65.69Z" />
              </svg>
              <span className="text-sm text-brand-discord relative z-10 tracking-wide uppercase font-medium">Discord</span>
              <span className="text-[10px] text-on-surface-variant uppercase tracking-wider font-medium border border-white/10 rounded-full px-2 py-0.5">Soon</span>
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
            <Link href="/terms" className="text-primary hover:text-primary-fixed transition-colors underline decoration-primary/30 underline-offset-2">Terms of Service</Link> and{' '}
            <Link href="/privacy" className="text-primary hover:text-primary-fixed transition-colors underline decoration-primary/30 underline-offset-2">Privacy Policy</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <main className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <Suspense fallback={<div className="flex-1 flex items-center justify-center"><p className="text-on-surface-variant">Loading...</p></div>}>
        <LoginContent />
      </Suspense>
      <Footer />
    </main>
  );
}
