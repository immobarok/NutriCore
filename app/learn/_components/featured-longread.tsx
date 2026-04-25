"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function FeaturedLongread() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-50px" });
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);

  return (
    <section ref={containerRef} className="relative bg-[#1a3c1a] py-32 md:py-40 overflow-hidden">
      {/* Animated background text */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <span className="text-[25vw] font-bold text-white/[0.02] tracking-tighter whitespace-nowrap">
          MICROBIOME
        </span>
      </motion.div>

      <div className="relative container mx-auto px-8 md:px-16 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#d4f291]/50 mb-4 block">
            Long Read
          </span>
          <div className="w-16 h-px bg-[#d4f291]/30" />
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Number & Title */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-8"
          >
            <span className="block text-[8rem] md:text-[12rem] font-light text-[#d4f291]/15 leading-none mb-[-40px] md:mb-[-60px]">
              01
            </span>
            <h2 className="relative text-4xl md:text-6xl lg:text-7xl font-semibold text-white leading-[1.05] tracking-tight">
              The Complete Guide to
              <br />
              <span className="italic font-light text-white/40">
                Gut Health
              </span>
            </h2>
          </motion.div>

          {/* Meta & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-4 lg:pt-24"
          >
            <p className="text-base text-white/50 leading-relaxed mb-8">
              Everything you need to know about the 38 trillion microbes living inside you — from digestion to depression, immunity to skin health.
            </p>
            <div className="flex items-center gap-6 mb-10">
              <div>
                <span className="block text-2xl font-light text-[#d4f291]">45</span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-white/30">Min read</span>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div>
                <span className="block text-2xl font-light text-[#d4f291]">12</span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-white/30">Chapters</span>
              </div>
            </div>
            <Link
              href="/learn/gut-health-guide"
              className="group inline-flex items-center gap-3 bg-[#d4f291] hover:bg-[#c5e882] text-[#1a3c1a] text-sm font-semibold rounded-full px-8 py-4 transition-colors"
            >
              Start Reading
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </motion.div>
        </div>

        {/* Chapter preview list */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-20 pt-10 border-t border-white/10"
        >
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { num: "01", title: "What Is the Microbiome?" },
              { num: "02", title: "Signs of an Unhealthy Gut" },
              { num: "03", title: "How to Feed Your Bacteria" },
            ].map((chapter) => (
              <div
                key={chapter.num}
                className="group flex items-start gap-4 cursor-pointer"
              >
                <span className="text-sm font-mono text-[#d4f291]/40 mt-1">
                  {chapter.num}
                </span>
                <div>
                  <h4 className="text-lg font-medium text-white/80 group-hover:text-[#d4f291] transition-colors">
                    {chapter.title}
                  </h4>
                  <div className="w-0 group-hover:w-full h-px bg-[#d4f291]/40 mt-2 transition-all duration-500" />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}