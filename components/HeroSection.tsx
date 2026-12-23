import { Sparkles } from "lucide-react";
import { BRAND_CONFIG } from "@/lib/brand";

interface HeroSectionProps {
  totalItems: number;
  totalCategories: number;
}

export function HeroSection({
  totalItems,
  totalCategories,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#FA87A4] pb-6 pt-2 text-[#292929] sm:pb-9 sm:pt-4"
    >
      {/* Subtle pink & yellow decorative blobs inspired by playful dessert packaging */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#FFE04B]/45 blur-2xl sm:h-64 sm:w-64"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -left-10 h-44 w-44 rounded-full bg-[#FFB4C8]/70 blur-2xl sm:h-60 sm:w-60"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-[28px] border-2 border-[#FFFFFF]/65 bg-gradient-to-br from-[#FF9DB6] via-[#FA87A4] to-[#F77496] p-5 shadow-[0_14px_34px_-14px_rgba(41,41,41,0.28)] sm:p-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[#FFFFFF]/90 px-3 py-1 text-[11px] font-bold tracking-[0.14em] text-[#292929] shadow-xs">
                <Sparkles className="h-3.5 w-3.5 text-[#E56487]" aria-hidden="true" />
                <span>{BRAND_CONFIG.tagline}</span>
              </div>

              <h1 className="font-display text-4xl font-bold tracking-tight text-[#292929] sm:text-5xl md:text-6xl">
                {BRAND_CONFIG.menuHeading}
              </h1>

              <p className="mt-1.5 max-w-lg text-sm font-medium text-[#292929]/90 sm:text-base">
                Loaded Bomboloni, thick Milk Shakes &amp; warm Mini Pancakes — tap any treat to preview up close.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1 sm:justify-end">
              <span className="inline-flex items-center rounded-full bg-[#FFE04B] px-3.5 py-1.5 text-xs font-bold text-[#292929] shadow-xs ring-1 ring-[#292929]/10">
                {totalCategories} Categories
              </span>
              <span className="inline-flex items-center rounded-full bg-[#FFFFFF]/90 px-3.5 py-1.5 text-xs font-bold text-[#292929] shadow-xs">
                {totalItems} Fresh Picks
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
