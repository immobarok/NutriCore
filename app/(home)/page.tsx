import Image from "next/image";
import { HeroSection } from "./_components/hero-section";
import { ProductSection } from "./_components/product-section";
import { BackgroundSection } from "./_components/background-section";
import { BundleSection } from "./_components/bundle-section";
import { TechnologySection } from "./_components/technology-section";
import { ScienceSection } from "./_components/science-section";
import { StoriesSection } from "./_components/stories-section";

const Page = () => {
  return (
    <main >
      <section  className="relative min-h-screen">
        <div className="absolute inset-0 z-[-50]">
        <Image
          src="https://i.ibb.co.com/Xrm8FGv4/science-and-tech-desktop.webp"
          alt="Hero background"
          fill
          priority
          className="object-cover rounded-b-[100px]"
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
    </main>
  );
};

export default Page;
