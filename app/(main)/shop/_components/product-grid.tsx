"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ProductCard } from "./product-card";
import { QuickViewModal } from "./quick-view-modal";


interface Product {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  price: string;
  originalPrice?: string;
  priceNote: string;
  badge: string | null;
  image: string;
  video: string;
  category: string;
  tags: string[];
  rating: number;
  reviews: string;
  description: string;
}

interface ProductGridProps {
  products: Product[];
}

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

export function ProductGrid({ products }: ProductGridProps) {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  return (
    <div className="flex-1">
      {/* Sort Bar */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#1a3c1a]/10">
        <span className="text-sm text-[#1a3c1a]/60">
          Showing {products.length} products
        </span>
        <select className="text-sm text-[#1a3c1a] bg-transparent border-none focus:ring-0 cursor-pointer">
          <option>Featured</option>
          <option>Best Sellers</option>
          <option>New Arrivals</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
        </select>
      </div>

      {/* Grid */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8"
      >
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onQuickView={() => setQuickViewProduct(product)}
          />
        ))}
      </motion.div>

      {/* Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}