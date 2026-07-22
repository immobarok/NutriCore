import DS01BenefitsSection from "./benefits-section";
import DS01CompareSection from "./compare-section";
import HealthyGutSection from "./healthy-gut-section";
import { ProductGallery } from "./product-gallery";
import { ProductSidebar } from "./product-sidebar";
import { env } from "@/config/env";
import SustainableDeliverySection from "./sustainable-delivery-section";
import TestingAndFAQSection from "./testing-and-faq-section";
import { getProductBySlug } from "@/lib/products-data";

export async function ProductDetails({ slug }: { slug: string }) {
  const product = await getProductBySlug(slug);

  if (!product) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center text-lg text-[#1a3c1a]/60">
        Product not found
      </div>
    );
  }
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
