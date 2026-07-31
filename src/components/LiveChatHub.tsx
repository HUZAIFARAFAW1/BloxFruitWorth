export default function LiveChatHub() {
  return (
    <section className="w-full px-6 lg:px-8 pb-24">
      <div className="divine-ring bg-surface-glass border border-white/5 rounded-3xl sm:rounded-[40px] p-6 sm:p-8 lg:p-12 overflow-hidden relative">
        <div className="absolute -right-20 bottom-0 w-96 h-96 bg-brand-discord/10 blur-[100px]"></div>
        <div className="absolute -left-24 top-0 w-80 h-80 bg-primary-container/[0.07] blur-[100px] animate-halo-pulse"></div>
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-12 items-center">
          <div className="flex-1 w-full">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex -space-x-4">
                <div className="w-12 h-12 rounded-full border-2 border-surface bg-surface-container flex items-center justify-center overflow-hidden">
                  <img
                    className="w-full h-full object-cover"
                    alt="User avatar"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKbT3kPz6hmqHdW7jjZGfvIj9RTaMoix_gX7aC9IlZS2-SnhRO_vrwhwVszM255LAPdwHj73jh0Quu8ugNyQ9pBj-jQptR9Rw9AoRq3CN20qZBGNDCSpM0-1ridDxI0CLjVMuLnxM0KTJAMwLzUzWyJ2pw5i8LXWiGo47q1cfUCNsbX5rnq0pu-7gnpVDk1Y7bJabAs1SlCjsNq3asyAQffFyVKypiNNzi1ilvGotDNGAnfUWfknma03BTE0uWpTKCmRh2LnLRd68i"
                  />
                </div>
                <div className="w-12 h-12 rounded-full border-2 border-surface bg-surface-container flex items-center justify-center overflow-hidden">
                  <img
                    className="w-full h-full object-cover"
                    alt="User avatar"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAzsDjWaJhjdnZ0-TVT56e2ihkmgQ_5cQxydW_PLmBcWV1eOa4dMK42FyTmAQu4ZIpiCT3bd12mjJPoXHwg66vpUhlNQCHh0xaKCcu_t5P-5DEHkmpTxzjK46d5Untcg2oZbu6iN9x_AAQnupW-W0ElxLrXaRAycDUU5aUJMPSkqb56hUsf3WGLNEaV3yKhBBA2CmqMj8QA32fxRw614u3OxLVVO0t2s_Dq7vXmI8TZChOch4e-0Kp0ivTNTx_njzkOiivWKPc1uUxB"
                  />
                </div>
                <div className="w-12 h-12 rounded-full border-2 border-surface bg-brand-discord flex items-center justify-center font-bold text-[12px] text-white shadow-[0_0_18px_rgba(88,101,242,0.6)]">
                  +4k
                </div>
              </div>
              <span className="font-label-md text-status-success flex items-center gap-2">
                <span className="relative flex w-2 h-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-status-success opacity-60"></span>
                  <span className="relative inline-flex rounded-full w-2 h-2 bg-status-success"></span>
                </span> 4,129 Online Now
              </span>
            </div>
            <h2 className="font-headline-lg text-3xl sm:text-[40px] text-on-surface mb-6">
              Live Trading{" "}
              <span className="text-sheen">Chat</span>
            </h2>
            <p className="font-body-lg text-on-surface-variant mb-8 max-w-lg">
              Join the world&apos;s most active Blox Fruits trading community. Find deals in seconds, verify values, and chat with 200,000+ traders.
            </p>
            <a
              href="https://discord.gg/bloxworth"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine w-full sm:w-auto justify-center inline-flex items-center gap-3 px-6 sm:px-10 py-4 sm:py-5 bg-brand-discord text-white font-label-md rounded-2xl hover:scale-105 transition-all hover:shadow-[0_0_45px_rgba(88,101,242,0.5)]"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg> JOIN DISCORD
            </a>
          </div>
          <div className="w-full lg:w-[500px] space-y-4 relative">
            <div className="p-5 sm:p-6 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-xl lg:transform lg:-rotate-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-surface-container"></div>
                <div className="flex-1">
                  <p className="font-label-md text-on-surface">TradeMaster_99</p>
                  <p className="text-[10px] text-on-surface-variant uppercase tracking-tighter">Offering</p>
                </div>
                <div className="px-3 py-1 bg-primary-container/20 text-primary-container rounded-lg text-[12px]">Dragon + Dough</div>
              </div>
              <p className="font-body-md text-on-surface-variant text-[14px]">&quot;Looking for Perm Portal, I can add T-Rex if needed!&quot;</p>
            </div>
            <div className="p-5 sm:p-6 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-xl lg:translate-x-8 lg:rotate-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-surface-container"></div>
                <div className="flex-1">
                  <p className="font-label-md text-on-surface">BloxKing</p>
                  <p className="text-[10px] text-on-surface-variant uppercase tracking-tighter">Requesting</p>
                </div>
                <div className="px-3 py-1 bg-secondary-container/20 text-secondary-container rounded-lg text-[12px]">Fruit Notifier</div>
              </div>
              <p className="font-body-md text-on-surface-variant text-[14px]">&quot;Is 2x Dragon and Kitsune worth a Notifier? WFL help!&quot;</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
