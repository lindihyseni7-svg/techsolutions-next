type LogoProps = { className?: string };

/** Brand mark: two offset brackets forming a "T" and an "S" around a cursor block. */
export function Logo({ className }: LogoProps) {
  return (
    <span className={className} style={{ display: "inline-flex", alignItems: "center", gap: "0.6rem" }}>
      <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
        <rect x="1" y="1" width="30" height="30" rx="8" fill="currentColor" />
        <path d="M8 10h11M13.5 10v13" stroke="var(--logo-ink, #efece4)" strokeWidth="2.6" strokeLinecap="round" />
        <rect x="19" y="17" width="5.5" height="6" rx="1.2" fill="var(--signal)" />
      </svg>
      <span style={{ fontWeight: 700, letterSpacing: "-0.03em", fontSize: "1.08rem", fontVariationSettings: '"wdth" 92' }}>
        TechSolutions
      </span>
    </span>
  );
}
