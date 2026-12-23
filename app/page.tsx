import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { MenuExperience } from "@/components/MenuExperience";
import { MENU_CATEGORIES, MENU_ITEMS } from "@/data/menu";

export default function Home() {
  return (
    <div className="flex min-h-full flex-col bg-[#FFF7FA]">
      <Header />
      <HeroSection
        totalItems={MENU_ITEMS.length}
        totalCategories={MENU_CATEGORIES.length}
      />
      <MenuExperience categories={MENU_CATEGORIES} items={MENU_ITEMS} />
      <Footer />
    </div>
  );
}
