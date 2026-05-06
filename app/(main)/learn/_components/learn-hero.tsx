"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Play } from "lucide-react";
import Link from "next/link";

export function LearnHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true });
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative h-[100vh] overflow-hidden"
    >
      {/* Background Image with Parallax */}
      <motion.div style={{ y }} className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=1920&h=1080&fit=crop&q=80"
          alt="Green leaf texture on white"
          fill
          className="object-cover"
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a3c1a] via-[#1a3c1a]/60 to-[#1a3c1a]/20" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative h-full container mx-auto px-6 sm:px-8 lg:px-4 flex flex-col justify-end pb-16 md:pb-24"
      >
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="px-3 py-1 rounded-full bg-[#d4f291] text-[#1a3c1a] text-[10px] font-bold uppercase tracking-wider">
              Featured Story
            </span>
            <span className="text-xs text-white/50">12 min read</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-4xl md:text-6xl lg:text-7xl font-semibold text-white leading-[0.95] tracking-tight mb-6"
          >
            The Invisible <span className="text-[#d4f291]">Ecosystem</span><br />
            Inside You
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="text-lg text-white/60 max-w-xl mb-8 leading-relaxed"
          >
            A visual journey through the 38 trillion microbes that shape your digestion, immunity, mood, and skin — and how to keep them thriving.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-wrap items-center gap-4"
          >
            <Link
              href="/learn/invisible-ecosystem"
              className="group inline-flex items-center gap-2 bg-white text-[#1a3c1a] text-sm font-semibold rounded-full px-7 py-3.5 hover:bg-[#d4f291] transition-colors"
            >
              Read Article
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
            <button className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm font-medium transition-colors">
              <span className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/10">
                <Play className="w-4 h-4 fill-white text-white ml-0.5" />
              </span>
              Watch Video
            </button>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <div className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent" />
      </motion.div>
    </section>
  );
}