import DS01BenefitsSection from "./benefits-section";
import DS01CompareSection from "./compare-section";
import HealthyGutSection from "./healthy-gut-section";
import { ProductGallery } from "./product-gallery";
import { ProductSidebar } from "./product-sidebar";
import { env } from "@/config/env";
import SustainableDeliverySection from "./sustainable-delivery-section";
import TestingAndFAQSection from "./testing-and-faq-section";


export async function ProductDetails({ slug }: { slug: string }) {
  let product: any = null;
  try {
    const res = await fetch(`${env.API_BASE_URL}/products/${slug}`, { next: { revalidate: 0 } });
    if (res.ok) {
      const data = await res.json();
      product = {
        id: data.slug,
        code: data.badge || data.title,
        name: data.title,
        subtitle: data.shortDescription || data.category?.name || "",
        image: data.thumbnailImage,
        rating: data.averageRating || 0,
        reviewCount: data.totalReviews?.toString() || "0",
        reviewLink: "#reviews",
        description: data.description,
        price: `$${data.price}`,
        originalBundlePrice: null,
        bundlePrice: null,
        badge: data.badge || null,
        videoSrc: data.thumbnailVideo ? { mp4: data.thumbnailVideo } : undefined,
        images: data.images?.map((img: any) => img.url) || [data.thumbnailImage],
        benefits: data.benefits?.map((b: any) => b.title) || [],
        bundleImage: null,
      };
    }
  } catch (error) {
    console.error(error);
  }

  if (!product) {
    return <div>Product not found</div>;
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
