'use client';

export default function ValueCTA() {
  return (
    <section className="mt-12 px-4 sm:px-6 lg:px-8 mb-16 sm:mb-24">
      <div className="divine-ring max-w-7xl mx-auto bg-surface-container-high rounded-3xl sm:rounded-[2.5rem] p-6 sm:p-12 relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-12">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/10 blur-[100px] -mr-48 -mt-48 rounded-full animate-halo-pulse" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent-gold/[0.07] blur-[100px] -ml-48 -mb-48 rounded-full animate-halo-pulse" style={{ animationDelay: "-3s" }} />
        <div className="absolute inset-x-0 top-0 h-16 pointer-events-none overflow-hidden" aria-hidden="true">
          <div className="ray-beam w-20 h-full absolute left-[20%] animate-ray-sway"></div>
          <div className="ray-beam w-20 h-full absolute left-[55%] animate-ray-sway" style={{ animationDelay: "-4s" }}></div>
        </div>
        <div className="relative z-10 flex flex-col gap-5 sm:gap-6 max-w-2xl">
          <span className="section-kicker inline-flex">Community Driven</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-glow">
            Missed a <span className="text-sheen">value?</span>
          </h2>
          <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed">
            Our community is the heart of our data. If you&apos;ve seen a shift in market trends or want to report a missing item, join our Discord and contribute to the hive mind.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
            <a
              href="https://discord.gg/bloxworth"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine w-full sm:w-auto justify-center px-6 sm:px-8 py-3.5 sm:py-4 bg-gradient-to-r from-primary-container to-primary-fixed text-on-primary-container text-sm font-medium rounded-xl hover:scale-105 transition-all flex items-center gap-2 cursor-pointer min-h-11 shadow-[0_0_30px_rgba(0,242,254,0.3)]"
            >
              <span className="material-symbols-outlined">hub</span>
              Join Discord Community
            </a>
            <button className="w-full sm:w-auto justify-center px-6 sm:px-8 py-3.5 sm:py-4 bg-surface-alt text-on-surface text-sm font-medium rounded-xl border border-white/10 hover:bg-surface-container hover:border-primary-container/40 hover:shadow-[0_0_25px_rgba(0,242,254,0.15)] transition-all cursor-pointer min-h-11">
              Submit Feedback
            </button>
          </div>
        </div>
        <div className="relative w-full lg:w-1/3 aspect-video lg:aspect-square">
          <div className="absolute inset-0 bg-surface-alt rounded-3xl overflow-hidden shadow-2xl divine-ring">
            <img
              className="w-full h-full object-cover"
              alt=""
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuABRVUCer3cDWQQFbFt7Nwg-eVjWrWaJ_ObQW8BZAft27U8XWl6jd5t387wOsm4opLrKar39rEZ1GFoqvtpkUV6eCnZ1fSspYKT4ECkVe1a619yHT8aNjlFUReNT6yPXjEo2WiMLqAlIJP6pdPJ9HC4iCUsomGYQuGYNPLzjJjaB5RfwyT8SzUMEckB1b2uaJ-Z-LE1AgPBItLwiZAj_0wnP3qpm3mAac_Clu1Ar6MHFj_q-aHcNdUqOJND1NgtZ0i4-7JEIw_R0pCA"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 bg-surface-container-highest p-4 rounded-2xl shadow-[0_0_40px_rgba(0,242,254,0.2)] border border-primary-container/20 animate-bounce hidden sm:block">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-status-success flex items-center justify-center shadow-[0_0_18px_rgba(0,230,118,0.5)]">
                <span className="material-symbols-outlined text-on-primary">trending_up</span>
              </div>
              <div>
                <div className="text-[10px] text-on-surface-variant font-semibold uppercase tracking-wider">Market Alert</div>
                <div className="text-sm font-semibold text-on-surface">Dragon +15%</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
