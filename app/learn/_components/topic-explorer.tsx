"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const topics = [
  { name: "Microbiome 101", count: 24 },
  { name: "Probiotics", count: 18 },
  { name: "Gut-Brain Axis", count: 15 },
  { name: "Immunity", count: 21 },
  { name: "Nutrition", count: 22 },
  { name: "Sleep", count: 11 },
  { name: "Skin Health", count: 14 },
  { name: "Mental Health", count: 9 },
  { name: "Fermentation", count: 7 },
  { name: "SIBO", count: 8 },
  { name: "Postbiotics", count: 6 },
  { name: "Vaginal Health", count: 5 },
];

export function TopicExplorer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section ref={ref} className="bg-[#f0efe9] py-32 md:py-40">
      <div className="container mx-auto px-8 md:px-16 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="mb-16"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#1a3c1a]/30 mb-4 block">
            Browse
          </span>
          <h2 className="text-4xl md:text-5xl font-semibold text-[#1a3c1a] tracking-tight">
            Explore by topic
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {topics.map((topic, index) => (
            <motion.button
              key={topic.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.04, duration: 0.4 }}
              whileHover={{ scale: 1.02, y: -2 }}
              className="group relative p-6 md:p-8 rounded-2xl bg-[#fafaf8] hover:bg-[#1a3c1a] transition-all duration-500 text-left"
            >
              <span className="block text-lg md:text-xl font-medium text-[#1a3c1a] group-hover:text-white transition-colors mb-2">
                {topic.name}
              </span>
              <span className="text-xs text-[#1a3c1a]/40 group-hover:text-white/50 transition-colors font-mono">
                {String(topic.count).padStart(2, "0")} articles
              </span>
              <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-[#d4f291] opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}