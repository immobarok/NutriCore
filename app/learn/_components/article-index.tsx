"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import Link from "next/link";

const articles = [
  { id: 1, category: "Gut Health", title: "Why Most Probiotics Don't Survive Your Stomach", time: "8 min", featured: true },
  { id: 2, category: "Immunity", title: "Your Immune System Starts in the Gut", time: "10 min", featured: false },
  { id: 3, category: "Nutrition", title: "Prebiotics vs. Probiotics: What's the Difference?", time: "6 min", featured: false },
  { id: 4, category: "Sleep", title: "How Gut Bacteria Regulate Your Circadian Rhythm", time: "9 min", featured: false },
  { id: 5, category: "Skin", title: "The Gut-Skin Axis: Clear Skin from Within", time: "7 min", featured: false },
  { id: 6, category: "Mental Health", title: "Psychobiotics: Can Bacteria Treat Anxiety?", time: "11 min", featured: false },
  { id: 7, category: "Gut Health", title: "Understanding SIBO and Its Microbiome Impact", time: "8 min", featured: false },
  { id: 8, category: "Immunity", title: "Postbiotic Metabolites: The Next Frontier", time: "9 min", featured: false },
];

export function ArticleIndex() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section ref={ref} className="bg-[#fafaf8] py-32 md:py-40">
      <div className="container mx-auto px-8 md:px-16 lg:px-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="flex items-end justify-between mb-20"
        >
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#1a3c1a]/30 mb-4 block">
              Index
            </span>
            <h2 className="text-4xl md:text-5xl font-semibold text-[#1a3c1a] tracking-tight">
              Latest Articles
            </h2>
          </div>
          <span className="hidden md:block text-sm text-[#1a3c1a]/30 font-mono">
            {String(articles.length).padStart(2, "0")} entries
          </span>
        </motion.div>

        {/* Article List */}
        <div className="space-y-0">
          {articles.map((article, index) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.06, duration: 0.5 }}
              onMouseEnter={() => setHoveredId(article.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <Link
                href={`/learn/${article.id}`}
                className="group block py-8 border-t border-[#1a3c1a]/8 relative"
              >
                <div className="flex items-start justify-between gap-8">
                  <div className="flex items-start gap-6 md:gap-10">
                    {/* Number */}
                    <span className="text-sm font-mono text-[#1a3c1a]/20 w-8 pt-1">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* Content */}
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#1a3c1a]/40">
                          {article.category}
                        </span>
                        {article.featured && (
                          <span className="px-2 py-0.5 rounded-full bg-[#d4f291] text-[#1a3c1a] text-[9px] font-bold uppercase tracking-wider">
                            Featured
                          </span>
                        )}
                      </div>
                      <h3 className="text-2xl md:text-3xl font-medium text-[#1a3c1a] leading-snug group-hover:text-[#1a3c1a]/70 transition-colors">
                        {article.title}
                      </h3>
                    </div>
                  </div>

                  {/* Right: Time + Arrow */}
                  <div className="flex items-center gap-6 pt-2">
                    <span className="hidden md:flex items-center gap-1.5 text-xs text-[#1a3c1a]/30">
                      <Clock className="w-3 h-3" />
                      {article.time}
                    </span>
                    <div className="w-10 h-10 rounded-full border border-[#1a3c1a]/10 flex items-center justify-center group-hover:bg-[#1a3c1a] group-hover:border-[#1a3c1a] transition-all duration-300">
                      <ArrowUpRight className="w-4 h-4 text-[#1a3c1a]/30 group-hover:text-white transition-colors" />
                    </div>
                  </div>
                </div>

                {/* Hover line */}
                <motion.div
                  className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#d4f291]"
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: hoveredId === article.id ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                  style={{ originY: 0 }}
                />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}