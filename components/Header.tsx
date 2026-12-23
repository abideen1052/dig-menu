import { BrandMark } from "@/components/BrandMark";
import { BRAND_CONFIG } from "@/lib/brand";

export function Header() {
  return (
    <header className="w-full bg-[#FA87A4] text-[#292929]">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a
          href="#top"
          aria-label={BRAND_CONFIG.name}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#292929] rounded-xl"
        >
          <BrandMark size="md" />
        </a>

        <span className="inline-flex items-center rounded-full bg-[#FFE04B] px-3 py-1 text-[11px] font-bold tracking-[0.14em] text-[#292929] shadow-xs ring-1 ring-[#292929]/10 sm:text-xs">
          {BRAND_CONFIG.tagline}
        </span>
      </div>
    </header>
  );
}
