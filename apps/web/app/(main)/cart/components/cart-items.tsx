"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus, X, Truck } from "lucide-react";

interface CartItem {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  price: number;
  quantity: number;
  delivery: string;
}

interface CartItemsProps {
  items: CartItem[];
}

export function CartItems({ items }: CartItemsProps) {
  const [quantities, setQuantities] = useState<Record<string, number>>(
    Object.fromEntries(items.map((i) => [i.id, i.quantity]))
  );

  const updateQty = (id: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(1, Math.min(10, (prev[id] || 1) + delta)),
    }));
  };

  const removeItem = (id: string) => {
    setQuantities((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const activeItems = items.filter((i) => quantities[i.id] !== undefined);

  return (
    <div className="space-y-0">
      <AnimatePresence mode="popLayout">
        {activeItems.map((item, index) => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -40, height: 0, marginBottom: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="group relative py-8 border-t border-[#1a3c1a]/8"
          >
            <div className="flex items-start gap-6">
              {/* Product visual — abstract capsule shape */}
              <div className="flex-shrink-0 w-20 h-24 md:w-24 md:h-28 rounded-2xl bg-[#1a3c1a] flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-16 rounded-full border-2 border-[#d4f291]/30" />
                </div>
                <span className="relative z-10 text-xs font-bold text-[#d4f291] tracking-wider">
                  {item.code}
                </span>
              </div>

              {/* Details */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg md:text-xl font-semibold text-[#1a3c1a] leading-snug">
                      {item.name}
                    </h3>
                    <p className="text-sm text-[#1a3c1a]/50 mt-1">{item.subtitle}</p>
                    <div className="flex items-center gap-2 mt-3">
                      <Truck className="w-3 h-3 text-[#1a3c1a]/30" />
                      <span className="text-xs text-[#1a3c1a]/40">{item.delivery}</span>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="text-right">
                    <span className="block text-lg font-semibold text-[#1a3c1a]">
                      ${(item.price * quantities[item.id]).toFixed(2)}
                    </span>
                    {quantities[item.id] > 1 && (
                      <span className="text-xs text-[#1a3c1a]/40">
                        ${item.price.toFixed(2)} each
                      </span>
                    )}
                  </div>
                </div>

                {/* Quantity + Remove */}
                <div className="flex items-center justify-between mt-6">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => updateQty(item.id, -1)}
                      className="w-9 h-9 rounded-lg border border-[#1a3c1a]/10 flex items-center justify-center text-[#1a3c1a]/50 hover:bg-[#1a3c1a] hover:text-white hover:border-[#1a3c1a] transition-all"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-10 text-center text-sm font-semibold text-[#1a3c1a] tabular-nums">
                      {quantities[item.id]}
                    </span>
                    <button
                      onClick={() => updateQty(item.id, 1)}
                      className="w-9 h-9 rounded-lg border border-[#1a3c1a]/10 flex items-center justify-center text-[#1a3c1a]/50 hover:bg-[#1a3c1a] hover:text-white hover:border-[#1a3c1a] transition-all"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    onClick={() => removeItem(item.id)}
                    className="flex items-center gap-1.5 text-xs text-[#1a3c1a]/30 hover:text-red-500 transition-colors group/remove"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span className="group-hover/remove:underline underline-offset-2">Remove</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Bottom divider */}
      <div className="border-t border-[#1a3c1a]/8" />
    </div>
  );
}