"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Tag, ShieldCheck, Gift } from "lucide-react";
import Link from "next/link";

interface CartSummaryProps {
  subtotal: number;
  shipping: number;
  discount: number;
}

export function CartSummary({ subtotal, shipping, discount }: CartSummaryProps) {
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);

  const total = subtotal + shipping - discount;

  const applyPromo = () => {
    if (promoCode.trim()) setPromoApplied(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="rounded-3xl bg-white border border-[#1a3c1a]/5 p-8 md:p-10 shadow-sm"
    >
      <h2 className="text-xl font-semibold text-[#1a3c1a] mb-8">Order Summary</h2>

      {/* Calculations */}
      <div className="space-y-4 mb-8">
        <div className="flex items-center justify-between text-sm">
          <span className="text-[#1a3c1a]/60">Subtotal</span>
          <span className="font-medium text-[#1a3c1a]">${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-[#1a3c1a]/60">Shipping</span>
          {shipping === 0 ? (
            <span className="text-xs font-medium text-[#1a3c1a]/40 uppercase tracking-wider">Free</span>
          ) : (
            <span className="font-medium text-[#1a3c1a]">${shipping.toFixed(2)}</span>
          )}
        </div>
        {discount > 0 && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-[#1a3c1a]/60">Discount</span>
            <span className="font-medium text-green-600">-${discount.toFixed(2)}</span>
          </div>
        )}
        <div className="h-px bg-[#1a3c1a]/5" />
        <div className="flex items-center justify-between">
          <span className="text-base font-semibold text-[#1a3c1a]">Total</span>
          <span className="text-2xl font-semibold text-[#1a3c1a] tracking-tight">
            ${total.toFixed(2)}
          </span>
        </div>
        <p className="text-[11px] text-[#1a3c1a]/30 text-right">
          Including applicable taxes
        </p>
      </div>

      {/* Promo Code */}
      {!promoApplied ? (
        <div className="mb-8">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#1a3c1a]/20" />
              <input
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder="Promo code"
                className="w-full pl-9 pr-4 py-3 rounded-xl bg-[#fafaf8] border border-[#1a3c1a]/8 text-sm text-[#1a3c1a] placeholder:text-[#1a3c1a]/25 focus:outline-none focus:border-[#1a3c1a]/20 transition-colors"
              />
            </div>
            <button
              onClick={applyPromo}
              className="px-5 py-3 rounded-xl border border-[#1a3c1a]/10 text-sm font-medium text-[#1a3c1a]/60 hover:bg-[#1a3c1a] hover:text-white hover:border-[#1a3c1a] transition-all"
            >
              Apply
            </button>
          </div>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="mb-8 p-4 rounded-xl bg-[#d4f291]/10 border border-[#d4f291]/20 flex items-center justify-between"
        >
          <div className="flex items-center gap-2">
            <Tag className="w-3.5 h-3.5 text-[#1a3c1a]" />
            <span className="text-sm font-medium text-[#1a3c1a]">{promoCode}</span>
          </div>
          <span className="text-xs font-medium text-green-600">Applied</span>
        </motion.div>
      )}

      {/* CTA */}
      <Link
        href="/checkout"
        className="group w-full flex items-center justify-center gap-2 bg-[#1a3c1a] hover:bg-[#142e14] text-white text-sm font-semibold rounded-full py-4 transition-colors mb-6"
      >
        Proceed to Checkout
        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
      </Link>

      <p className="text-center text-xs text-[#1a3c1a]/30 mb-8">
        30-day risk-free guarantee. Pause or cancel anytime.
      </p>

      {/* Trust badges */}
      <div className="space-y-3 pt-6 border-t border-[#1a3c1a]/5">
        <div className="flex items-center gap-3 text-xs text-[#1a3c1a]/40">
          <ShieldCheck className="w-4 h-4 text-[#1a3c1a]/30" />
          <span>SSL encrypted checkout</span>
        </div>
        <div className="flex items-center gap-3 text-xs text-[#1a3c1a]/40">
          <Gift className="w-4 h-4 text-[#1a3c1a]/30" />
          <span>Free shipping on all US orders</span>
        </div>
      </div>
    </motion.div>
  );
}