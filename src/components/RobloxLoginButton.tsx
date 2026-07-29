'use client';

import { useAuth } from "@/context/AuthContext";

export default function RobloxLoginButton() {
  const { login, loading } = useAuth();

  return (
    <button
      onClick={login}
      disabled={loading}
      className="group relative w-full h-[56px] rounded-xl bg-brand-roblox flex items-center justify-center gap-3 overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(0,162,255,0.4)] disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <svg className="w-6 h-6 fill-white relative z-10" viewBox="0 0 512 512">
        <path d="M256 0C114.6 0 0 114.6 0 256s114.6 256 256 256 256-114.6 256-256S397.4 0 256 0zm0 96c35.3 0 64 28.7 64 64s-28.7 64-64 64-64-28.7-64-64 28.7-64 64-64zm0 384c-53 0-101.9-21.5-137-56.3 5.7-39.7 39.7-71.7 80.9-71.7h112.2c41.2 0 75.2 32 80.9 71.7C357.9 458.5 309 480 256 480z"/>
      </svg>
      <span className="text-sm text-white relative z-10 tracking-wide uppercase font-medium">
        {loading ? "Loading..." : "Login with Roblox"}
      </span>
    </button>
  );
}
