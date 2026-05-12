"use client";

import { motion } from "framer-motion";
import { Package, RotateCcw, HeadphonesIcon } from "lucide-react";

const items = [
  {
    icon: Package,
    label: "Free shipping over $50",
    sub: "Arrives in 3–5 business days",
  },
  {
    icon: RotateCcw,
    label: "30-day risk-free guarantee",
    sub: "Full refund if you're not happy",
  },
  {
    icon: HeadphonesIcon,
    label: "Member support",
    sub: "Text or email us anytime",
  },
];

export function GuaranteeStrip() {
  return (
    <section className="w-full bg-primary py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6  justify-center items-center ">
          {items.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex items-center gap-4 justify-center md:justify-start"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white">
                <item.icon className="h-4 w-4" strokeWidth={1.5} color="#1a3c1a" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">
                  {item.label}
                </p>
                <p className="text-xs text-white/40">{item.sub}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}