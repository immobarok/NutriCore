import { CompleteRoutine } from "./_components/complete-routine";
import { GuaranteeStrip } from "./_components/guarantee-strip";
import { ShopContent } from "./_components/shop-content";
import { ShopHero } from "./_components/shop-hero";
import { TrustPillars } from "./_components/trust-pillars";


export const metadata = {
  title: "Shop — Seed Health",
  description: "Clinically-studied probiotics and supplements for whole body health.",
};

export default function ShopPage() {
  return (
    <main className="min-h-screen bg-[#fafaf8]">
      <ShopHero />
      <ShopContent />
      {/* <TrustPillars />
      <GuaranteeStrip />
      <CompleteRoutine /> */}
    </main>
  );
}