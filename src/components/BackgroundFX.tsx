export default function BackgroundFX({
  stars = false,
  orbs = true,
  className = "",
}: {
  stars?: boolean;
  orbs?: boolean;
  className?: string;
}) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`} aria-hidden="true">
      {orbs && (
        <>
          <div className="absolute -top-32 -left-32 w-[480px] h-[480px] bg-primary-container/10 rounded-full blur-[140px] animate-aurora-drift"></div>
          <div className="absolute top-1/3 -right-40 w-[420px] h-[420px] bg-secondary-container/10 rounded-full blur-[130px] animate-aurora-drift" style={{ animationDelay: "-6s" }}></div>
          <div className="absolute -bottom-40 left-1/3 w-[520px] h-[520px] bg-tertiary-container/[0.08] rounded-full blur-[150px] animate-aurora-drift" style={{ animationDelay: "-12s" }}></div>
        </>
      )}
      {stars && (
        <div className="absolute inset-0 opacity-60">
          <span className="absolute top-[12%] left-[15%] w-1 h-1 rounded-full bg-primary animate-pulse-glow"></span>
          <span className="absolute top-[28%] left-[72%] w-1.5 h-1.5 rounded-full bg-accent-gold animate-pulse-glow" style={{ animationDelay: "-0.7s" }}></span>
          <span className="absolute top-[55%] left-[8%] w-1 h-1 rounded-full bg-secondary-container animate-pulse-glow" style={{ animationDelay: "-1.3s" }}></span>
          <span className="absolute top-[70%] left-[85%] w-1 h-1 rounded-full bg-primary animate-pulse-glow" style={{ animationDelay: "-0.3s" }}></span>
          <span className="absolute top-[85%] left-[40%] w-1.5 h-1.5 rounded-full bg-primary animate-pulse-glow" style={{ animationDelay: "-1.8s" }}></span>
        </div>
      )}
    </div>
  );
}
