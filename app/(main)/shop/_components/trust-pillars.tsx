"use client";

import { motion } from "framer-motion";
import { FlaskConical, Leaf, Truck, ShieldCheck } from "lucide-react";

const pillars = [
  {
    icon: FlaskConical,
    title: "Clinically Studied",
    desc: "Every strain is backed by peer-reviewed human trials.",
  },
  {
    icon: Leaf,
    title: "Clean Formula",
    desc: "No fillers, preservatives, or artificial colors. Ever.",
  },
  {
    icon: Truck,
    title: "Free Shipping",
    desc: "Complimentary shipping on orders over $50.",
  },
  {
    icon: ShieldCheck,
    title: "30-Day Guarantee",
    desc: "Not satisfied? Full refund, no questions asked.",
  },
];

export function TrustPillars() {
  return (
    <section className="w-full bg-[#f4f5f0] py-20 md:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-[11px] font-bold text-[#1a3c1a]/40 uppercase tracking-[0.2em] mb-4">
            The Seed Standard
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold text-[#1a3c1a] tracking-tight">
            Why our members stay.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative bg-white rounded-2xl p-8 border border-[#1a3c1a]/5 hover:border-[#1a3c1a]/10 transition-all duration-300"
            >
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#1a3c1a]/[0.03] text-[#1a3c1a] group-hover:bg-[#d4f291]/20 transition-colors duration-300">
                <item.icon className="h-5 w-5" strokeWidth={1.5} />
              </div>
              <h3 className="text-base font-semibold text-[#1a3c1a] mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-[#1a3c1a]/50 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}