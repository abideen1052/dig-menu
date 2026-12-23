"use client";

import { ProductGrid } from "@/components/ProductGrid";
import type { MenuCategory, MenuItem } from "@/types/menu";

interface MenuSectionProps {
  category: MenuCategory;
  items: MenuItem[];
  onExpandItem: (item: MenuItem) => void;
}

export function MenuSection({
  category,
  items,
  onExpandItem,
}: MenuSectionProps) {
  return (
    <section
      id={category.id}
      data-category-id={category.id}
      aria-labelledby={`heading-${category.id}`}
      className="scroll-mt-20 py-6 sm:py-9"
    >
      <div className="mb-4 flex flex-wrap items-end justify-between gap-2 sm:mb-6">
        <div>
          <div className="mb-1.5 flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-block h-2.5 w-6 rounded-full bg-[#FA87A4]"
            />
            <span
              aria-hidden="true"
              className="inline-block h-2.5 w-2.5 rounded-full bg-[#FFE04B]"
            />
          </div>
          <h2
            id={`heading-${category.id}`}
            className="font-display text-2xl font-bold tracking-tight text-[#292929] sm:text-3xl"
          >
            {category.name}
          </h2>
          <p className="mt-0.5 text-xs font-medium text-[#5C4F53] sm:text-sm">
            {category.description}
          </p>
        </div>

        <span className="inline-flex items-center rounded-full bg-[#FFE4EC] px-3 py-1 text-xs font-bold text-[#292929]">
          {items.length} {items.length === 1 ? "item" : "items"}
        </span>
      </div>

      <ProductGrid items={items} onExpandItem={onExpandItem} />
    </section>
  );
}
