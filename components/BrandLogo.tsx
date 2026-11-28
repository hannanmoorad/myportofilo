import Image from "next/image";

export function BrandLogo({ compact = false }: { compact?: boolean }) {
  const size = compact ? "h-7" : "h-9";

  return (
    <span className="inline-flex shrink-0 items-center">
      <Image
        src="/assets/brand/hmdev-logo-dark.png"
        width={417}
        height={87}
        alt="HM/DEV — Web Studio"
        className={`${size} w-auto dark:hidden`}
      />
      <Image
        src="/assets/brand/hmdev-logo-light.png"
        width={417}
        height={87}
        alt="HM/DEV — Web Studio"
        className={`${size} hidden w-auto dark:block`}
      />
    </span>
  );
}
