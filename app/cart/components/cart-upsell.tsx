"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Check } from "lucide-react";

const upsells = [
  {
    id: "bundle",
    code: "Bundle",
    name: "Daily Essentials Duo",
    description: "DS-01® + DM-02™ together",
    price: 67.48,
    originalPrice: 89.98,
    savings: "Save 25%",
  },
  {
    id: "pm-02",
    code: "PM-02™",
    name: "Sleep + Restore",
    description: "Restorative sleep support",
    price: 34.99,
    savings: null,
  },
];

export function CartUpsell() {
  const [addedIds, setAddedIds] = useState<string[]>([]);

  const toggleAdd = (id: string) => {
    setAddedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="rounded-2xl bg-[#f0efe9] border border-[#1a3c1a]/5 p-6 md:p-8"
    >
      <div className="flex items-center gap-2 mb-6">
        <span className="w-1.5 h-1.5 rounded-full bg-[#d4f291]" />
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#1a3c1a]/40">
          Complete Your Routine
        </span>
      </div>

      <div className="space-y-4">
        {upsells.map((item) => {
          const isAdded = addedIds.includes(item.id);

          return (
            <div
              key={item.id}
              className="flex items-center gap-4 p-4 rounded-xl bg-white border border-[#1a3c1a]/5 hover:border-[#1a3c1a]/10 transition-colors"
            >
              {/* Visual */}
              <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-[#1a3c1a] flex items-center justify-center">
                <span className="text-[10px] font-bold text-[#d4f291] tracking-wider">
                  {item.code}
                </span>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-semibold text-[#1a3c1a]">{item.name}</h4>
                  {item.savings && (
                    <span className="px-2 py-0.5 rounded-full bg-[#d4f291] text-[#1a3c1a] text-[9px] font-bold uppercase tracking-wider">
                      {item.savings}
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#1a3c1a]/40 mt-0.5">{item.description}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-sm font-semibold text-[#1a3c1a]">
                    ${item.price.toFixed(2)}
                  </span>
                  {item.originalPrice && (
                    <span className="text-xs text-[#1a3c1a]/30 line-through">
                      ${item.originalPrice.toFixed(2)}
                    </span>
                  )}
                </div>
              </div>

              {/* Add button */}
              <button
                onClick={() => toggleAdd(item.id)}
                className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                  isAdded
                    ? "bg-[#d4f291] text-[#1a3c1a]"
                    : "bg-[#1a3c1a]/5 text-[#1a3c1a]/40 hover:bg-[#1a3c1a] hover:text-white"
                }`}
              >
                {isAdded ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </button>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}