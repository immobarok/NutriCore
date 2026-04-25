"use client";

import { motion } from "framer-motion";
import { ShoppingBag, ArrowRight } from "lucide-react";
import Link from "next/link";

export function EmptyCart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-md mx-auto text-center py-20"
    >
      <div className="w-20 h-20 mx-auto mb-8 rounded-full bg-[#1a3c1a]/5 flex items-center justify-center">
        <ShoppingBag className="w-8 h-8 text-[#1a3c1a]/20" />
      </div>
      <h2 className="text-2xl font-semibold text-[#1a3c1a] mb-3">
        Your cart is empty.
      </h2>
      <p className="text-sm text-[#1a3c1a]/50 mb-8 leading-relaxed">
        Start with our bestselling Daily Synbiotic — clinically validated to relieve bloating and support whole body health.
      </p>
      <Link
        href="/shop"
        className="group inline-flex items-center gap-2 bg-[#1a3c1a] hover:bg-[#142e14] text-white text-sm font-semibold rounded-full px-8 py-4 transition-colors"
      >
        Shop DS-01®
        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
      </Link>
    </motion.div>
  );
}