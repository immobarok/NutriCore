import { FilterSidebar } from "./filter-sidebar";
import { ProductGrid } from "./product-grid";


const products = [
  {
    id: "ds-01",
    code: "DS-01®",
    name: "Daily Synbiotic",
    subtitle: "Probiotic + Prebiotic",
    price: "$49.99",
    priceNote: "/month",
    badge: "Bestseller",
    image: "https://i.ibb.co.com/Z60K3pXv/5c30859afe8c5e93f33ff5afad0bca175fa37ca5.webp",
    video: "/videos/ds-01.webm",
    category: "Gut Health",
    tags: ["Probiotic", "Prebiotic", "Vegan"],
    rating: 4.8,
    reviews: "12,280",
    description: "Clinically validated to relieve bloating, gas, and irregularity. 24 strains for whole body health.",
  },
  {
    id: "dm-02",
    code: "DM-02™",
    name: "Daily Multivitamin",
    subtitle: "18 Essential Nutrients",
    price: "$39.99",
    priceNote: "/month",
    badge: "New",
    image: "https://i.ibb.co.com/xqgYhnTp/1ed897199978b3f156397db8b70efcfd286565d2.webp",
    video: "/videos/ds-05.webm",
    category: "Nutrition",
    tags: ["Multivitamin", "Non-GMO", "Gluten-Free"],
    rating: 4.7,
    reviews: "8,450",
    description: "Bioavailable forms of 18 essential nutrients to fill dietary gaps and support cellular health.",
  },
  {
    id: "am-02",
    code: "AM-02™",
    name: "Energy + Focus",
    subtitle: "Cognitive Support",
    price: "$34.99",
    priceNote: "/month",
    badge: "New",
    image: "https://i.ibb.co.com/QjPJgHvC/484bcfe52cad8fa63d1c023a5b15bcdd938d195a-1.webp",
    video: "/videos/ds-06.webm",
    category: "Cognitive",
    tags: ["Nootropic", "Caffeine-Free", "Clinically Studied"],
    rating: 4.6,
    reviews: "5,230",
    description: "Sustained mental clarity without the crash. Supports ATP production and neurotransmitter balance.",
  },
  {
    id: "pm-02",
    code: "PM-02™",
    name: "Sleep + Restore",
    subtitle: "Restorative Sleep",
    price: "$34.99",
    priceNote: "/month",
    badge: null,
    image: "https://i.ibb.co.com/27JK2Lbt/dm-g-02-1000x.webp",
    video: "/videos/ds-07.webm",
    category: "Sleep",
    tags: ["Melatonin-Free", "Adaptogen", "Calming"],
    rating: 4.5,
    reviews: "3,890",
    description: "Promotes deep, restorative sleep without morning grogginess. Supports circadian rhythm naturally.",
  },
  {
    id: "bundle-duo",
    code: "Bundle",
    name: "Daily Essentials Duo",
    subtitle: "DS-01® + DM-02™",
    price: "$67.48",
    originalPrice: "$89.98",
    priceNote: "/month",
    badge: "Save 25%",
    image: "https://i.ibb.co.com/217gXt5w/Daily-Essentials-Duo.webp",
    video: "/videos/ds-08.webm",
    category: "Bundles",
    tags: ["Value", "Complete Routine", "Best Deal"],
    rating: 4.9,
    reviews: "15,600",
    description: "Our two foundational products together. Comprehensive support for gut health and daily nutrition.",
  },
  {
    id: "skin-01",
    code: "SK-01®",
    name: "Skin Probiotic",
    subtitle: "Dermis Support",
    price: "$44.99",
    priceNote: "/month",
    badge: null,
    image: "https://i.ibb.co.com/M5c3rBFY/dm-g-04-1000x.webp",
    video: "/videos/ds-01.webm",
    category: "Skin",
    tags: ["Skin Health", "Collagen Support", "Hydration"],
    rating: 4.7,
    reviews: "6,120",
    description: "Targets the gut-skin axis to improve clarity, hydration, and resilience from within.",
  },
];

const filters = {
  categories: ["All", "Gut Health", "Nutrition", "Cognitive", "Sleep", "Bundles", "Skin"],
  concerns: ["Bloating", "Immunity", "Energy", "Sleep", "Skin Health", "Stress"],
  types: ["Capsules", "Powder", "Liquid", "Bundle"],
};

export function ShopContent() {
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