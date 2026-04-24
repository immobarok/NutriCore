"use client";

import { useState } from "react";
import { ProductCard } from "./product-card";
import type { Product } from "../types/product";

interface ProductGridProps {
  products: Product[];
}

export function ProductGrid({ products }: ProductGridProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 py-2">
      {products.map((product) => (
        <ProductCard
          key={product.slug}
          product={product}
          isActive={activeId === product.slug}
          onMouseEnter={() => setActiveId(product.slug)}
        />
      ))}
    </div>
  );
}