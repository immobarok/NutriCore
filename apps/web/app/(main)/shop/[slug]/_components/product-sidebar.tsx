"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, Minus, Plus, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useCartStore } from "@/store/cart-store";
import { toast } from "sonner";

interface ProductSidebarProps {
  product: {
    id: string;
    code: string;
    name: string;
    subtitle: string;
    image: string;
    rating: number;
    reviewCount: string;
    reviewLink: string;
    description: string;
    price: string;
    badge?: string | null;
    benefits: string[];
    bundleImage?: string | null;
    bundlePrice?: string | null;
    originalBundlePrice?: string | null;
  };
}

export function ProductSidebar({ product }: ProductSidebarProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [benefitsOpen, setBenefitsOpen] = useState(true);
  const [ingredientsOpen, setIngredientsOpen] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  const handleStart = async () => {
    setIsSubmitting(true);
    try {
      const priceValue = parseFloat(product.price.replace(/[^0-9.]/g, ""));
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
  };

  return (
    <div className="flex flex-col gap-6 lg:pt-4">
      {/* Title */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <span className="inline-flex items-center px-1.5 py-0.5 rounded border border-[#1a3c1a]/30 text-[10px] font-bold text-[#1a3c1a]">
            {product.code}
          </span>
          <h1 className="text-2xl md:text-3xl font-semibold text-[#1a3c1a] tracking-tight">
            {product.name}
          </h1>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 text-md">
          <span className="font-semibold text-[#1a3c1a]">{product.rating}</span>
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className="w-3.5 h-3.5 fill-[#1a3c1a] text-[#1a3c1a]"
              />
            ))}
          </div>
          <Link
            href={product.reviewLink}
            className="text-[#1a3c1a]/70 underline underline-offset-2 hover:text-[#1a3c1a] transition-colors"
          >
            {product.reviewCount} Reviews
          </Link>
        </div>
      </div>

      {/* Description */}
      <p className="text-md font-medium text-primary leading-relaxed">
        {product.description}
      </p>

      {/* Price */}
      <div className="flex items-center gap-3">
        <span className="text-2xl font-semibold text-[#1a3c1a]">
          {product.price}
        </span>
        {product.badge && (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#d4f291] text-[#1a3c1a] text-[10px] font-bold uppercase tracking-wider">
            {product.badge}
          </span>
        )}
      </div>

      <p className="text-sm text-[#1a3c1a]/60 -mt-3">
        30-day supply delivered monthly. Pause or cancel anytime.
      </p>

      {/* CTA */}
      <Button
        onClick={handleStart}
        disabled={isSubmitting}
        className="w-full bg-[#1a3c1a] hover:bg-[#142e14] text-white rounded-full py-6 text-sm font-semibold transition-colors"
      >
        {isSubmitting ? "Adding..." : "Add to Cart"}
      </Button>

      <p className="text-xs text-center text-[#1a3c1a]/70 -mt-3">
        30-day risk-free guarantee. Free US shipping.
      </p>

      {/* Accordions */}
      <div className="space-y-0 pt-2">
        <Collapsible open={benefitsOpen} onOpenChange={setBenefitsOpen}>
          <CollapsibleTrigger className="flex w-full items-center justify-between py-4 text-md font-semibold text-[#1a3c1a] border-b border-[#1a3c1a]/10 hover:opacity-70 transition-opacity">
            Benefits*
            {benefitsOpen ? (
              <Minus className="w-4 h-4 text-primary" />
            ) : (
              <Plus className="w-4 h-4 text-primary" />
            )}
          </CollapsibleTrigger>
          <CollapsibleContent className="py-4">
            <ul className="space-y-2.5">
              {product.benefits.map((benefit, i) => (
                <li
                  key={i}
                  className="text-md text-[#1a3c1a] flex items-start gap-2"
                >
                  <span className="text-[#1a3c1a] mt-1">•</span>
                  {benefit}
                </li>
              ))}
            </ul>
            <Link
              href="#"
              className="inline-flex items-center gap-1.5 text-md font-medium text-[#1a3c1a] mt-5 hover:underline underline-offset-4"
            >
              View Clinical Trials
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </CollapsibleContent>
        </Collapsible>

        <Collapsible open={ingredientsOpen} onOpenChange={setIngredientsOpen}>
          <CollapsibleTrigger className="flex w-full items-center justify-between py-4 text-md font-semibold text-[#1a3c1a] border-b border-[#1a3c1a]/10 hover:opacity-70 transition-opacity">
            Ingredients
            {ingredientsOpen ? (
              <Minus className="w-4 h-4 text-[#1a3c1a]" />
            ) : (
              <Plus className="w-4 h-4 text-[#1a3c1a]" />
            )}
          </CollapsibleTrigger>
          <CollapsibleContent className="py-4">
            <p className="text-md text-[#1a3c1a] leading-relaxed">
              DS-01® contains 24 clinically and scientifically studied probiotic
              strains alongside a polyphenol-based prebiotic. Formulated without
              animal-derived ingredients, allergens, or preservatives.
            </p>
          </CollapsibleContent>
        </Collapsible>
      </div>

      {/* Bundle Upsell */}
      <div className="flex items-start gap-4 p-8 rounded-2xl border border-gray-100 bg-[#f6f7f0]">
        <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-[#e8ebe3] flex-shrink-0">
          <Image
            src={product.bundleImage || "/images/banner-1.png"}
            alt="Daily Essentials Duo bundle"
            fill
            className="object-cover"
            sizes="64px"
            unoptimized
          />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-md font-semibold text-[#1a3c1a]">
            Bundle + Save 25%
          </h4>
          <p className="text-xs text-[#1a3c1a]/80 mt-1 leading-relaxed">
            Add DM-02™ Daily Multivitamin to your routine and save on your first
            order.
          </p>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-sm font-semibold text-primary">
              {product.bundlePrice || "$89.99"}
            </span>
            <span className="text-xs text-[#1a3c1a]/40 line-through">
              {product.originalBundlePrice || "$114.98"}
            </span>
          </div>
        </div>
        <Button
          variant="outline"
          className="rounded-full px-5 py-1.5 h-auto text-md font-semibold border-[#1a3c1a]/20 text-[#1a3c1a] hover:bg-[#1a3c1a] hover:text-white transition-colors shrink-0"
        >
          Add
        </Button>
      </div>
    </div>
  );
}