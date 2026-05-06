"use client";

import { useRef } from "react";
import { FaEye } from "react-icons/fa6";
import { motion, Variants } from "framer-motion";
import { Star, Eye, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { HiShoppingBag } from "react-icons/hi2";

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
  rating: number;
  reviews: string;
}

const item:Variants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

interface ProductCardProps {
  product: Product;
  onQuickView: () => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    videoRef.current?.play();
  };

  const handleMouseLeave = () => {
    videoRef.current?.pause();
  };

  return (
    <motion.div
      variants={item}
      className="group relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#e8ebe3] mb-4">
        <video
          ref={videoRef}
          src={product.video}
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* Badge */}
        {product.badge && (
          <div className="absolute top-3 left-3 z-10">
            <span
              className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                product.badge.includes("Save")
                  ? "bg-[#d4f291] text-[#1a3c1a]"
                  : product.badge === "Bestseller"
                  ? "bg-[#d4f291] text-[#1a3c1a]"
                  : "bg-white/90 text-[#1a3c1a] backdrop-blur-sm"
              }`}
            >
              {product.badge}
            </span>
          </div>
        )}

        {/* Hover Actions */}
        <motion.div
          className="absolute bottom-3 left-3 right-3 z-10 flex gap-2 opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0"
        >
          <button
            onClick={(e) => {
              e.preventDefault();
              onQuickView();
            }}
            className="flex-1 flex items-center justify-center gap-2 bg-white/90 backdrop-blur-md text-[#1a3c1a] text-xs font-semibold py-3 rounded-xl hover:bg-white transition-colors cursor-pointer"
          >
            <FaEye />
            <span>Quick View</span>
          </button>
          <Link
            href={`/shop/${product.id}`}
            className="flex items-center justify-center w-12 bg-[#1a3c1a] text-white rounded-xl hover:bg-[#142e14] transition-colors"
          >
            <HiShoppingBag className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>

      {/* Product Info */}
      <Link href={`/shop/${product.id}`} className="block group/link">
        <div className="flex items-start justify-between gap-2 mb-1">
          <div>
            <span className="inline-flex items-center px-1.5 py-0.5 rounded border border-[#1a3c1a]/20 text-[10px] font-medium text-[#1a3c1a] mb-2">
              {product.code}
            </span>
            <h3 className="text-base font-semibold text-[#1a3c1a] group-hover/link:text-[#1a3c1a]/80 transition-colors">
              {product.name}
            </h3>
            <p className="text-sm text-[#1a3c1a]/50 mt-0.5">{product.subtitle}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 mt-2">
          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-[#1a3c1a] text-[#1a3c1a]" />
            <span className="text-sm font-medium text-[#1a3c1a]">{product.rating}</span>
          </div>
          <span className="text-xs text-[#1a3c1a]/40">({product.reviews})</span>
        </div>

        <div className="flex items-center gap-2 mt-2">
          <span className="text-lg font-semibold text-[#1a3c1a]">{product.price}</span>
          {product.originalPrice && (
            <span className="text-sm text-[#1a3c1a]/40 line-through">
              {product.originalPrice}
            </span>
          )}
          <span className="text-xs text-[#1a3c1a]/50">{product.priceNote}</span>
        </div>
      </Link>
    </motion.div>
  );
}
