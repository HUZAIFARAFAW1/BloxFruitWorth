import Link from "next/link";

export default function WflCta() {
  return (
    <section className="w-full px-6 lg:px-8 py-12 sm:py-20">
      <div className="relative bg-gradient-to-br from-surface-container-high via-surface-container to-surface-container-lowest p-6 sm:p-12 lg:p-20 rounded-3xl sm:rounded-[40px] overflow-hidden divine-ring">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary-container/10 blur-[120px] animate-halo-pulse pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-secondary-container/10 blur-[120px] animate-halo-pulse pointer-events-none" style={{ animationDelay: "-2.5s" }}></div>
        <div className="absolute inset-x-0 top-0 h-20 pointer-events-none overflow-hidden" aria-hidden="true">
          <div className="ray-beam w-24 h-full absolute left-[18%] animate-ray-sway"></div>
          <div className="ray-beam w-24 h-full absolute left-[42%] animate-ray-sway" style={{ animationDelay: "-3s" }}></div>
          <div className="ray-beam w-24 h-full absolute left-[66%] animate-ray-sway" style={{ animationDelay: "-6s" }}></div>
        </div>
        <div className="absolute right-0 top-0 w-1/2 h-full bg-primary-container/5 blur-[100px]"></div>
        <div className="relative z-10 max-w-2xl">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-container text-on-primary-container font-label-md text-label-md rounded-full mb-6 shadow-[0_0_30px_rgba(0,242,254,0.35)]">
            <span className="w-1.5 h-1.5 rounded-full bg-on-primary-container animate-pulse"></span>
            QUICK TRADE CHECK
          </span>
          <h2 className="font-display-lg text-headline-lg lg:text-[48px] text-on-surface mb-6">
            WFL Trade{" "}
            <span className="text-sheen">Calculator</span>
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-8 sm:mb-10 leading-relaxed">
            Instantly determine if your trade is a Win, Fair, or Loss. Our proprietary algorithm calculates demand weighting alongside raw values.
          </p>
          <Link
            href="/calculator"
            className="group w-full sm:w-auto justify-center inline-flex items-center gap-4 px-6 sm:px-10 py-4 sm:py-5 bg-gradient-to-r from-primary-container to-primary-fixed text-on-primary-container font-label-md text-label-md rounded-2xl hover:scale-105 transition-all shadow-[0_0_45px_rgba(0,242,254,0.3)] hover:shadow-[0_0_70px_rgba(0,242,254,0.5)]"
          >
            OPEN CALCULATOR
            <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">east</span>
          </Link>
        </div>
        <div className="hidden lg:block absolute right-20 top-1/2 -translate-y-1/2 w-80 h-80 opacity-60">
          <div className="relative w-full h-full flex items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-primary-container/10 blur-3xl animate-halo-pulse"></div>
            <div className="w-64 h-2 bg-white/10 rounded-full rotate-12"></div>
            <div className="absolute left-0 w-32 h-32 bg-secondary-container/20 rounded-2xl backdrop-blur-xl border border-white/10 -rotate-6 hover:rotate-0 transition-transform duration-500 animate-float-slow"></div>
            <div className="absolute right-0 w-32 h-32 bg-primary-container/20 rounded-2xl backdrop-blur-xl border border-white/10 rotate-12 hover:rotate-0 transition-transform duration-500 animate-float-slow" style={{ animationDelay: "-3s" }}></div>
          </div>
        </div>
      </div>
    </section>
  );
}
