"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const topics = [
  { name: "Microbiome 101", count: 24, size: "lg" },
  { name: "Probiotics", count: 18, size: "md" },
  { name: "Prebiotics", count: 12, size: "sm" },
  { name: "Gut-Brain Axis", count: 15, size: "lg" },
  { name: "Immunity", count: 21, size: "md" },
  { name: "SIBO", count: 8, size: "sm" },
  { name: "Postbiotics", count: 6, size: "sm" },
  { name: "Circadian Rhythm", count: 11, size: "md" },
  { name: "Skin Health", count: 14, size: "md" },
  { name: "Mental Health", count: 9, size: "sm" },
  { name: "Nutrition", count: 22, size: "lg" },
  { name: "Fermentation", count: 7, size: "sm" },
  { name: "Vaginal Health", count: 5, size: "sm" },
  { name: "Oral Microbiome", count: 4, size: "sm" },
];

const sizeClasses = {
  sm: "px-4 py-2 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3 text-base",
};

export function TopicsCloud() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section ref={ref} className="w-full bg-[#1a3c1a] py-24 md:py-32 overflow-hidden">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#d4f291]/50 mb-3 block">
            Browse by Topic
          </span>
          <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight">
            Explore the library
          </h2>
        </motion.div>

        <div className="flex flex-wrap gap-3">
          {topics.map((topic, index) => (
            <motion.button
              key={topic.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{
                duration: 0.4,
                delay: index * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ scale: 1.05, y: -2 }}
              className={`group relative rounded-full border border-white/10 text-white/80 hover:bg-[#d4f291] hover:text-[#1a3c1a] hover:border-[#d4f291] transition-all duration-300 ${sizeClasses[topic.size as keyof typeof sizeClasses]}`}
            >
              <span className="font-medium">{topic.name}</span>
              <span className="ml-2 text-white/30 group-hover:text-[#1a3c1a]/40 text-[11px]">
                {topic.count}
              </span>
              <ArrowUpRight className="inline-block w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}