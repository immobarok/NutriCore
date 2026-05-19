import DS01BenefitsSection from "./benefits-section";
import DS01CompareSection from "./compare-section";
import HealthyGutSection from "./healthy-gut-section";
import { ProductGallery } from "./product-gallery";
import { ProductSidebar } from "./product-sidebar";
import SustainableDeliverySection from "./sustainable-delivery-section";
import TestingAndFAQSection from "./testing-and-faq-section";


const product = {
  id: "ds-01",
  code: "DS-01®",
  name: "Daily Synbiotic",
  subtitle: "Probiotic + Prebiotic",
  image: "https://i.ibb.co.com/35zjRBps/npd-am-c2391a6819effb5bc5dd96153dd97f37ef171204.webp",
  rating: 4.8,
  reviewCount: "12,280",
  reviewLink: "#reviews",
  description:
    "Daily probiotic + prebiotic clinically validated to relieve bloating, gas, and irregularity. Powered by 24 strains that promote whole body health.*",
  price: "$49.99",
  originalBundlePrice: "$89.98",
  bundlePrice: "$67.48",
  badge: "Bestseller",
  videoSrc: {
    mp4: "/videos/product1.mp4",
  },
  images: [
    "https://i.ibb.co.com/35zjRBps/npd-am-c2391a6819effb5bc5dd96153dd97f37ef171204.webp",
    "https://i.ibb.co.com/QjPJgHvC/484bcfe52cad8fa63d1c023a5b15bcdd938d195a-1.webp",
    "https://i.ibb.co.com/GvrF3cKN/3edb1a43e25a44ba430d5e5d3245108e83c61753-1.webp",
    "https://i.ibb.co.com/27JK2Lbt/dm-g-02-1000x.webp",
  ],
  benefits: [
    "Reduces bloating and gas within 1 week",
    "Reduces bloating and gas",
    "Improves regularity and digestive discomfort",
    "Supports whole body health",
    "Tested in multiple full formulation randomized, placebo-controlled clinical trials",
  ],
  bundleImage: "https://i.ibb.co.com/217gXt5w/Daily-Essentials-Duo.webp",
};

export function ProductDetails() {
  return (
    <section className="w-full bg-[#fafaf8] py-12 md:py-20 mt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-0">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <ProductGallery videoSrc={product.videoSrc} images={product.images} />
          <ProductSidebar product={product} />
        </div>
        <div>
          <HealthyGutSection />
          <DS01BenefitsSection />
        </div>
      </div>
      <DS01CompareSection />
      <SustainableDeliverySection />
      <TestingAndFAQSection />
    </section>
  );
}