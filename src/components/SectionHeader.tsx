import Link from "next/link";

export default function SectionHeader({
  kicker,
  title,
  accent = "primary",
  action,
  actionHref,
}: {
  kicker: string;
  title: string;
  accent?: "primary" | "gold" | "pink";
  action?: string;
  actionHref?: string;
}) {
  const accentBar =
    accent === "gold"
      ? "bg-accent-gold shadow-[0_0_18px_rgba(255,215,0,0.7)]"
      : accent === "pink"
        ? "bg-secondary-container shadow-[0_0_18px_rgba(255,74,141,0.7)]"
        : "bg-primary-container shadow-[0_0_18px_rgba(0,242,254,0.7)]";

  const titleGradient =
    accent === "gold"
      ? "from-accent-gold via-tertiary-container to-accent-gold"
      : accent === "pink"
        ? "from-secondary-container via-secondary to-secondary-container"
        : "from-on-surface via-primary to-on-surface";

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 mb-8 sm:mb-10">
      <div className="flex items-center gap-4">
        <div className="relative shrink-0">
          <span className="absolute -inset-1 bg-primary-container/40 blur-md rounded-full animate-halo-pulse"></span>
          <span className={`relative block w-2 h-8 rounded-full ${accentBar}`}></span>
        </div>
        <div>
          <span className="section-kicker">{kicker}</span>
          <h2 className={`text-headline-lg text-on-surface bg-gradient-to-r ${titleGradient} bg-clip-text text-transparent`}>
            {title}
          </h2>
        </div>
      </div>
      {action && actionHref && (
        <Link
          href={actionHref}
          className="text-label-md text-primary-container hover:underline inline-flex items-center gap-1 group"
        >
          {action}
          <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">east</span>
        </Link>
      )}
    </div>
  );
}
