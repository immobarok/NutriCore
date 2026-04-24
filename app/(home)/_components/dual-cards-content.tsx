"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const fadeIn:Variants = {
  hidden: { opacity: 0, y: 50 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export function DualCardsContent() {
  return (
    <div className="grid md:grid-cols-2 gap-5 md:gap-6">
      <motion.div
        variants={fadeIn}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="relative aspect-[4/4] md:aspect-[4/4] rounded-3xl overflow-hidden group cursor-pointer"
      >
        <Image
          src="https://images.unsplash.com/photo-1501555088652-021faa106b9b?w=800&h=1000&fit=crop&q=80"
          alt="Seed Labs outdoor research"
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          unoptimized
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/25 group-hover:bg-black/30 transition-colors duration-500" />

        {/* Vertical Label — Left Edge */}
        <div
          className="absolute left-6 top-1/2 -translate-y-1/2 z-10"
          style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/90">
            ● Impact Pillar — Italy
          </span>
        </div>

        {/* Center Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-8">
          <h2 className="text-3xl md:text-4xl font-medium tracking-tight mb-4">
            Seed{" "}
            <span className="font-light">[</span>
            Labs
            <span className="font-light">]</span>
          </h2>
          
          <p className="text-sm md:text-base text-white/90 mb-8 max-w-xs">
            Because health is not just human.
          </p>

          <Link
            href="/labs"
            className="inline-flex items-center bg-white text-[#1a3c1a] text-sm font-semibold rounded-full px-7 py-3 hover:bg-white/90 transition-colors"
          >
            Read More
          </Link>
        </div>
      </motion.div>

      {/* Right Card — Shop DS-01 */}
      <motion.div
        variants={fadeIn}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="relative aspect-[4/4] md:aspect-[4/4] rounded-3xl overflow-hidden group cursor-pointer"
      >
        <Image
          src="https://i.ibb.co.com/qL7n0dNZ/Chat-GPT-Image-Apr-24-2026-10-49-41-PM.png"
          alt="Seed Labs outdoor research"
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          unoptimized
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/25 group-hover:bg-black/30 transition-colors duration-500" />

        {/* Vertical Label — Left Edge */}
        <div
          className="absolute left-6 top-1/2 -translate-y-1/2 z-10"
          style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/90">
            ● Impact Pillar — Italy
          </span>
        </div>

        {/* Center Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-8">
          <h2 className="text-3xl md:text-4xl font-medium tracking-tight mb-4">
            Change your gut health for good.*
          </h2>
          
          <p className="text-sm md:text-base text-white/90 mb-8 max-w-xs">
            Feel lasting relief in with DS-01®*
          </p>

          <Link
            href="/labs"
            className="inline-flex items-center bg-white text-[#1a3c1a] text-sm font-semibold rounded-full px-7 py-3 hover:bg-white/90 transition-colors"
          >
            Shop Now
          </Link>
        </div>
      </motion.div>
    </div>
  );
}