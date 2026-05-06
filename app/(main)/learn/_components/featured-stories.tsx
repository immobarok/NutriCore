"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, Clock } from "lucide-react";
import Link from "next/link";

const stories = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&h=600&fit=crop",
    category: "Gut Health",
    title: "Why Most Probiotics Don't Survive Your Stomach",
    excerpt: "The acidic environment destroys 99% of standard bacteria before they reach your gut.",
    time: "8 min",
    size: "large",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&h=800&fit=crop",
    category: "Immunity",
    title: "Your Immune System Starts in the Gut",
    excerpt: "70% of immune tissue resides in your gastrointestinal tract.",
    time: "10 min",
    size: "tall",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=600&h=400&fit=crop",
    category: "Nutrition",
    title: "Prebiotics vs. Probiotics",
    excerpt: "One feeds the bacteria. One is the bacteria.",
    time: "6 min",
    size: "small",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=400&fit=crop",
    category: "Sleep",
    title: "How Bacteria Regulate Your Circadian Rhythm",
    excerpt: "Certain strains produce compounds that influence melatonin.",
    time: "9 min",
    size: "small",
  },
];

export function FeaturedStories() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-20 md:py-28">
      <div className="container mx-auto px-6 sm:px-8 lg:px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="flex items-end justify-between mb-12"
        >
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#1a3c1a]/40 mb-3 block">
              Editor's Picks
            </span>
            <h2 className="text-3xl md:text-4xl font-semibold text-[#1a3c1a] tracking-tight">
              Featured Stories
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

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 auto-rows-[280px]">
          {stories.map((story, index) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`group relative rounded-3xl overflow-hidden cursor-pointer ${
                story.size === "large"
                  ? "md:col-span-2 md:row-span-2"
                  : story.size === "tall"
                  ? "md:row-span-2"
                  : ""
              }`}
            >
              <Image
                src={story.image}
                alt={story.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
                unoptimized
              />
              
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a3c1a]/90 via-[#1a3c1a]/20 to-transparent" />

              {/* Content */}
              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
                <span className="inline-block w-fit px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-wider mb-3">
                  {story.category}
                </span>
                <h3 className="text-xl md:text-2xl font-semibold text-white leading-snug mb-2 group-hover:text-[#d4f291] transition-colors">
                  {story.title}
                </h3>
                <p className="text-sm text-white/60 line-clamp-2 mb-3">
                  {story.excerpt}
                </p>
                <div className="flex items-center gap-2 text-white/40 text-xs">
                  <Clock className="w-3 h-3" />
                  {story.time}
                </div>
              </div>

              {/* Hover arrow */}
              <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 border border-white/10">
                <ArrowUpRight className="w-4 h-4 text-white" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}