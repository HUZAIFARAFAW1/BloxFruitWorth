import Link from "next/link";

export default function WflCta() {
  return (
    <section className="w-full px-6 lg:px-8 py-12 sm:py-20">
      <div className="relative bg-gradient-to-r from-surface-container-high to-surface-container p-6 sm:p-12 lg:p-20 rounded-3xl sm:rounded-[40px] overflow-hidden">
        <div className="absolute right-0 top-0 w-1/2 h-full bg-primary-container/5 blur-[100px]"></div>
        <div className="relative z-10 max-w-2xl">
          <span className="inline-block px-4 py-1.5 bg-primary-container text-on-primary-container font-label-md text-label-md rounded-full mb-6">
            QUICK TRADE CHECK
          </span>
          <h2 className="font-display-lg text-headline-lg lg:text-[48px] text-on-surface mb-6">WFL Trade Calculator</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-8 sm:mb-10 leading-relaxed">
            Instantly determine if your trade is a Win, Fair, or Loss. Our proprietary algorithm calculates demand weighting alongside raw values.
          </p>
          <Link
            href="/calculator"
            className="group w-full sm:w-auto justify-center inline-flex items-center gap-4 px-6 sm:px-10 py-4 sm:py-5 bg-primary-container text-on-primary-container font-label-md text-label-md rounded-2xl hover:scale-105 transition-all"
          >
            OPEN CALCULATOR
            <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">east</span>
          </Link>
        </div>
        <div className="hidden lg:block absolute right-20 top-1/2 -translate-y-1/2 w-80 h-80 opacity-50">
          <div className="relative w-full h-full flex items-center justify-center">
            <div className="w-64 h-2 bg-white/10 rounded-full rotate-12"></div>
            <div className="absolute left-0 w-32 h-32 bg-secondary-container/20 rounded-2xl backdrop-blur-xl border border-white/10 -rotate-6"></div>
            <div className="absolute right-0 w-32 h-32 bg-primary-container/20 rounded-2xl backdrop-blur-xl border border-white/10 rotate-12"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
