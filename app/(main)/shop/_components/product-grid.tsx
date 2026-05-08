"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ProductCard } from "./product-card";
import { QuickViewModal } from "./quick-view-modal";
import Pagination from "./pagination";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { GuaranteeStrip } from "./guarantee-strip";
import { TrustPillars } from "./trust-pillars";
import { CompleteRoutine } from "./complete-routine";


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
  const [sortBy, setSortBy] = useState("featured");
  const productsPerPage = 6;

  const sortedProducts = useMemo(() => {
    const result = [...products];
    const parsePrice = (p: string) => parseFloat(p.replace(/[^0-9.]/g, ""));

    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
        break;
      case "price-high":
        result.sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
        break;
      case "best-sellers":
        // Simulated: Sort by rating/reviews since we don't have a 'sales' field
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "new-arrivals":
        // Simulated: reverse order of original array
        result.reverse();
        break;
      default:
        // 'featured' - original order
        break;
    }
    return result;
  }, [products, sortBy]);

  const totalPages = Math.ceil(sortedProducts.length / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;
  const endIndex = startIndex + productsPerPage;
  const paginatedProducts = sortedProducts.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSortChange = (value: string) => {
    setSortBy(value);
    setCurrentPage(1); // Reset to first page on sort
  };

  return (
    <div className="flex-1 flex flex-col">
      {/* Sort Bar */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#1a3c1a]/10">
        <span className="text-sm text-[#1a3c1a]/60">
          Showing {startIndex + 1}-{Math.min(endIndex, products.length)} of {products.length} products
        </span>
        <Select value={sortBy} onValueChange={handleSortChange}>
          <SelectTrigger className="w-[180px] border-none bg-transparent text-[#1a3c1a] font-medium focus:ring-0 focus:ring-offset-0 transition-colors hover:text-[#1a3c1a]/70">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent className="bg-white border-[#1a3c1a]/10">
            <SelectItem value="featured" className="text-[#1a3c1a] focus:bg-[#1a3c1a]/5 focus:text-[#1a3c1a]">Featured</SelectItem>
            <SelectItem value="best-sellers" className="text-[#1a3c1a] focus:bg-[#1a3c1a]/5 focus:text-[#1a3c1a]">Best Sellers</SelectItem>
            <SelectItem value="new-arrivals" className="text-[#1a3c1a] focus:bg-[#1a3c1a]/5 focus:text-[#1a3c1a]">New Arrivals</SelectItem>
            <SelectItem value="price-low" className="text-[#1a3c1a] focus:bg-[#1a3c1a]/5 focus:text-[#1a3c1a]">Price: Low to High</SelectItem>
            <SelectItem value="price-high" className="text-[#1a3c1a] focus:bg-[#1a3c1a]/5 focus:text-[#1a3c1a]">Price: High to Low</SelectItem>
          </SelectContent>
        </Select>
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