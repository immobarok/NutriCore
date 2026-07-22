import { FilterSidebar } from "./filter-sidebar";
import { ProductGrid } from "./product-grid";
const dummyProducts = [
  { id: "ds-01", code: "DS-01", name: "Daily Synbiotic", subtitle: "Gut Health", price: "$49", priceNote: "30-day supply", badge: "Bestseller", image: "/images/banner-2.png", video: "/videos/ds-01.webm", category: "Gut Health", tags: ["Bloating"], rating: 4.8, reviews: "124", description: "Daily support for a healthy gut." },
  { id: "am-02", code: "AM-02", name: "Focus Capsules", subtitle: "Cognitive Support", price: "$39", priceNote: "30-day supply", badge: "New", image: "/images/banner-2.png", video: "/videos/ds-01.webm", category: "Cognitive", tags: ["Energy"], rating: 4.7, reviews: "86", description: "Focused support for your daily routine." },
  { id: "sleep-reset", code: "SR-01", name: "Sleep Reset", subtitle: "Sleep Support", price: "$35", priceNote: "30-day supply", badge: null, image: "/images/banner-2.png", video: "/videos/ds-01.webm", category: "Sleep", tags: ["Sleep"], rating: 4.6, reviews: "72", description: "A calming nightly formula." },
  { id: "recovery-greens", code: "RG-01", name: "Recovery Greens", subtitle: "Daily Nutrition", price: "$45", priceNote: "30-day supply", badge: null, image: "/images/banner-2.png", video: "/videos/ds-01.webm", category: "Nutrition", tags: ["Immunity"], rating: 4.8, reviews: "93", description: "Nourishing greens for everyday recovery." },
];




const filters = {
  categories: ["All", "Gut Health", "Nutrition", "Cognitive", "Sleep", "Bundles", "Skin"],
  concerns: ["Bloating", "Immunity", "Energy", "Sleep", "Skin Health", "Stress"],
  types: ["Capsules", "Powder", "Liquid", "Bundle"],
};

export async function ShopContent() {
  const products = dummyProducts;

  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
        {/* Filter Sidebar - Client */}
        <FilterSidebar filters={filters} productCount={products.length} />

        {/* Product Grid - Client */}
        <ProductGrid products={products} />
      </div>
    </section>
  );
}
