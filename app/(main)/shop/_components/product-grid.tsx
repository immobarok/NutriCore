"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ProductCard } from "./product-card";
import { QuickViewModal } from "./quick-view-modal";
import Pagination from "./pagination";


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
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 6;

  const totalPages = Math.ceil(products.length / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;
  const endIndex = startIndex + productsPerPage;
  const paginatedProducts = products.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="flex-1 flex flex-col">
      {/* Sort Bar */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#1a3c1a]/10">
        <span className="text-sm text-[#1a3c1a]/60">
          Showing {startIndex + 1}-{Math.min(endIndex, products.length)} of {products.length} products
        </span>
        <select className="text-sm text-[#1a3c1a] bg-transparent border-none focus:ring-0 cursor-pointer font-medium">
          <option>Featured</option>
          <option>Best Sellers</option>
          <option>New Arrivals</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
        </select>
      </div>

      {/* Grid */}
      <motion.div
        key={currentPage} // Reset animation on page change
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8 mb-12"
      >
        {paginatedProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onQuickView={() => setQuickViewProduct(product)}
          />
        ))}
      </motion.div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-auto pt-8 border-t border-[#1a3c1a]/10 flex justify-center">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      )}

      {/* Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}