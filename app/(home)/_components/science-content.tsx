"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import { Play } from "lucide-react";
import Image from "next/image";

const fadeInUp:Variants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const staggerContainer:Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const imageReveal:Variants = {
  hidden: { opacity: 0, scale: 0.95, x: 60 },
  show: {
    opacity: 1,
    scale: 1,
    x: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 },
  },
};

const bookIcon:Variants = {
  hidden: { opacity: 0, rotate: -10 },
  show: {
    opacity: 1,
    rotate: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export function ScienceContent() {
  return (
    <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
      {/* Left Content */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="flex flex-col justify-between min-h-[500px] md:min-h-[600px] py-4"
      >
        <div>
          {/* Seed Logo with Book Icon */}
          <motion.div variants={fadeInUp} className="flex items-center gap-2 mb-16 md:mb-24">
            <span className="text-lg font-medium text-[#1a3c1a]">Seed</span>
            <motion.span
              variants={bookIcon}
              className="text-[#1a3c1a] inline-block"
            >
              <svg
                width="24"
                height="20"
                viewBox="0 0 24 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
              </svg>
            </motion.span>
          </motion.div>

          {/* Headline */}
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl lg:text-[3.5rem] font-medium text-[#1a3c1a] leading-[1.05] tracking-tight"
          >
            You are more than human.
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={fadeInUp}
            className="mt-8 text-base md:text-[17px] text-[#1a3c1a]/70 leading-relaxed max-w-md"
          >
            Your body isn&apos;t yours alone—it&apos;s home to 38 trillion microbes that power your digestion, immunity and more. Take a few minutes to learn how their health impacts your health—and how to maximize both.
          </motion.p>

          {/* Discover Button */}
          <motion.div variants={fadeInUp} className="mt-10">
            <Link
              href="/science/microbiome-101"
              className="group inline-flex items-center gap-3 bg-[#1a3c1a] hover:bg-[#142e14] text-white text-sm font-semibold rounded-full pl-8 pr-2 py-2 transition-colors duration-200"
            >
              <motion.span
                whileHover={{ x: 2 }}
                transition={{ duration: 0.2 }}
              >
                Discover
              </motion.span>
              <motion.span
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.2 }}
                className="flex items-center justify-center w-8 h-8 rounded-full bg-white/15 group-hover:bg-white/25 transition-colors"
              >
                <Play className="h-3 w-3 fill-white text-white" />
              </motion.span>
            </Link>
          </motion.div>
        </div>

        {/* Bottom Label */}
        <motion.div
          variants={fadeInUp}
          className="flex items-center gap-3 text-sm"
        >
          <span className="text-[#1a3c1a]/50 uppercase tracking-wider font-medium">
            SCIENCE
          </span>
          <span className="text-[#1a3c1a]/30">/</span>
          <span className="text-[#1a3c1a] font-semibold">
            Microbiome 101
          </span>
        </motion.div>
      </motion.div>

      {/* Right Image */}
      <motion.div
        variants={imageReveal}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="relative"
      >
        <div className="relative aspect-[4/5] md:aspect-[4/4] w-full max-w-lg mx-auto lg:max-w-none rounded-[2rem] overflow-hidden bg-[#e8ebe3]">
          <Image
            src="https://i.ibb.co.com/wZgDsHX8/Screenshot-2026-04-24-062451.png"
            alt="Green transparent human figure showing microbiome systems"
            fill
            className="object-cover object-center"
            unoptimized
            priority
          />
        </div>
      </motion.div>
    </div>
  );
}