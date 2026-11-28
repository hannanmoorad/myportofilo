export function BrandLogo({ showTagline = true }: { showTagline?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="0.5" y="0.5" width="31" height="31" rx="8" fill="#111114" stroke="#3f3f46" />
        <text
          x="15"
          y="21"
          textAnchor="middle"
          fontFamily="Arial, sans-serif"
          fontSize="14"
          fontWeight="700"
          fill="#fafafa"
        >
          HM
        </text>
        <circle cx="25" cy="7" r="3" fill="#10b981" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="text-[15px] font-semibold tracking-[-0.045em] sm:text-[17px]">HM/DEV</span>
        {showTagline && (
          <span className="mt-1 text-[8px] uppercase tracking-[0.16em] text-muted-foreground">
            Web Studio
          </span>
        )}
      </span>
    </span>
  );
}
