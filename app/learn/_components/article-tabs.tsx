"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ArrowRight, Clock, Bookmark } from "lucide-react";
import Link from "next/link";

const categories = ["All", "Gut Health", "Immunity", "Nutrition", "Sleep", "Skin", "Mental Health"];

const articles = [
  {
    id: 1,
    category: "Gut Health",
    title: "Why Most Probiotics Don't Survive Your Stomach",
    excerpt: "The acidic environment of your stomach destroys 99% of standard probiotic bacteria before they reach your gut. Here's what actually works.",
    readTime: "8 min",
    author: "Dr. James Chen",
    initials: "JC",
    date: "Apr 18, 2026",
    featured: true,
  },
  {
    id: 2,
    category: "Immunity",
    title: "Your Immune System Starts in the Gut",
    excerpt: "70% of your immune system resides in your gastrointestinal tract. We break down the science of microbial immune training.",
    readTime: "10 min",
    author: "Dr. Sarah Park",
    initials: "SP",
    date: "Apr 15, 2026",
    featured: false,
  },
  {
    id: 3,
    category: "Nutrition",
    title: "Prebiotics vs. Probiotics: What's the Difference?",
    excerpt: "One feeds the bacteria. One is the bacteria. Understanding both is essential for a thriving microbiome.",
    readTime: "6 min",
    author: "Dr. Raj Kumar",
    initials: "RK",
    date: "Apr 12, 2026",
    featured: false,
  },
  {
    id: 4,
    category: "Sleep",
    title: "How Gut Bacteria Regulate Your Circadian Rhythm",
    excerpt: "Certain strains of Bifidobacterium produce compounds that influence melatonin production. The gut-sleep connection explained.",
    readTime: "9 min",
    author: "Dr. Elena Laurent",
    initials: "EL",
    date: "Apr 10, 2026",
    featured: false,
  },
  {
    id: 5,
    category: "Skin",
    title: "The Gut-Skin Axis: Clear Skin from Within",
    excerpt: "Emerging research connects dysbiosis to acne, eczema, and premature aging. We review the clinical evidence.",
    readTime: "7 min",
    author: "Dr. Amara Thompson",
    initials: "AT",
    date: "Apr 8, 2026",
    featured: false,
  },
  {
    id: 6,
    category: "Mental Health",
    title: "Psychobiotics: Can Bacteria Treat Anxiety?",
    excerpt: "A new class of probiotics is being studied for their direct effects on GABA and serotonin production in the gut.",
    readTime: "11 min",
    author: "Dr. David Wu",
    initials: "DW",
    date: "Apr 5, 2026",
    featured: false,
  },
  {
    id: 7,
    category: "Gut Health",
    title: "Understanding SIBO and Its Microbiome Impact",
    excerpt: "Small Intestinal Bacterial Overgrowth affects millions. Learn how it disrupts your microbial ecosystem.",
    readTime: "8 min",
    author: "Dr. Nikos Liakos",
    initials: "NL",
    date: "Apr 2, 2026",
    featured: false,
  },
  {
    id: 8,
    category: "Immunity",
    title: "Postbiotic Metabolites: The Next Frontier",
    excerpt: "It's not just about live bacteria. The compounds they produce — short-chain fatty acids, bacteriocins — may be where the real benefits lie.",
    readTime: "9 min",
    author: "Dr. Hana Yamamoto",
    initials: "HY",
    date: "Mar 28, 2026",
    featured: false,
  },
];

export function ArticleTabs() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [savedIds, setSavedIds] = useState<number[]>([]);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const filtered =
    activeCategory === "All"
      ? articles
      : articles.filter((a) => a.category === activeCategory);

  const toggleSave = (id: number) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <section ref={ref} className="w-full bg-[#fafaf8] py-16 md:py-24">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#1a3c1a]/40 mb-3 block">
            Library
          </span>
          <h2 className="text-3xl md:text-4xl font-semibold text-[#1a3c1a] tracking-tight">
            Latest reads
          </h2>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex gap-2 overflow-x-auto pb-4 mb-10 scrollbar-hide"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-[#1a3c1a] text-white shadow-lg shadow-[#1a3c1a]/15"
                  : "bg-[#1a3c1a]/5 text-[#1a3c1a]/60 hover:bg-[#1a3c1a]/10 hover:text-[#1a3c1a]"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Article Grid */}
        <motion.div layout className="grid md:grid-cols-2 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((article, index) => (
              <motion.article
                key={article.id}
                layout
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative"
              >
                <div className="relative p-7 md:p-8 rounded-2xl bg-white border border-[#1a3c1a]/5 hover:border-[#1a3c1a]/12 hover:shadow-lg hover:shadow-[#1a3c1a]/4 transition-all duration-400">
                  {/* Top row */}
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="flex items-center gap-2.5">
                      <span className="px-2.5 py-1 rounded-md bg-[#1a3c1a]/5 text-[10px] font-bold uppercase tracking-wider text-[#1a3c1a]/60">
                        {article.category}
                      </span>
                      <span className="flex items-center gap-1 text-[11px] text-[#1a3c1a]/35">
                        <Clock className="w-3 h-3" />
                        {article.readTime}
                      </span>
                    </div>
                    <button
                      onClick={() => toggleSave(article.id)}
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                        savedIds.includes(article.id)
                          ? "bg-[#1a3c1a] text-white"
                          : "bg-[#1a3c1a]/5 text-[#1a3c1a]/30 hover:bg-[#1a3c1a]/10 hover:text-[#1a3c1a]"
                      }`}
                    >
                      <Bookmark className={`w-3.5 h-3.5 ${savedIds.includes(article.id) ? "fill-white" : ""}`} />
                    </button>
                  </div>

                  {/* Title */}
                  <Link href={`/learn/${article.id}`} className="block mb-3">
                    <h3 className="text-xl md:text-[1.35rem] font-semibold text-[#1a3c1a] leading-snug group-hover:text-[#1a3c1a]/80 transition-colors">
                      {article.title}
                    </h3>
                  </Link>

                  {/* Excerpt */}
                  <p className="text-sm text-[#1a3c1a]/50 leading-relaxed mb-6 line-clamp-2">
                    {article.excerpt}
                  </p>

                  {/* Bottom */}
                  <div className="flex items-center justify-between pt-5 border-t border-[#1a3c1a]/5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#1a3c1a] flex items-center justify-center">
                        <span className="text-[10px] font-semibold text-[#d4f291]">
                          {article.initials}
                        </span>
                      </div>
                      <div>
                        <p className="text-xs font-medium text-[#1a3c1a]">{article.author}</p>
                        <p className="text-[11px] text-[#1a3c1a]/35">{article.date}</p>
                      </div>
                    </div>
                    <Link
                      href={`/learn/${article.id}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1a3c1a]/50 group-hover:text-[#1a3c1a] transition-colors"
                    >
                      Read
                      <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>

                  {/* Hover accent line */}
                  <div className="absolute left-0 top-8 bottom-8 w-[3px] bg-[#d4f291] rounded-r-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Load more */}
        <div className="mt-12 text-center">
          <button className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border border-[#1a3c1a]/15 text-sm font-semibold text-[#1a3c1a] hover:bg-[#1a3c1a] hover:text-white hover:border-[#1a3c1a] transition-all duration-300">
            Load more articles
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}