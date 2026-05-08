"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GrValidate } from "react-icons/gr";

export function ScienceCta() {
  return (
    <section className="relative w-full overflow-hidden bg-[#f4f5f0] py-16">
      {/* Subtle dot pattern */}
      <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(circle_at_center,#1a3c1a_1px,transparent_1px)] bg-[length:24px_24px]" />

      {/* Decorative gradient blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#d4f291]/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#1a3c1a]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1a3c1a]/5 border border-[#1a3c1a]/10 mb-8"
        >
          <GrValidate className="text-primary w-5 h-5" />
          <span className="text-xs font-semibold text-[#1a3c1a] uppercase tracking-widest">
            Clinically Validated
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl md:text-5xl lg:text-7xl font-semibold text-[#1a3c1a] leading-[1.05] tracking-tight mb-6"
        >
          Ready to start with
          <br />
          <span className="relative inline-block mt-2">
            <span className="relative z-10 text-[#1a3c1a]">science on your side?</span>
            <span className="absolute bottom-2 left-0 w-full h-3 bg-[#d4f291]/60 -rotate-1 rounded-sm" />
          </span>
        </motion.h2>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base md:text-lg text-[#1a3c1a]/50 max-w-lg mx-auto mb-12 leading-relaxed"
        >
          Join 500,000+ members who&apos;ve made the switch to clinically 
          validated probiotics. Your gut will thank you.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/shop"
            className="group inline-flex items-center justify-center gap-2.5 bg-[#1a3c1a] hover:bg-[#142e14] text-white text-sm font-semibold rounded-full px-10 py-4 transition-all duration-300 shadow-xl shadow-[#1a3c1a]/15 hover:shadow-2xl hover:shadow-[#1a3c1a]/20 hover:-translate-y-0.5"
          >
            Shop DS-01®
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>

          <Link
            href="/quiz"
            className="group inline-flex items-center justify-center gap-2 text-[#1a3c1a] text-sm font-semibold hover:text-[#1a3c1a]/80 transition-colors px-6 py-4"
          >
            Take the Quiz
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}