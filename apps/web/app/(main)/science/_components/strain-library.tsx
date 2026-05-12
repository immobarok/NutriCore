"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dna, Shield, Brain, Sparkles } from "lucide-react";

const categories = [
  { id: "all", label: "All Strains", icon: Sparkles },
  { id: "gut", label: "Gut Health", icon: Dna },
  { id: "immune", label: "Immunity", icon: Shield },
  { id: "cognitive", label: "Cognitive", icon: Brain },
];

const strains = [
  { name: "L. rhamnosus GG", species: "Lactobacillus rhamnosus", category: "gut", benefit: "Supports intestinal barrier integrity" },
  { name: "L. acidophilus LA-14", species: "Lactobacillus acidophilus", category: "gut", benefit: "Promotes healthy digestion" },
  { name: "L. plantarum LP-115", species: "Lactobacillus plantarum", category: "immune", benefit: "Enhances immune response" },
  { name: "B. lactis BL-04", species: "Bifidobacterium lactis", category: "immune", benefit: "Respiratory immune support" },
  { name: "L. reuteri RC-14", species: "Lactobacillus reuteri", category: "gut", benefit: "Microbial balance" },
  { name: "B. longum BB-536", species: "Bifidobacterium longum", category: "cognitive", benefit: "Gut-brain axis support" },
  { name: "L. casei LC-11", species: "Lactobacillus casei", category: "gut", benefit: "Bowel regularity" },
  { name: "B. breve M-16V", species: "Bifidobacterium breve", category: "immune", benefit: "Early immune development" },
];

export function StrainLibrary() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered = activeCategory === "all"
    ? strains
    : strains.filter((s) => s.category === activeCategory);

  return (
    <section className="w-full bg-[#fafaf8] py-24 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#1a3c1a]/40 mb-4 block">
            Strain Library
          </span>
          <h2 className="text-4xl md:text-5xl font-semibold text-[#1a3c1a] leading-[1.05] tracking-tight mb-6">
            24 strains. Each one<br />with a purpose.
          </h2>
          <p className="text-base text-[#1a3c1a]/60">
            We don't hide behind proprietary blends. Every strain is disclosed, ID-verified, and selected for its clinically demonstrated function.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat.id
                    ? "bg-[#1a3c1a] text-white shadow-lg shadow-[#1a3c1a]/20"
                    : "bg-[#1a3c1a]/5 text-[#1a3c1a]/70 hover:bg-[#1a3c1a]/10"
                }`}
              >
                <Icon className="w-4 h-4" />
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Strain Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((strain, index) => (
              <motion.div
                key={strain.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
                className="group p-6 rounded-2xl bg-white border border-[#1a3c1a]/5 hover:border-[#1a3c1a]/15 hover:shadow-lg hover:shadow-[#1a3c1a]/5 transition-all duration-300"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2 h-2 rounded-full bg-[#d4f291]" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#1a3c1a]/40">
                    {strain.category}
                  </span>
                </div>
                <h4 className="text-base font-semibold text-[#1a3c1a] mb-1 group-hover:text-[#1a3c1a]/80 transition-colors">
                  {strain.name}
                </h4>
                <p className="text-xs text-[#1a3c1a]/40 italic mb-3">
                  {strain.species}
                </p>
                <p className="text-sm text-[#1a3c1a]/60 leading-relaxed">
                  {strain.benefit}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="text-center text-xs text-[#1a3c1a]/30 mt-8">
          + 16 additional strains. Full disclosure on product packaging.
        </p>
      </div>
    </section>
  );
}