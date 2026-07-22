import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductGrid } from "./product-grid";
import { Product } from "../types/product";
import { env } from "@/config/env";

const dummyProducts: Product[] = [
  { slug: "ds-01", code: "DS-01", name: "Daily Synbiotic", badge: { text: "Bestseller", variant: "bestseller" }, videoSrc: { mp4: "/videos/ds-01.webm" }, poster: "/images/banner-2.png", price: "$49", buttonVariant: "dark" },
  { slug: "am-02", code: "AM-02", name: "Focus Capsules", badge: { text: "New", variant: "new" }, videoSrc: { mp4: "/videos/ds-01.webm" }, poster: "/images/banner-2.png", price: "$39", buttonVariant: "dark" },
  { slug: "sleep-reset", code: "SR-01", name: "Sleep Reset", videoSrc: { mp4: "/videos/ds-01.webm" }, poster: "/images/banner-2.png", price: "$35", buttonVariant: "dark" },
  { slug: "recovery-greens", code: "RG-01", name: "Recovery Greens", videoSrc: { mp4: "/videos/ds-01.webm" }, poster: "/images/banner-2.png", price: "$45", buttonVariant: "dark" },
];

export async function ProductSection() {
  const products = dummyProducts;

  return (
    <section className="w-full bg-primary py-20 md:py-48 relative -mt-22">
      <div className="container mx-auto px-4 sm:px-6 lg:px-0">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-[3.5rem] font-semibold text-white leading-[1.05] tracking-tight max-w-xl">
            Whole body health starts in the gut.
          </h2>

          <div className="flex flex-col sm:flex-row sm:items-end gap-4 lg:gap-12 lg:pb-2">
            <p className="text-sm md:text-lg text-white/70 leading-relaxed max-w-md font-medium">
              Formulations that provide sustained support using key scientifically and clinically-studied ingredients.
            </p>
            <Link
              href="/shop"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-white underline underline-offset-4 decoration-white/30 hover:decoration-white transition-all whitespace-nowrap"
            >
              Shop All
              <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Client Motion Grid */}
        <ProductGrid products={products} />
      </div>
    </section>
  );
}
