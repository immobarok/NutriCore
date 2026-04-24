import { ShopContent } from "./_components/shop-content";
import { ShopHero } from "./_components/shop-hero";


export const metadata = {
  title: "Shop — Seed Health",
  description: "Clinically-studied probiotics and supplements for whole body health.",
};

export default function ShopPage() {
  return (
    <main className="min-h-screen bg-[#fafaf8]">
      <ShopHero />
      <ShopContent />
    </main>
  );
}