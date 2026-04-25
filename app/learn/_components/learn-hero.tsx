"use client";

import { useRef } from "react";
import { motion, useInView, Variants } from "framer-motion";

export function LearnHero() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 35 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      ref={ref}
      className="relative w-full bg-[#fafaf8] overflow-hidden border-b border-[#1a3c1a]/8"
    >
      {/* Subtle texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle, #1a3c1a 0.8px, transparent 0.8px)`,
          backgroundSize: "40px 40px",
        }}
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate={isInView ? "show" : "hidden"}
        className="relative container mx-auto px-6 sm:px-8 lg:px-12 pt-28 pb-16 md:pt-40 md:pb-24"
      >
        <div className="max-w-5xl">
          {/* Eyebrow */}
          <motion.div variants={item} className="mb-8">
            <span className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1a3c1a]/40">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d4f291] opacity-30" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#d4f291]" />
              </span>
              Science-Backed Education
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={item}
            className="text-[clamp(2.5rem,6vw,6rem)] font-semibold text-[#1a3c1a] leading-[0.95] tracking-[-0.03em]"
          >
            Understand your<br />
            <span className="relative inline-block">
              <span className="relative z-10">microbiome.</span>
              <motion.span
                className="absolute bottom-[0.08em] left-0 h-[0.1em] bg-[#d4f291]/50 -z-0"
                initial={{ width: 0 }}
                animate={isInView ? { width: "100%" } : { width: 0 }}
                transition={{ duration: 0.6, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
              />
            </span>
          </motion.h1>

          {/* Subhead */}
          <motion.p
            variants={item}
            className="mt-8 text-lg md:text-xl text-[#1a3c1a]/55 max-w-2xl leading-[1.6]"
          >
            Evidence-based guides on gut health, immunity, nutrition, and the trillions of microbes that shape your wellbeing. No pseudoscience. No clickbait.
          </motion.p>

          {/* Quick topic pills */}
          <motion.div
            variants={item}
            className="mt-10 flex flex-wrap gap-2.5"
          >
            {["Gut Health", "Immunity", "Nutrition", "Sleep", "Skin", "Stress"].map(
              (topic) => (
                <button
                  key={topic}
                  className="px-4 py-2 rounded-full border border-[#1a3c1a]/10 text-[13px] font-medium text-[#1a3c1a]/60 hover:bg-[#1a3c1a] hover:text-white hover:border-[#1a3c1a] transition-all duration-300"
                >
                  {topic}
                </button>
              )
            )}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}