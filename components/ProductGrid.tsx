"use client";

import { ProductCard } from "@/components/ProductCard";
import type { MenuItem } from "@/types/menu";

interface ProductGridProps {
  items: MenuItem[];
  onExpandItem: (item: MenuItem) => void;
}

export function ProductGrid({ items, onExpandItem }: ProductGridProps) {
  return (
    <div className="grid grid-cols-1 gap-3.5 min-[360px]:grid-cols-2 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
      {items.map((item) => (
        <ProductCard key={item.id} item={item} onExpand={onExpandItem} />
      ))}
    </div>
  );
}
