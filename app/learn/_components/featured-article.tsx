"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Clock, BookOpen } from "lucide-react";
import Link from "next/link";

export function FeaturedArticle() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="w-full bg-[#fafaf8] py-16 md:py-24">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex items-end justify-between"
        >
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#1a3c1a]/40 mb-3 block">
              Editor's Pick
            </span>
            <h2 className="text-2xl md:text-3xl font-semibold text-[#1a3c1a] tracking-tight">
              Featured this week
            </h2>
          </div>
          <Link
            href="/learn/all"
            className="hidden md:inline-flex items-center gap-1.5 text-sm font-medium text-[#1a3c1a]/60 hover:text-[#1a3c1a] transition-colors group"
          >
            All articles
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </motion.div>

        {/* Featured Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link href="/learn/gut-brain-axis-explained" className="group block">
            <div className="relative grid md:grid-cols-12 gap-0 rounded-[2rem] overflow-hidden bg-[#f0efe9] border border-[#1a3c1a]/5 hover:border-[#1a3c1a]/15 transition-all duration-500">
              {/* Left: Typography as visual */}
              <div className="md:col-span-7 p-10 md:p-14 flex flex-col justify-between min-h-[400px] md:min-h-[480px]">
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <span className="px-3 py-1 rounded-full bg-[#d4f291] text-[#1a3c1a] text-[10px] font-bold uppercase tracking-wider">
                      Deep Dive
                    </span>
                    <span className="flex items-center gap-1.5 text-[11px] text-[#1a3c1a]/40">
                      <Clock className="w-3 h-3" />
                      12 min read
                    </span>
                  </div>

                  <h3 className="text-3xl md:text-4xl lg:text-[2.75rem] font-semibold text-[#1a3c1a] leading-[1.1] tracking-tight mb-6 group-hover:text-[#1a3c1a]/85 transition-colors">
                    The Gut-Brain Axis:<br />
                    How Your Microbiome<br />
                    Controls Your Mood
                  </h3>

                  <p className="text-base text-[#1a3c1a]/55 leading-relaxed max-w-lg">
                    New research reveals the vagus nerve isn't the only pathway. Your gut bacteria produce neurotransmitters that directly influence anxiety, depression, and cognitive function.
                  </p>
                </div>

                <div className="flex items-center justify-between mt-8">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#1a3c1a] flex items-center justify-center">
                      <span className="text-xs font-semibold text-[#d4f291]">MF</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#1a3c1a]">Dr. Maria Fernandez</p>
                      <p className="text-xs text-[#1a3c1a]/40">Chief Scientific Officer</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1a3c1a] group-hover:gap-2.5 transition-all">
                    Read article
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>

              {/* Right: Abstract typographic visual */}
              <div className="md:col-span-5 relative bg-[#1a3c1a] flex items-center justify-center p-10 overflow-hidden">
                {/* Decorative text pattern */}
                <div className="absolute inset-0 opacity-[0.07] flex flex-col justify-center items-center overflow-hidden select-none">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <span
                      key={i}
                      className="text-[8rem] font-bold text-white leading-none whitespace-nowrap"
                      style={{ transform: `translateX(${(i % 3 - 1) * 30}px)` }}
                    >
                      GUT BRAIN
                    </span>
                  ))}
                </div>

                {/* Central icon/visual */}
                <div className="relative z-10 text-center">
                  <div className="w-24 h-24 mx-auto mb-6 rounded-full border-2 border-[#d4f291]/30 flex items-center justify-center">
                    <BookOpen className="w-10 h-10 text-[#d4f291]" />
                  </div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#d4f291]/60 font-medium">
                    Microbiome 101
                  </p>
                </div>

                {/* Corner accent */}
                <div className="absolute top-6 right-6 w-16 h-16 border-t-2 border-r-2 border-[#d4f291]/20 rounded-tr-2xl" />
                <div className="absolute bottom-6 left-6 w-16 h-16 border-b-2 border-l-2 border-[#d4f291]/20 rounded-bl-2xl" />
              </div>
            </div>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}