import Image from "next/image";
import { BRAND_CONFIG } from "@/lib/brand";

interface BrandMarkProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function BrandMark({ size = "md", className = "" }: BrandMarkProps) {
  if (BRAND_CONFIG.logoUrl) {
    const heightClass =
      size === "lg" ? "h-12 sm:h-14" : size === "sm" ? "h-8" : "h-10";

    return (
      <Image
        src={BRAND_CONFIG.logoUrl}
        alt={BRAND_CONFIG.name}
        width={200}
        height={56}
        unoptimized
        priority={size !== "sm"}
        className={`${heightClass} w-auto max-w-[200px] object-contain ${className}`}
      />
    );
  }

  const textSize =
    size === "lg"
      ? "text-2xl sm:text-3xl"
      : size === "sm"
        ? "text-lg"
        : "text-xl sm:text-2xl";

  return (
    <span
      className={`inline-flex items-center gap-2 font-display font-bold tracking-tight text-[#292929] ${textSize} ${className}`}
    >
      <span
        aria-hidden="true"
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#FFE04B] text-sm font-bold text-[#292929] shadow-sm ring-2 ring-[#292929]/10"
      >
        M
      </span>
      <span className="leading-none">
        Maniac{" "}
        <span className="text-[#C73D64] sm:text-[#B9355B]">Desserts</span>
      </span>
    </span>
  );
}
