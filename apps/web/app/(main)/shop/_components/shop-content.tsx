import { FilterSidebar } from "./filter-sidebar";
import { ProductGrid } from "./product-grid";
import { getShopProducts } from "@/lib/products-data";

const filters = {
  categories: ["All", "Gut Health", "Nutrition", "Cognitive", "Sleep", "Bundles", "Skin"],
  concerns: ["Bloating", "Immunity", "Energy", "Sleep", "Skin Health", "Stress"],
  types: ["Capsules", "Powder", "Liquid", "Bundle"],
};

export async function ShopContent() {
  const products = await getShopProducts();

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
