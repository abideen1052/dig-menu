import { Heart } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { BRAND_CONFIG } from "@/lib/brand";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[#FA87A4]/25 bg-[#FFFFFF] py-8 text-[#292929]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
        <BrandMark size="sm" />

        <p className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5C4F53]">
          <span>{BRAND_CONFIG.footerTagline}</span>
          <Heart
            className="h-4 w-4 fill-[#FA87A4] text-[#FA87A4]"
            aria-hidden="true"
          />
        </p>

        <span className="inline-flex items-center rounded-full bg-[#FFE04B] px-3 py-1 text-xs font-bold tracking-[0.12em] text-[#292929]">
          {BRAND_CONFIG.tagline}
        </span>
      </div>
    </footer>
  );
}
