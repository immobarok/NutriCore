"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Star, ShoppingBag, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useCartStore } from "@/store/cart-store";
import { toast } from "sonner";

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
  description: string;
  tags: string[];
  rating: number;
  reviews: string;
}

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const addItem = useCartStore((state) => state.addItem);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-4xl bg-[#fafaf8] rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#1a3c1a]/5 hover:bg-[#1a3c1a]/10 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5 text-[#1a3c1a]" />
            </button>

            <div className="grid md:grid-cols-2">
              {/* Video */}
              <div className="relative aspect-[4/5] md:aspect-auto md:h-full bg-[#e8ebe3] overflow-hidden">
                <video
                  src={product.video}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Info */}
              <div className="p-8 md:p-10 flex flex-col justify-center">
                <span className="inline-flex items-center px-2 py-0.5 rounded border border-[#1a3c1a]/20 text-[10px] font-medium text-[#1a3c1a] mb-4 w-fit">
                  {product.code}
                </span>

                <h2 className="text-2xl md:text-3xl font-semibold text-[#1a3c1a] mb-2">
                  {product.name}
                </h2>
                <p className="text-sm text-[#1a3c1a]/60 mb-4">{product.subtitle}</p>

                <div className="flex items-center gap-2 mb-6">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-[#1a3c1a] text-[#1a3c1a]" />
                    <span className="text-sm font-medium text-[#1a3c1a]">
                      {product.rating}
                    </span>
                  </div>
                  <span className="text-xs text-[#1a3c1a]/40">
                    ({product.reviews} reviews)
                  </span>
                </div>

                <p className="text-sm text-[#1a3c1a]/70 leading-relaxed mb-6">
                  {product.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {product.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-[#1a3c1a]/5 text-xs text-[#1a3c1a]/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 mb-8">
                  <span className="text-2xl font-semibold text-[#1a3c1a]">
                    {product.price}
                  </span>
                  {product.originalPrice && (
                    <span className="text-lg text-[#1a3c1a]/40 line-through">
                      {product.originalPrice}
                    </span>
                  )}
                  <span className="text-sm text-[#1a3c1a]/50">
                    {product.priceNote}
                  </span>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={async () => {
                      if (!product) return;
                      setIsSubmitting(true);
                      try {
                        const priceValue = parseFloat(
                          product.price.replace(/[^0-9.]/g, "")
                        );
                        await addItem({
                          id: product.id,
                          code: product.code,
                          name: product.name,
                          subtitle: product.subtitle,
                          price: Number.isFinite(priceValue) ? priceValue : 0,
                          quantity: 1,
                          delivery: "Monthly subscription",
                          image: product.image,
                        });
                        toast.success(`${product.name} added to your cart`);
                      } finally {
                        setIsSubmitting(false);
                      }
                    }}
                    disabled={isSubmitting}
                    className="flex-1 flex items-center justify-center gap-2 bg-[#1a3c1a] hover:bg-[#142e14] text-white text-sm font-semibold py-4 rounded-full transition-colors disabled:opacity-70"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    {isSubmitting ? "Adding..." : "Add to Cart"}
                  </button>
                  <Link
                    href={`/shop/${product.id}`}
                    className="flex items-center justify-center px-6 bg-[#1a3c1a]/5 hover:bg-[#1a3c1a]/10 text-[#1a3c1a] rounded-full transition-colors"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}