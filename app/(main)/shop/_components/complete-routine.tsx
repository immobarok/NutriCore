"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";

const bundleItems = [
  {
    id: "ds-01",
    name: "Daily Synbiotic",
    subtitle: "Probiotic + Prebiotic",
    price: "$49.99",
    image: "https://i.ibb.co/wNTXt5y1/Chat-GPT-Image-May-8-2026-06-03-03-AM.png",
  },
  {
    id: "p3-om",
    name: "PDS-08™",
    subtitle: "Pediatric Synbiotic",
    price: "$39.99",
    image: "https://i.ibb.co/wNTXt5y1/Chat-GPT-Image-May-8-2026-06-03-03-AM.png",
  },
  {
    id: "vs-01",
    name: "Vaginal Synbiotic",
    subtitle: "Vaginal + Urinary",
    price: "$44.99",
    image: "https://i.ibb.co/wNTXt5y1/Chat-GPT-Image-May-8-2026-06-03-03-AM.png",
  },
];

export function CompleteRoutine() {
  return (
    <section className="w-full bg-white py-20 md:py-28 overflow-hidden relative">

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[11px] font-bold text-[#d4f291]/60 uppercase tracking-[0.2em] mb-3">
              Build Your Protocol
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight">
              Complete your routine.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link
              href="/shop"
              className="group inline-flex items-center gap-2 text-sm font-medium text-white/60 hover:text-[#d4f291] transition-colors"
            >
              View all products
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {bundleItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link
                href={`/shop/${item.id}`}
                className="group block relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-300"
              >
                <div className="relative w-full aspect-square max-w-[180px] mx-auto mb-6">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-contain drop-shadow-xl group-hover:scale-105 transition-transform duration-500"
                    unoptimized
                  />
                </div>

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-base font-semibold text-white mb-0.5">
                      {item.name}
                    </h3>
                    <p className="text-sm text-white/40">{item.subtitle}</p>
                  </div>
                  <span className="text-sm font-semibold text-[#d4f291] shrink-0">
                    {item.price}
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-2 text-xs font-medium text-white/30 group-hover:text-[#d4f291] transition-colors">
                  <Plus className="w-3.5 h-3.5" />
                  Add to protocol
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}