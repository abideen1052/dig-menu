"use client";

import { useEffect, useRef } from "react";
import type { CategoryId, MenuCategory } from "@/types/menu";

interface CategoryNavigationProps {
  categories: MenuCategory[];
  activeCategory: CategoryId;
  onSelectCategory: (categoryId: CategoryId) => void;
}

export function CategoryNavigation({
  categories,
  activeCategory,
  onSelectCategory,
}: CategoryNavigationProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const container = scrollContainerRef.current;
    const activeTab = tabRefs.current[activeCategory];
    if (!container || !activeTab) return;

    // Scroll only the horizontal pill container so we never cancel vertical
    // section scrolling triggered simultaneously on mobile browsers.
    const targetLeft =
      activeTab.offsetLeft -
      container.clientWidth / 2 +
      activeTab.offsetWidth / 2;

    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "smooth",
    });
  }, [activeCategory]);

  return (
    <nav
      aria-label="Dessert categories"
      className="sticky top-0 z-30 border-b border-[#FA87A4]/25 bg-[#FFF7FA]/92 backdrop-blur-md"
    >
      <div className="mx-auto max-w-6xl px-4 py-3 sm:px-6">
        <div
          ref={scrollContainerRef}
          className="no-scrollbar flex items-center gap-2.5 overflow-x-auto sm:justify-center"
        >
          {categories.map((category) => {
            const isActive = category.id === activeCategory;

            return (
              <button
                key={category.id}
                ref={(el) => {
                  tabRefs.current[category.id] = el;
                }}
                type="button"
                onClick={() => onSelectCategory(category.id)}
                aria-current={isActive ? "true" : undefined}
                className={`shrink-0 cursor-pointer rounded-full px-4 py-2 text-sm font-bold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#292929] ${
                  isActive
                    ? "bg-[#FFE04B] text-[#292929] shadow-[0_6px_16px_-6px_rgba(41,41,41,0.35)] ring-2 ring-[#292929]/15"
                    : "bg-[#FFFFFF] text-[#292929]/80 ring-1 ring-[#FA87A4]/30 hover:bg-[#FFE4EC] hover:text-[#292929]"
                }`}
              >
                {category.name}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
