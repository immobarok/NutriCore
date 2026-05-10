import Image from "next/image";
import { HeroSection } from "./_components/hero-section";
import { ProductSection } from "./_components/product-section";
import { BackgroundSection } from "./_components/background-section";
import { BundleSection } from "./_components/bundle-section";
import { TechnologySection } from "./_components/technology-section";
import { ScienceSection } from "./_components/science-section";
import { StoriesSection } from "./_components/stories-section";
import { DualCardsContent } from "./_components/dual-cards-content";

const Page = () => {
  return (
    <main>
      <section className="relative min-h-screen">
        <div className="absolute inset-0 z-[-50]">
          {/* Mobile / Small Screen */}
          <Image
            src="https://i.ibb.co.com/LhJ99KyD/Chat-GPT-Image-May-10-2026-06-33-24-AM.png"
            alt="Hero mobile background"
            fill
            priority
            className="object-cover rounded-b-[50px] block sm:hidden"
          />

          {/* Tablet and Desktop */}
          <Image
            src="/images/banner-6.png"
            alt="Hero background"
            fill
            priority
            className="object-cover rounded-b-[50px] hidden sm:block"
          />
        </div>

        <HeroSection />
      </section>

      <section className="-mt-23 relative z-[-51] w-full">
        <BackgroundSection />
      </section>

      <ProductSection />
      <BundleSection />
      <TechnologySection />
      <ScienceSection />
      <StoriesSection />

      <section className="container mx-auto px-4 sm:px-6 lg:px-0 pb-20">
        <DualCardsContent />
      </section>
    </main>
  );
};

export default Page;