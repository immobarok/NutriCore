import Image from "next/image";
import { HeroSection } from "./_components/hero-section";

const Page = () => {
  return (
    <main className="relative min-h-screen">
      <div className="absolute inset-0 z-[-100]">
        <Image
          src="https://i.ibb.co.com/Xrm8FGv4/science-and-tech-desktop.webp"
          alt="Hero background"
          fill
          priority
          className="object-cover"
        />
      </div>
      <HeroSection />
    </main>
  );
};

export default Page;
