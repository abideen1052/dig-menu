"use client";

import { ProductMedia } from "@/components/ProductMedia";
import { formatRupeePrice } from "@/lib/cloudinary";
import type { MenuItem } from "@/types/menu";

interface ProductCardProps {
  item: MenuItem;
  onExpand: (item: MenuItem) => void;
}

export function ProductCard({ item, onExpand }: ProductCardProps) {
  return (
    <article className="flex h-full flex-col rounded-[26px] border border-[#FA87A4]/20 bg-[#FFFFFF] p-2.5 shadow-[0_10px_28px_-14px_rgba(250,135,164,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-14px_rgba(250,135,164,0.68)] sm:p-3">
      <ProductMedia item={item} onExpand={onExpand} />

      <div className="flex flex-1 flex-col justify-between gap-2 px-1 pb-1 pt-3">
        <h3 className="font-display text-[15px] font-semibold leading-snug text-[#292929] sm:text-base">
          {item.name}
        </h3>

        <div className="flex items-center justify-between pt-0.5">
          <span className="inline-flex items-center rounded-full bg-[#FFE04B] px-3 py-1 text-xs font-extrabold tracking-tight text-[#292929] ring-1 ring-[#292929]/10 sm:text-sm">
            {formatRupeePrice(item.price)}
          </span>
        </div>
      </div>
    </article>
  );
}
