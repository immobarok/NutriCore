"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const categories = [
  {
    id: "gut",
    name: "Gut Health",
    count: 24,
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=600&h=400&fit=crop",
    color: "#d4f291",
  },
  {
    id: "immunity",
    name: "Immunity",
    count: 18,
    image: "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=600&h=400&fit=crop",
    color: "#a5d6a7",
  },
  {
    id: "nutrition",
    name: "Nutrition",
    count: 22,
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&h=400&fit=crop",
    color: "#c8e6c9",
  },
  {
  id: "sleep",
  name: "Sleep",
  count: 15,
  image: "https://images.unsplash.com/photo-1515894203077-9cd36032142f?w=600&h=400&fit=crop&q=80",
  color: "#81c784",
},
  {
    id: "skin",
    name: "Skin Health",
    count: 14,
    image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=600&h=400&fit=crop",
    color: "#d4f291",
  },
  {
    id: "mental",
    name: "Mental Health",
    count: 12,
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&h=400&fit=crop",
    color: "#a5d6a7",
  },
];

export function CategoryShowcase() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section ref={ref} className="py-20 md:py-28 bg-[#1a3c1a]">
      <div className="container mx-auto px-6 sm:px-8 lg:px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="mb-12"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#d4f291]/50 mb-3 block">
            Browse
          </span>
          <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight">
            Explore by Topic
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 25 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <Link
                href={`/learn/category/${cat.id}`}
                className="group relative block aspect-[4/3] rounded-2xl overflow-hidden"
              >
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  unoptimized
                />
                <div className="absolute inset-0 bg-[#1a3c1a]/50 group-hover:bg-[#1a3c1a]/40 transition-colors" />
                
                <div className="absolute inset-0 p-6 flex flex-col justify-between">
                  <div className="flex justify-end">
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: cat.color }}
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-1 group-hover:text-[#d4f291] transition-colors">
                      {cat.name}
                    </h3>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-white/50 font-mono">
                        {String(cat.count).padStart(2, "0")} articles
                      </span>
                      <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                        <ArrowRight className="w-3.5 h-3.5 text-white" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}