"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, Clock, Bookmark } from "lucide-react";
import Link from "next/link";

const articles = [
  {
  id: 1,
  image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=800&h=500&fit=crop&q=80",
  category: "Gut Health",
  title: "Understanding SIBO and Its Impact",
  time: "8 min",
  author: "Dr. James Chen",
},
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=600&h=400&fit=crop",
    category: "Nutrition",
    title: "Feeding Your Microbiome: A Food Guide",
    time: "12 min",
    author: "Dr. Sarah Park",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1511174511562-5f7f18b874f8?w=600&h=400&fit=crop",
    category: "Immunity",
    title: "Postbiotics: The Next Frontier",
    time: "9 min",
    author: "Dr. Raj Kumar",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=600&h=400&fit=crop",
    category: "Mental Health",
    title: "Can Gut Bacteria Reduce Anxiety?",
    time: "11 min",
    author: "Dr. David Wu",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=400&fit=crop",
    category: "Skin",
    title: "The Gut-Skin Connection Explained",
    time: "7 min",
    author: "Dr. Amara Thompson",
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1515894203077-9cd36032142f?w=600&h=400&fit=crop",
    category: "Sleep",
    title: "How Your Gut Controls Your Sleep",
    time: "10 min",
    author: "Dr. Elena Laurent",
  },
];

export function ArticleGrid() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section ref={ref} className="py-20 md:py-28 bg-[#f0efe9]">
      <div className="container mx-auto px-6 sm:px-8 lg:px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="flex items-end justify-between mb-12"
        >
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#1a3c1a]/40 mb-3 block">
              Latest
            </span>
            <h2 className="text-3xl md:text-4xl font-semibold text-[#1a3c1a] tracking-tight">
              Recent Articles
            </h2>
          </div>
          <Link
            href="/learn/all"
            className="hidden md:inline-flex items-center gap-1.5 text-sm font-medium text-[#1a3c1a]/60 hover:text-[#1a3c1a] transition-colors group"
          >
            View all
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article, index) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 25 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group bg-white rounded-2xl overflow-hidden border border-[#1a3c1a]/5 hover:shadow-lg hover:shadow-[#1a3c1a]/5 transition-all duration-500"
            >
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="33vw"
                  unoptimized
                />
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider text-[#1a3c1a]">
                    {article.category}
                  </span>
                </div>
                <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Bookmark className="w-3.5 h-3.5 text-[#1a3c1a]" />
                </button>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-base font-semibold text-[#1a3c1a] leading-snug mb-3 group-hover:text-[#1a3c1a]/80 transition-colors">
                  {article.title}
                </h3>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-[#1a3c1a]/40">
                    <Clock className="w-3 h-3" />
                    {article.time}
                  </div>
                  <span className="text-xs text-[#1a3c1a]/30">{article.author}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}