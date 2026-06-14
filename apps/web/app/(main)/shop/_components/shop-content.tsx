import { FilterSidebar } from "./filter-sidebar";
import { ProductGrid } from "./product-grid";




const filters = {
  categories: ["All", "Gut Health", "Nutrition", "Cognitive", "Sleep", "Bundles", "Skin"],
  concerns: ["Bloating", "Immunity", "Energy", "Sleep", "Skin Health", "Stress"],
  types: ["Capsules", "Powder", "Liquid", "Bundle"],
};

export async function ShopContent() {
  let products: any[] = [];
  try {
    const res = await fetch("http://localhost:8000/api/v1/products", { next: { revalidate: 0 } });
    if (res.ok) {
      const responseObj = await res.json();
      const apiProducts = responseObj.data || [];
      products = apiProducts.map((p: any) => ({
        id: p.slug,
        code: p.badge || p.title,
        name: p.title,
        subtitle: p.shortDescription || p.category?.name || "Product",
        price: `$${p.price}`,
        priceNote: "",
        badge: p.badge || null,
        image: p.thumbnailImage,
        video: p.thumbnailVideo || null,
        category: p.category?.name || "Uncategorized",
        tags: [],
        rating: p.averageRating || 0,
        reviews: p.totalReviews?.toString() || "0",
        description: p.description,
      }));
    }
  } catch (error) {
    console.error(error);
  }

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