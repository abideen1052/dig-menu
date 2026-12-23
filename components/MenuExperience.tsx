"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CategoryNavigation } from "@/components/CategoryNavigation";
import {
  MediaLightbox,
  getCategoryNameForItem,
} from "@/components/MediaLightbox";
import { MenuSection } from "@/components/MenuSection";
import type { CategoryId, MenuCategory, MenuItem } from "@/types/menu";

interface MenuExperienceProps {
  categories: MenuCategory[];
  items: MenuItem[];
}

export function MenuExperience({ categories, items }: MenuExperienceProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryId>(
    categories[0]?.id ?? "loaded-bomboloni"
  );
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const isManualScrollRef = useRef(false);
  const manualScrollTimerRef = useRef<number | null>(null);

  const handleSelectCategory = useCallback((categoryId: CategoryId) => {
    setActiveCategory(categoryId);
    isManualScrollRef.current = true;

    if (manualScrollTimerRef.current) {
      window.clearTimeout(manualScrollTimerRef.current);
    }

    const section = document.getElementById(categoryId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    manualScrollTimerRef.current = window.setTimeout(() => {
      isManualScrollRef.current = false;
    }, 750);
  }, []);

  useEffect(() => {
    const sections = categories
      .map((cat) => document.getElementById(cat.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (isManualScrollRef.current) return;

        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        const topEntry = visible[0];
        if (!topEntry) return;

        const catId = topEntry.target.getAttribute("data-category-id") as CategoryId | null;
        if (catId) {
          setActiveCategory(catId);
        }
      },
      {
        rootMargin: "-88px 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
      if (manualScrollTimerRef.current) {
        window.clearTimeout(manualScrollTimerRef.current);
      }
    };
  }, [categories]);

  const handleCloseLightbox = useCallback(() => {
    setSelectedItem(null);
  }, []);

  return (
    <>
      <CategoryNavigation
        categories={categories}
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-12 sm:px-6 sm:pb-16">
        {categories.map((category) => {
          const categoryItems = items.filter(
            (item) => item.category === category.id
          );

          return (
            <MenuSection
              key={category.id}
              category={category}
              items={categoryItems}
              onExpandItem={setSelectedItem}
            />
          );
        })}
      </main>

      <MediaLightbox
        item={selectedItem}
        categoryName={
          selectedItem
            ? getCategoryNameForItem(categories, selectedItem.category)
            : undefined
        }
        onClose={handleCloseLightbox}
      />
    </>
  );
}
