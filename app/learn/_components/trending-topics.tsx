"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { TrendingUp } from "lucide-react";

const trends = [
  { 
    name: "Microbiome 101", 
    image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?w=400&h=400&fit=crop&q=80" 
  },
  { 
    name: "Probiotics", 
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=400&h=400&fit=crop&q=80" 
  },
  { 
    name: "Gut-Brain Axis", 
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=400&fit=crop&q=80" 
  },
  { 
    name: "Immunity", 
    image: "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=400&h=400&fit=crop&q=80" 
  },
  { 
    name: "Nutrition", 
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=400&fit=crop&q=80" 
  },
];

export function TrendingTopics() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section ref={ref} className="py-20 md:py-28">
      <div className="container mx-auto px-6 sm:px-8 lg:px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="mb-12"
        >
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-4 h-4 text-[#1a3c1a]/40" />
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#1a3c1a]/40">
              Trending Now
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-semibold text-[#1a3c1a] tracking-tight">
            Popular Topics
          </h2>
        </motion.div>

        <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
          {trends.map((trend, index) => (
            <motion.button
              key={trend.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.06, duration: 0.4 }}
              className="flex-shrink-0 group text-center"
            >
              <div className="relative w-24 h-24 md:w-28 md:h-28 mx-auto mb-3 rounded-full overflow-hidden border-2 border-transparent group-hover:border-[#d4f291] transition-all duration-300">
                <Image
                  src={trend.image}
                  alt={trend.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="112px"
                  unoptimized
                />
              </div>
              <span className="text-sm font-medium text-[#1a3c1a] group-hover:text-[#1a3c1a]/80 transition-colors">
                {trend.name}
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}