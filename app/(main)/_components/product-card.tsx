"use client";

import { useRef } from "react";
import { motion, Variants } from "framer-motion";
import Link from "next/link";
import { Product } from "../types/product";
import { RippleButton } from "@/components/animate-ui/components/buttons/ripple";

interface ProductCardProps {
  product: Product;
  isActive?: boolean;
  onMouseEnter?: () => void;
}

const item: Variants = {
  hidden: { opacity: 0, y: 50 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export function ProductCard({ product, isActive, onMouseEnter }: ProductCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    videoRef.current?.play();
    onMouseEnter?.();
  };

  const handleMouseLeave = () => {
    videoRef.current?.pause();
  };

  return (
    <motion.div
      variants={item}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      animate={{
        scale: isActive ? 1.03 : 1,
        zIndex: isActive ? 20 : 1,
        y: isActive ? -8 : 0,
        height: isActive ? "580px" : "550px",
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 25,
        mass: 1,
      }}
      className="group relative flex flex-col rounded-2xl bg-[#3d5b34] border border-white/5 overflow-hidden shadow-xl cursor-pointer"
    >
      {/* Badge */}
      {product.badge && (
        <div className="absolute top-4 left-4 z-10">
          <span
            className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
              product.badge.variant === "bestseller"
                ? "bg-[#d4f291] text-[#1a3c1a]"
                : "bg-[#6b7a5e] text-white"
            }`}
          >
            {product.badge.text}
          </span>
        </div>
      )}

      {/* Card Body */}
      <div className="flex flex-col items-center text-center px-6 pt-10 pb-4 flex-1">
        {/* Code Pill */}
        <span className="inline-flex items-center px-2 py-0.5 rounded-md border border-white/20 text-[11px] font-medium text-white/70 mb-3">
          {product.code}
        </span>

        {/* Title */}
        <h3 className="text-xl md:text-[1.75rem] font-semibold text-white leading-tight mb-8">
          {product.name}
        </h3>

        <div className="relative w-full h-[240px] max-w-[540px] mx-auto rounded-xl overflow-hidden">
          <video
            ref={videoRef}
            muted
            loop
            playsInline
            preload="metadata"
            poster="https://i.ibb.co.com/DPzwKnZW/dm02-carousel-poster.webp"
            className="w-full h-full object-cover group-hover:scale-120 transition-all duration-200"
          >
            <source src={product.videoSrc.mp4} type="video/mp4" />
            {product.videoSrc.ts && (
              <source src={product.videoSrc.ts} type="video/mp2t" />
            )}
            <p className="text-white/40 text-xs text-center py-8">
              Your browser does not support this video.
            </p>
          </video>
        </div>
      </div>

      {/* Footer */}
      <div className="flex flex-col items-center gap-3 pb-7 px-6">
        <RippleButton
          asChild
          className="rounded-full px-7 py-2 h-auto text-sm font-semibold transition-all duration-200 hover:bg-white hover:text-primary"
        >
          <Link
            href={`/shop/${product.slug}`}
            className="flex items-center group-hover:scale-110 group-hover:bg-white group-hover:text-primary "
          >
            Shop Now
          </Link>
        </RippleButton>

        <span className="text-white/40 text-xs font-medium">
          Starting at {product.price} per month
        </span>
      </div>
    </motion.div>
  );
}