"use client";

import { useRef } from "react";
import { motion, useInView, Variants, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

export function ScienceHero() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  const container:Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.15 },
    },
  };

  const item:Variants = {
    hidden: { opacity: 0, y: 40 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const stats = [
    { value: "24", label: "Clinically\nStudied Strains" },
    { value: "12+", label: "Published\nClinical Trials" },
    { value: "38T", label: "Microbes in\nYour Body" },
  ];

  return (
    <section
      ref={ref}
      className="relative w-full bg-[#1a3c1a] h-[100vh] overflow-hidden"
    >
      {/* Background Image with Parallax */}
      <motion.div style={{ y }} className="absolute inset-0">
        <Image
          src="https://i.ibb.co.com/394FYFQ2/Chat-GPT-Image-May-8-2026-06-05-00-AM.png"
          alt="Science background"
          fill
          className="object-cover"
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#1a3c1a]/40 via-[#1a3c1a]/20 to-transparent" />
      </motion.div>

      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(26,60,26,0.15) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(26,60,26,0.15) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />
      
      <motion.div
        variants={container}
        initial="hidden"
        animate={isInView ? "show" : "hidden"}
        className="relative container mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 md:pt-48 md:pb-36"
      >
        <div className="max-w-4xl">
          {/* Eyebrow Badge */}
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#d4f291] text-[#1a3c1a] text-xs font-bold uppercase tracking-[0.2em] mb-8">
              <motion.span
                className="w-1.5 h-1.5 rounded-full bg-[#1a3c1a]"
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              Peer-Reviewed Research
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={item}
            className="text-5xl md:text-7xl lg:text-8xl font-semibold text-white leading-[0.95] tracking-tight"
          >
            The science of<br />
            <motion.span
              className="relative inline-block text-[#d4f291]"
              whileHover={{ color: "#ffffff" }}
              transition={{ duration: 0.3 }}
            >
              whole body
              <motion.span
                className="absolute bottom-1 left-0 h-2 bg-[#d4f291]/20 -z-10"
                initial={{ width: 0 }}
                animate={isInView ? { width: "100%" } : { width: 0 }}
                transition={{ duration: 0.6, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
              />
            </motion.span><br />
            health starts here.
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={item}
            className="mt-8 text-lg md:text-xl text-white/60 max-w-xl leading-relaxed"
          >
            Every formulation is developed with leading scientists and validated through rigorous clinical trials. No shortcuts. No compromises.
          </motion.p>

          {/* Stats Row */}
          <motion.div
            variants={item}
            className="mt-12 flex flex-wrap items-center gap-8"
          >
            {stats.map((stat, index) => (
              <div key={index} className="flex items-center gap-3 group">
                <motion.span
                  className="text-4xl md:text-5xl font-light text-white tabular-nums"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.5 + index * 0.15 }}
                >
                  {stat.value}
                </motion.span>
                <span className="text-sm text-white/50 uppercase tracking-wider leading-tight whitespace-pre-line">
                  {stat.label}
                </span>
                {index < stats.length - 1 && (
                  <div className="w-px h-12 bg-white/10 hidden sm:block ml-5" />
                )}
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.2em] text-white/30">
          Scroll
        </span>
        <div className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent relative overflow-hidden">
          <motion.div
            className="absolute w-full h-1/2 bg-white/40"
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}